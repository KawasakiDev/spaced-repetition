### Q12: 実務レベルの3コンテナ連携（Nginx + FastAPI + PostgreSQL）
- **お題:** リバースプロキシ（Nginx）、バックグラウンドAPI（FastAPI）、データベース（PostgreSQL）を連携させた実践的なWebシステムを構築する。

- **要件:**
  1. **構成:**
     - Nginx（Port 80で外部アクセスを受け取り、内部のFastAPIへ転送）
     - FastAPI（DBに接続確認を行い、`/` アクセス時に `{"status": "ok", "db_status": "connected"}` を返却）
     - PostgreSQL（データは Docker Volume で永続化）
  2. **セキュリティ・ネットワーク:**
     - 外部に開放するポートは Nginx の `80` 番のみとする（FastAPIやPostgreSQLのポートはホスト側に公開しない）。
     - 全コンテナを同一の内部ネットワークに配置し、サービス名で通信する。
  3. **構成ファイル構造:**
     ```text
     q12_project/
     ├── docker-compose.yml
     ├── backend/
     │   ├── Dockerfile
     │   ├── main.py
     │   └── requirements.txt
     └── nginx/
         └── default.conf
     ```

- **確認方法:**
  1. `docker-compose up -d --build` を実行して起動。
  2. ホストPCのブラウザまたはターミナルから `curl http://localhost/` を実行。
  3. レスポンスとして `{"status": "ok", "db_status": "connected"}` が返ってくれば成功。