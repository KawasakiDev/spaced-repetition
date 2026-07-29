**問題4-3（統合）**  
`/work/data`ディレクトリ内の複数のCSVファイル（3つ程度、自作してよい）を対象に、①すべてのファイルの行数を合計する   
②ファイル名と行数の一覧を表示する、という処理を行うシェルスクリプト`count_lines.sh`を作成し、実行結果を`/work/report.txt`に出力せよ。

## 解答

```bash
mkdir -p /work/data
printf "a,b,c\n1,2,3\n4,5,6\n" > /work/data/file1.csv
printf "x,y\n1,2\n" > /work/data/file2.csv
printf "col1\nval1\nval2\nval3\n" > /work/data/file3.csv

cat <<'EOF' > /work/count_lines.sh
#!/bin/bash
total=0
for f in /work/data/*.csv; do
  count=$(wc -l < "$f")
  echo "$f: $count"
  total=$((total + count))
done
echo "合計: $total"
EOF

chmod +x /work/count_lines.sh
/work/count_lines.sh > /work/report.txt
```