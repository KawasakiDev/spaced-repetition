### Q5: Docker Volumeによるデータの永続化
- **お題:** Named Volume を作成し、コンテナを削除してもデータが保持されることを確認する。
- **要件:**
  1. `db-data` という名前の Docker Volume を作成する (`docker volume create`)。
  2. Volume を `ubuntu` コンテナの `/data` にマウントし、`/data/sample.txt` を作成してコンテナを破棄する。
  3. 新しい `ubuntu` コンテナを作成し、同じ Volume をマウントして `sample.txt` が残っているか確認する。
- **確認方法:**
  - 2つ目のコンテナ内で `cat /data/sample.txt` を実行し、1つ目のコンテナで書き込んだ内容が閲覧できることを確認する。

## 解答

```bash
docker volume create db-data

docker run --rm -v db-data:/data ubuntu bash -c "echo hello > /data/sample.txt"

docker run --rm -v db-data:/data ubuntu cat /data/sample.txt
```