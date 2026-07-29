**問題4-2**  
実行するたびに現在日時をログファイル`/work/heartbeat.log`に追記するシェルスクリプト`heartbeat.sh`を作成せよ。  
作成後、そのスクリプトに実行権限を付与し、cronを使って1分ごとに自動実行されるよう設定せよ（設定後、数分待ってログに複数行追記されていることを確認する想定）。

## 解答

```bash
cat <<EOF > /work/heartbeat.sh
#!/bin/bash
date >> /work/heartbeat.log
EOF

chmod +x /work/heartbeat.sh

crontab -e
# 以下の行を追加
# * * * * * /work/heartbeat.sh

crontab -l
tail -f /work/heartbeat.log
```