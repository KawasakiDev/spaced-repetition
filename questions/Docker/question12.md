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

## 解答

```nginx
# nginx/default.conf
server {
    listen 80;

    location / {
        proxy_pass http://backend:8000;
    }
}
```

```python
# backend/main.py
import os
from fastapi import FastAPI
import psycopg2

app = FastAPI()

@app.get("/")
def read_root():
    try:
        conn = psycopg2.connect(
            host="db",
            dbname=os.environ["POSTGRES_DB"],
            user=os.environ["POSTGRES_USER"],
            password=os.environ["POSTGRES_PASSWORD"],
        )
        conn.close()
        db_status = "connected"
    except Exception:
        db_status = "error"
    return {"status": "ok", "db_status": db_status}
```

```
# backend/requirements.txt
fastapi
uvicorn
psycopg2-binary
```

```dockerfile
# backend/Dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

```yaml
# docker-compose.yml
services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf
    depends_on:
      - backend

  backend:
    build: ./backend
    environment:
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: secretpass
      POSTGRES_DB: mydb
    depends_on:
      - db

  db:
    image: postgres:16
    environment:
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: secretpass
      POSTGRES_DB: mydb
    volumes:
      - db-data:/var/lib/postgresql/data

volumes:
  db-data:
```

```bash
docker-compose up -d --build
curl http://localhost/
```