**問題1-4**  
`/work`配下に深さ3階層のディレクトリ（例：`a/b/c`）を1コマンドで作成し、その最下層`c`に`data.txt`を作成せよ。  
その後、`a`ディレクトリ全体を`tree`コマンドで表示し、階層構造を確認せよ。

## 解答

```bash
mkdir -p /work/a/b/c
touch /work/a/b/c/data.txt

tree /work/a
```