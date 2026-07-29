### Q7: FastAPIを用いたWeb APIのコンテナ化
- **お題:** 軽量な Python イメージをベースに、FastAPI と Uvicorn が動作する Web API コンテナを作成する。
- **要件:**
  1. `main.py`（ルートパス `/` で `{"message": "Hello World"}` を返すコード）を用意する。
  2. `Dockerfile` を作成し、`python:3.11-slim` をベースに `fastapi` と `uvicorn` をインストールする。
  3. `WORKDIR` と `COPY` を正しく設定し、`CMD` で Uvicorn サーバー（`--host 0.0.0.0 --port 8000`）を起動する。
  4. ホストの `8000` 番ポートにマッピングして起動する。
- **確認方法:**
  - ブラウザ等で `http://localhost:8000` にアクセスし、JSONレスポンスが返ってくることを確認する。

## 解答

```python
# main.py
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello World"}
```

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY . .
RUN pip install fastapi uvicorn
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

```bash
docker build -t fastapi-app .
docker run -d -p 8000:8000 fastapi-app
```