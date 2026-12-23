#!/bin/sh
# 给网站录英文读音：只录还缺的，录到 audio/ 里。加了新词、新听力以后跑一次。
#   sh tools/voice/record.sh
# 第一次要下载录音工具（kokoro-js，约 420 MB）和声音模型（326 MB），要先问过用户。
# 放在 VOICE_DIR（默认 ~/.cache/study-site-voice），整个文件夹随时可以删，不影响网站。
# 小工具只从 npm 官方下载、核对签名；模型核对官方公布的指纹；运行时断网，读不到个人文件。要在 Mac 上跑，要有 node 和 ffmpeg。
set -e
here="$(cd "$(dirname "$0")" && pwd)"; site="$(cd "$here/../.." && pwd)"
W="${VOICE_DIR:-$HOME/.cache/study-site-voice}"; mkdir -p "$W/out"; W="$(cd "$W" && pwd -P)"
SUM=8fbea51ea711f2af382e88c833d9e288c6dc82ce5e98421ea61c058ce21a34cb
REPO=onnx-community/Kokoro-82M-v1.0-ONNX

python3 "$here/words.py"
python3 "$here/words.py" --json > "$W/jobs.json"
[ "$(cat "$W/jobs.json")" = "[]" ] && exit 0

cd "$W"
if [ ! -d node_modules/kokoro-js ]; then
  echo '{"name":"voice","private":true,"type":"module"}' > package.json
  npm i kokoro-js@1.2.1 --ignore-scripts --no-audit --no-fund --registry=https://registry.npmjs.org/
  npm audit signatures --registry=https://registry.npmjs.org/
fi
M="$W/model/$REPO"; mkdir -p "$M/onnx"
for f in config.json tokenizer.json tokenizer_config.json onnx/model.onnx; do
  [ -f "$M/$f" ] || { curl -fL -sS -o "$M/$f.part" "https://huggingface.co/$REPO/resolve/main/$f" && mv "$M/$f.part" "$M/$f"; }
done
[ "$(shasum -a 256 "$M/onnx/model.onnx" | cut -d' ' -f1)" = "$SUM" ] || { echo "模型的指纹不对，不运行"; exit 1; }

node="$(node -p process.execPath)"
cat > box.sb <<EOF
(version 1)
(allow default)
(deny network*)
(deny file-write*)
(allow file-write* (subpath "$W/out") (literal "/dev/null") (literal "/dev/dtracehelper"))
(deny file-read-data (subpath "$HOME"))
(allow file-read-data (subpath "$W") (subpath "$(dirname "$(dirname "$node")")"))
EOF
cp "$here/rec.mjs" rec.mjs

# 分两半一起录
python3 - <<'EOF'
import json
j = json.load(open('jobs.json')); h = (len(j) + 1) // 2
for i, part in enumerate((j[:h], j[h:])):
    json.dump(part, open(f'jobs{i}.json', 'w'), ensure_ascii=False)
EOF
for i in 0 1; do MODEL="$W/model" sandbox-exec -f box.sb "$node" rec.mjs jobs$i.json "$W/out" & done
wait

# 转成小文件，放进网站
cd "$W/out"
find . -name '*.wav' | sed 's#^\./##; s#\.wav$##' > ../todo.txt
sed 's#/[^/]*$##' ../todo.txt | sort -u | while read -r d; do mkdir -p "$site/audio/$d"; done
SITE="$site" xargs -P 6 -I{} sh -c 'ffmpeg -nostdin -hide_banner -loglevel error -y -i "$1.wav" -map_metadata -1 -fflags +bitexact -ac 1 -c:a libmp3lame -b:a 40k "$SITE/audio/$1.mp3"' _ {} < ../todo.txt
python3 "$here/words.py" --done
rm -rf "$W/out"
python3 "$here/words.py"
