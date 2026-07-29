### Q1: コンテナの基本起動とライフサイクル
- **お題:** 公式の `hello-world` イメージおよび `ubuntu` イメージを起動し、コンテナのライフサイクル（作成・確認・停止・削除）を体験する。
- **要件:**
  1. `hello-world` コンテナを実行し、メッセージを出力させる。
  2. `ubuntu` コンテナで `echo "Hello Docker"` コマンドを実行して即座に終了させる。
  3. 停止中のコンテナ一覧を確認し、作成されたコンテナを全て削除する。
- **確認方法:**
  - `docker ps -a` でコンテナ一覧を取得し、不要なコンテナが残っていないことを確認する。

## 解答

```bash
docker run hello-world
docker run ubuntu echo "Hello Docker"
docker ps -a
docker rm <container_id1> <container_id2>
```