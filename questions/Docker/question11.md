### Q11: コンテナ間ネットワークの設計とサービス名解決
- **お題:** Dockerのカスタムブリッジネットワーク（Bridge Network）を作成し、IPアドレスではなく「コンテナ名/サービス名」で相互通信を行う。
- **要件:**
  1. `docker network create my-net` で専用ネットワークを作成する。
  2. 2つのコンテナを `my-net` に参加させて起動する。
  3. コンテナAからコンテナBに対して、IPではなくコンテナ名で `ping` や `curl` を実行する。
- **確認方法:**
  - `docker exec -it container-a ping container-b` が成功し、名前解決が行われていることを確認する。

## 解答

```bash
docker network create my-net

docker run -d --name container-a --network my-net alpine sleep 3600
docker run -d --name container-b --network my-net alpine sleep 3600

docker exec -it container-a ping -c 3 container-b
```