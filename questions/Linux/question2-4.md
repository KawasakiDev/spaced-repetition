**問題2-4（統合）**  
`/work/words.txt`に適当な英単語を1行1語で20行ほど書き込め（重複を含めてよい）。  
次に、①重複を除いた単語数、②アルファベット順に並べた結果、③各単語の出現回数トップ3、をそれぞれ別のコマンドで求め、  
まとめて`/work/words_report.txt`という1ファイルに出力を追記していけ（`>>`を活用）。

## 解答

```bash
cat <<EOF > /work/words.txt
apple
banana
apple
orange
grape
banana
apple
melon
kiwi
orange
peach
apple
grape
banana
apple
lemon
orange
kiwi
melon
apple
EOF

echo "=== 重複を除いた単語数 ===" >> /work/words_report.txt
sort -u /work/words.txt | wc -l >> /work/words_report.txt

echo "=== アルファベット順 ===" >> /work/words_report.txt
sort /work/words.txt >> /work/words_report.txt

echo "=== 出現回数トップ3 ===" >> /work/words_report.txt
sort /work/words.txt | uniq -c | sort -rn | head -3 >> /work/words_report.txt
```