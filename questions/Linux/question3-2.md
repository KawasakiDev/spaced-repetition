**問題3-2**  
`/work`配下に`secret.sh`というスクリプトファイルを作成し、内容は自由でよい。  
このファイルに実行権限を所有者のみに付与し（他者には読み書き実行を許可しない）、`ls -l`で権限が意図通りになっているか確認せよ。

## 解答

```bash
cat <<EOF > /work/secret.sh
#!/bin/bash
echo "secret script"
EOF

chmod 700 /work/secret.sh
ls -l /work/secret.sh
```