**問題5-3（総合）**  
`devuser`（問題3-1で作成したユーザー）が、あるスクリプトを実行しようとしたが「Permission denied」で失敗している、という状況を再現せよ（原因を意図的に権限不備で作る）。  
その上で、原因をコマンドで特定し、適切な権限変更で解決し、`devuser`で実際に実行できることを確認せよ。

## 解答

```bash
cat <<EOF > /work/task.sh
#!/bin/bash
echo "task executed"
EOF
chmod 600 /work/task.sh

su - devuser -c "/work/task.sh"
# => Permission denied

ls -l /work/task.sh

chmod +x /work/task.sh

su - devuser -c "/work/task.sh"
```