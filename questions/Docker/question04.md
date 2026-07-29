### Q4: ホスト・コンテナ間のファイル共有（バインドマウント）
- **お題:** ローカルで作成した HTML ファイルを Nginx コンテナ内にマウントし、Webページをリアルタイムに更新する。
- **要件:**
  1. 手元の PC 上に `index.html`（内容: `<h1>Hello from Host!</h1>`）を作成する。
  2. `-v` オプションを使用し、ローカルの `index.html` をコンテナの `/usr/share/nginx/html/index.html` にバインドマウントして Nginx を起動する。
  3. ローカルの `index.html` を書き換えた際、コンテナを再起動せずにブラウザ表示が更新されることを確認する。
- **確認方法:**
  - `curl http://localhost:8080` またはブラウザでアクセスし、更新後のHTMLが即座に反映されるか検証する。

## 解答

```bash
echo '<h1>Hello from Host!</h1>' > index.html

docker run -d --name my-web-server -p 8080:80 \
  -v $(pwd)/index.html:/usr/share/nginx/html/index.html \
  nginx:alpine

curl http://localhost:8080
```