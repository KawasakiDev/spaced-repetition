### Q2: コンテナの対話操作とバックグラウンド実行
- **お題:** コンテナを対話モード（`-it`）およびデタッチドモード（`-d`）で起動し、内部操作とログ確認を行う。
- **要件:**
  1. `ubuntu` コンテナを対話モードで起動し、コンテナ内部の `/tmp` に `test.txt` を作成して脱出する。
  2. `alpine` コンテナをバックグラウンドで5分間スリープ（`sleep 300`）させて起動する。
  3. 稼働中の `alpine` コンテナに対して `docker exec` を使い、内部のプロセス状態（`ps aux`）を確認する。
- **確認方法:**
  - `docker ps` で `alpine` コンテナが `Up` 状態であることを確認する。
  - `docker exec -it <コンテナ名> ps aux` で `sleep` プロセスが動いていることを確認する。

## 解答

```bash
docker run -it --name ubuntu-tmp ubuntu bash
touch /tmp/test.txt
exit

docker run -d --name alpine-sleep alpine sleep 300

docker ps
docker exec -it alpine-sleep ps aux
```