### Q9: docker-composeの基本（Web + DB 構成）
- **お題:** `docker-compose.yml` を使用して、WordPress と MySQL のような複数コンテナ環境を一括で定義・管理する。
- **要件:**
  1. `docker-compose.yml` に `web`（例: WordPress）と `db`（例: MySQL）の2つのサービスを定義する。
  2. `depends_on` を使用して、DBが起動してからWebが起動する依存関係を設定する。
  3. `docker-compose up -d` 一発で両方のコンテナを起動する。
- **確認方法:**
  - `docker-compose ps` で両方のコンテナが正常に `Up` 状態になっていることを確認する。

## 解答

```yaml
# docker-compose.yml
services:
  db:
    image: mysql:8
    environment:
      MYSQL_ROOT_PASSWORD: example
      MYSQL_DATABASE: wordpress

  web:
    image: wordpress:latest
    ports:
      - "8080:80"
    environment:
      WORDPRESS_DB_HOST: db
      WORDPRESS_DB_PASSWORD: example
    depends_on:
      - db
```

```bash
docker-compose up -d
docker-compose ps
```