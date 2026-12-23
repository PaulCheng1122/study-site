#!/bin/sh
# 在本机预览网站：运行后打开 http://127.0.0.1:4173
# （直接双击 index.html 不行，浏览器不让本地文件读 content/ 里的内容。）
# 不用 python3 -m http.server：它只让 5 个连接排队，一次读几十个小文件时会漏掉一两个，整页就空了。
cd "$(dirname "$0")/.." && exec python3 -c '
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
class Server(ThreadingHTTPServer): request_queue_size = 128
Server(("127.0.0.1", 4173), SimpleHTTPRequestHandler).serve_forever()'
