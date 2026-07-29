**問題3-4（統合）**  
`/work`に`app.sh`という無限ループのスクリプト（例：`while true; do echo running; sleep 5; done`）を作成し、バックグラウンドで実行せよ。  
実行中のプロセスをプロセス名で検索して見つけ出し、そのプロセスだけを安全に終了させ、終了したことをプロセス一覧で確認せよ。

## 解答

```bash
cat <<EOF > /work/app.sh
#!/bin/bash
while true; do
  echo running
  sleep 5
done
EOF

chmod +x /work/app.sh
/work/app.sh &

pgrep -f app.sh

kill $(pgrep -f app.sh)

ps aux | grep app.sh
```