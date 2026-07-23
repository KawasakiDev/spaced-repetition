### Q9: docker-composeの基本（Web + DB 構成）
- **お題:** `docker-compose.yml` を使用して、WordPress と MySQL のような複数コンテナ環境を一括で定義・管理する。
- **要件:**
  1. `docker-compose.yml` に `web`（例: WordPress）と `db`（例: MySQL）の2つのサービスを定義する。
  2. `depends_on` を使用して、DBが起動してからWebが起動する依存関係を設定する。
  3. `docker-compose up -d` 一発で両方のコンテナを起動する。
- **確認方法:**
  - `docker-compose ps` で両方のコンテナが正常に `Up` 状態になっていることを確認する。