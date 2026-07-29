### Q10: docker-compose環境でのデータ永続化と環境変数管理
- **お題:** `.env` ファイルを用いて機密情報（パスワード等）を分離し、Compose の Volume 設定でDBデータを永続化する。
- **要件:**
  1. `.env` ファイルを作成し、`POSTGRES_USER` や `POSTGRES_PASSWORD` などの環境変数を定義する。
  2. `docker-compose.yml` 内で `${POSTGRES_USER}` のように参照する。
  3. top-level の `volumes:` セクションで Named Volume を定義し、DBコンテナにマウントする。
- **確認方法:**
  - `docker-compose down` でコンテナを破棄した後、再度 `docker-compose up -d` を実行してもDB内に登録したデータが消失していないことを確認する。

## 解答

```
# .env
POSTGRES_USER=admin
POSTGRES_PASSWORD=secretpass
POSTGRES_DB=mydb
```

```yaml
# docker-compose.yml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - db-data:/var/lib/postgresql/data

volumes:
  db-data:
```

```bash
docker-compose up -d
docker-compose down
docker-compose up -d
```