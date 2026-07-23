### Q7: FastAPIを用いたWeb APIのコンテナ化
- **お題:** 軽量な Python イメージをベースに、FastAPI と Uvicorn が動作する Web API コンテナを作成する。
- **要件:**
  1. `main.py`（ルートパス `/` で `{"message": "Hello World"}` を返すコード）を用意する。
  2. `Dockerfile` を作成し、`python:3.11-slim` をベースに `fastapi` と `uvicorn` をインストールする。
  3. `WORKDIR` と `COPY` を正しく設定し、`CMD` で Uvicorn サーバー（`--host 0.0.0.0 --port 8000`）を起動する。
  4. ホストの `8000` 番ポートにマッピングして起動する。
- **確認方法:**
  - ブラウザ等で `http://localhost:8000` にアクセスし、JSONレスポンスが返ってくることを確認する。