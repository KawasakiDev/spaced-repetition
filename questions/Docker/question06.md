### Q6: Custom Dockerfileの作成（Python対話環境）
- **お題:** PyTorch環境が含まれたベースイメージを使用し、起動時に自動でPythonインタラクティブモードが入るカスタムイメージを作成する。
- **要件:**
  1. `Dockerfile` を作成し、ベースイメージに `pytorch/pytorch:2.1.2-cuda11.8-cudnn8-runtime` を指定する。
  2. `CMD` 命令を使用して、起動時に `python` が自動実行されるように定義する。
  3. `docker build -t my-pytorch-env .` でイメージをビルドする。
- **確認方法:**
  - `docker run -it --name my-pytorch-container my-pytorch-env` を実行し、ターミナルに直接 `>>>`（Pythonの対話プロンプト）が表示されるか確認する。

## 解答

```dockerfile
FROM pytorch/pytorch:2.1.2-cuda11.8-cudnn8-runtime
CMD ["python"]
```

```bash
docker build -t my-pytorch-env .
docker run -it --name my-pytorch-container my-pytorch-env
```