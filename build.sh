#!/bin/sh
# Assemble the single-file game from src/ into index.html
cd "$(dirname "$0")/src" || exit 1
{ cat head.html intro.html; echo '<script>'; cat game.js engine.js world.js music.js voice.js kringle.js main.js intro.js mobile.js; echo '</script>'; echo '</body></html>'; } > ../index.html
