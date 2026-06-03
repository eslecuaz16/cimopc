#!/usr/bin/env bash
# gemini-redesign.sh — Pipe website source to Gemini 1.5 Pro and save code blocks
# Usage: GEMINI_API_KEY=<key> bash scripts/gemini-redesign.sh [repo-dir] [out-dir]

set -euo pipefail

# ── config ────────────────────────────────────────────────────────────────────
REPO_DIR="${1:-$(pwd)}"
OUT_DIR="${2:-./redesign}"
MODEL="gemini-1.5-pro"
ENDPOINT="https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}"
MAX_FILE_KB=80   # skip individual files larger than this (avoids binary/lock files)

# ── validation ────────────────────────────────────────────────────────────────
if [[ -z "${GEMINI_API_KEY:-}" ]]; then
  echo "❌  GEMINI_API_KEY is not set. Export it first:" >&2
  echo "    export GEMINI_API_KEY=your_key_here" >&2
  exit 1
fi

for cmd in curl jq python3; do
  command -v "$cmd" >/dev/null 2>&1 || { echo "❌  Required: $cmd"; exit 1; }
done

mkdir -p "$OUT_DIR"

# ── collect source files ──────────────────────────────────────────────────────
echo "📦  Collecting source files from $REPO_DIR …"

# Collect paths: src/, public/ (no binaries), config files at root
COLLECT_PATHS=()
for p in "$REPO_DIR/src" "$REPO_DIR/public"; do
  [[ -d "$p" ]] && COLLECT_PATHS+=("$p")
done
for f in "$REPO_DIR/tailwind.config.ts" "$REPO_DIR/astro.config.mjs" "$REPO_DIR/tsconfig.json"; do
  [[ -f "$f" ]] && COLLECT_PATHS+=("$f")
done

SOURCE_BUNDLE=""
FILE_COUNT=0

while IFS= read -r -d '' file; do
  rel="${file#"$REPO_DIR"/}"
  size_kb=$(( $(wc -c < "$file") / 1024 ))

  if (( size_kb > MAX_FILE_KB )); then
    SOURCE_BUNDLE+="// [SKIPPED — too large: $rel (${size_kb}kB)]\n\n"
    continue
  fi

  SOURCE_BUNDLE+="// ===== $rel =====\n"
  SOURCE_BUNDLE+="$(cat "$file")"$'\n\n'
  (( FILE_COUNT++ ))
done < <(find "${COLLECT_PATHS[@]}" \
    -type f \
    \( -name "*.astro" -o -name "*.ts" -o -name "*.css" \
       -o -name "*.js"  -o -name "*.mjs" -o -name "*.md" \
       -o -name "*.json" -o -name "*.html" \) \
    ! -path "*/node_modules/*" \
    ! -path "*/.astro/*"       \
    ! -path "*/dist/*"         \
    -print0 2>/dev/null | sort -z)

echo "   → $FILE_COUNT files bundled"

# ── build JSON payload ────────────────────────────────────────────────────────
INJECTED_PROMPT='Act as a Senior UI/UX Designer and Expert Frontend Developer. \
Analyze the following source code and completely redesign the website.
- Make it modern, responsive, highly accessible (WCAG compliant), and visually striking.
- Optimize the component architecture and improve loading performance.
- Return ONLY the clean, refactored production-ready code inside standard code blocks. \
Do not include introductory or conversational explanations.'

FULL_PROMPT="${INJECTED_PROMPT}

SOURCE CODE:

${SOURCE_BUNDLE}"

# Use jq to safely encode the prompt (handles special chars, escapes, etc.)
PAYLOAD=$(jq -n \
  --arg prompt "$FULL_PROMPT" \
  '{
    contents: [
      {
        role: "user",
        parts: [{ text: $prompt }]
      }
    ],
    generationConfig: {
      temperature:      0.7,
      maxOutputTokens:  8192,
      topP:             0.9,
      topK:             40
    },
    safetySettings: [
      { category: "HARM_CATEGORY_HARASSMENT",        threshold: "BLOCK_NONE" },
      { category: "HARM_CATEGORY_HATE_SPEECH",       threshold: "BLOCK_NONE" },
      { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
    ]
  }')

PAYLOAD_SIZE=$(echo "$PAYLOAD" | wc -c)
echo "📤  Payload size: $(( PAYLOAD_SIZE / 1024 ))kB"

# ── call Gemini API ───────────────────────────────────────────────────────────
echo "🚀  Calling ${MODEL} …"

HTTP_CODE=$(curl -s -o "$OUT_DIR/_raw_response.json" -w "%{http_code}" \
  -X POST "$ENDPOINT" \
  -H "Content-Type: application/json" \
  -d "$PAYLOAD")

if [[ "$HTTP_CODE" != "200" ]]; then
  echo "❌  API returned HTTP $HTTP_CODE — see $OUT_DIR/_raw_response.json"
  jq '.error // .' "$OUT_DIR/_raw_response.json" 2>/dev/null || cat "$OUT_DIR/_raw_response.json"
  exit 1
fi

# ── extract generated text ────────────────────────────────────────────────────
GENERATED=$(jq -r '.candidates[0].content.parts[0].text // empty' "$OUT_DIR/_raw_response.json")

if [[ -z "$GENERATED" ]]; then
  FINISH=$(jq -r '.candidates[0].finishReason // "unknown"' "$OUT_DIR/_raw_response.json")
  echo "❌  Empty response (finishReason: $FINISH) — see $OUT_DIR/_raw_response.json"
  exit 1
fi

echo "$GENERATED" > "$OUT_DIR/_full_output.md"
echo "✅  Response saved to $OUT_DIR/_full_output.md"

# ── extract and save individual code blocks ───────────────────────────────────
python3 - <<PYEOF
import re, os, sys

out_dir   = "$OUT_DIR"
md_path   = os.path.join(out_dir, "_full_output.md")

with open(md_path) as f:
    content = f.read()

# Match ``` lang (optional) newline ... ``` blocks
pattern = re.compile(r'\`\`\`(?P<lang>\w*)[ \t]*\n(?P<code>.*?)\`\`\`', re.DOTALL)
matches = pattern.finditer(content)

ext_map = {
    "astro":      ".astro",
    "typescript": ".ts",   "ts":   ".ts",
    "javascript": ".js",   "js":   ".js",
    "css":        ".css",
    "html":       ".html",
    "json":       ".json",
    "bash":       ".sh",   "sh":   ".sh",
    "markdown":   ".md",   "md":   ".md",
    "python":     ".py",
}

blocks = [(m.group("lang").lower(), m.group("code").strip()) for m in matches]

if not blocks:
    print("⚠️   No fenced code blocks found — full response is in _full_output.md")
    sys.exit(0)

saved = []
for i, (lang, code) in enumerate(blocks, 1):
    ext      = ext_map.get(lang, ".txt") if lang else ".txt"
    filename = f"block_{i:02d}{ext}"
    path     = os.path.join(out_dir, filename)
    with open(path, "w") as f:
        f.write(code)
    saved.append((filename, len(code)))
    print(f"   ✅  {filename:30s} ({len(code):>6,} chars)  lang={lang or '?'}")

print(f"\n✅  {len(saved)} block(s) saved to {out_dir}/")
print("⚠️   Review output before integrating — Gemini output is not validated.")
PYEOF
