### Q8: マルチステージビルドによるイメージ軽量化
- **お題:** Go言語やNode.jsなどのビルドが必要なアプリに対し、Multi-stage Build を適用して最終イメージサイズを大幅に削る。
- **要件:**
  1. ステージ1（`builder`）: ビルド環境でソースコードをコンパイルする。
  2. ステージ2（`runner`）: 軽量な実行環境（`alpine` や `scratch`）を用意し、ステージ1で生成された実行ファイルのみを `COPY --from=builder` で移設する。
- **確認方法:**
  - `docker images` で作成されたイメージサイズを確認し、単一ステージでビルドした場合と比べて極小化(数MB〜数十MB程度)されていることを確認する。

## 解答

```dockerfile
# ステージ1: builder
FROM golang:1.22 AS builder
WORKDIR /app
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -o app .

# ステージ2: runner
FROM alpine:latest AS runner
WORKDIR /app
COPY --from=builder /app/app .
CMD ["./app"]
```

```bash
docker build -t my-app .
docker images
```