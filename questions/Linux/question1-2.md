**問題1-2**  
`/work/logs`ディレクトリを作成し、その中に`app_2024-01-01.log`から`app_2024-01-05.log`まで5つの空ファイルを作成せよ。  
その後、ファイル名の日付部分を確認せずに、拡張子が`.log`のファイルだけを`/work/logs_archive`という新規ディレクトリへ**移動**せよ（`logs`ディレクトリ自体は残すこと）。

## 解答

```bash
mkdir -p /work/logs
touch /work/logs/app_2024-01-0{1..5}.log

mkdir -p /work/logs_archive
mv /work/logs/*.log /work/logs_archive/
```