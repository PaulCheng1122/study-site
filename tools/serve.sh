#!/bin/sh
# 在本机预览网站：运行后打开 http://127.0.0.1:4173
# （直接双击 index.html 不行，浏览器不让本地文件读 content/ 里的内容。）
cd "$(dirname "$0")/.." && exec python3 -m http.server 4173 --bind 127.0.0.1
