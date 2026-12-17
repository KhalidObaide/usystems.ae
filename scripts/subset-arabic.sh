#!/usr/bin/env bash
# Rebuild the subset Arabic font files in public/fonts from full Noto Sans Arabic woff2 files.
# Needs: pip install fonttools brotli. Usage: scripts/subset-arabic.sh full-400.woff2 full-700.woff2
# Bump the -vN suffix (and the names in globals.css and src/lib/fonts.ts): fonts are cached for a year.
set -euo pipefail
UNICODES="U+0600-0652,U+0654-0656,U+0670,U+0640,U+060C,U+061B,U+061F,U+066A-066C,U+200C-200F,U+2066-2069,U+FD3E-FD3F,U+00A0,U+0020-002F,U+003A-0040"
pyftsubset "$1" --unicodes="$UNICODES" --layout-features='*' --flavor=woff2 --output-file=public/fonts/noto-arabic-400-core-v1.woff2
pyftsubset "$2" --unicodes="$UNICODES" --layout-features='*' --flavor=woff2 --output-file=public/fonts/noto-arabic-700-core-v1.woff2
