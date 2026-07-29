**問題1-3**  
`/work`に`draft.txt`というファイルを作成し、3行の任意の文章を書き込め。  
次にこのファイルの名前を`final.txt`に変更し、さらにそのコピーを`/work/backup/final_copy.txt`として保存せよ（`backup`ディレクトリは事前に存在しない前提）。

## 解答

```bash
cat <<EOF > /work/draft.txt
1行目のテキストです
2行目のテキストです
3行目のテキストです
EOF

mv /work/draft.txt /work/final.txt

mkdir -p /work/backup
cp /work/final.txt /work/backup/final_copy.txt
```