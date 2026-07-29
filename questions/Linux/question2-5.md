**問題2-5**  
`/var/log`配下（読めない場合は自作のログファイルで代用可）から、特定のキーワードを含む行だけを抜き出し、  
かつその際に大文字小文字を区別せずに検索し、マッチした行数も表示せよ。

## 解答

```bash
grep -i "error" /var/log/syslog
grep -ic "error" /var/log/syslog

# 読めない場合は自作ログで代用
cat <<EOF > /work/sample.log
2024-01-10 ERROR failed to connect
2024-01-10 INFO started
2024-01-10 error timeout
EOF
grep -i "error" /work/sample.log
grep -ic "error" /work/sample.log
```