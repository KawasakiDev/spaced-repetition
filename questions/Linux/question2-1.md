**問題2-1**  
`/work/access.log`という架空のアクセスログファイルを作り、以下のような行を10行程度書き込め（IPアドレスとステータスコードは適当に変えてよい）。
```
192.168.1.10 - - [10/Jan/2024] "GET /index.html" 200
192.168.1.15 - - [10/Jan/2024] "GET /login" 404
```
その上で、ステータスコードが`404`の行だけを抽出し、`/work/errors.txt`に保存せよ。

## 解答

```bash
cat <<EOF > /work/access.log
192.168.1.10 - - [10/Jan/2024] "GET /index.html" 200
192.168.1.15 - - [10/Jan/2024] "GET /login" 404
192.168.1.11 - - [10/Jan/2024] "GET /about" 200
192.168.1.20 - - [10/Jan/2024] "GET /missing" 404
192.168.1.12 - - [10/Jan/2024] "GET /home" 200
192.168.1.30 - - [10/Jan/2024] "GET /api/data" 500
192.168.1.13 - - [10/Jan/2024] "GET /contact" 200
192.168.1.21 - - [10/Jan/2024] "GET /old-page" 404
192.168.1.14 - - [10/Jan/2024] "GET /products" 200
192.168.1.22 - - [10/Jan/2024] "GET /profile" 401
EOF

grep '" 404' /work/access.log > /work/errors.txt
```