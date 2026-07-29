**問題1-5（統合）**  
以下を1つの作業として行え：`/work/sandbox`を作成 → その中に`file1.txt`, `file2.txt`, `file3.txt`を作成  
→ `file2.txt`のみ削除 → 残った2つのファイルの中身を1つのファイル`merged.txt`にまとめる（結合する）。

## 解答

```bash
mkdir -p /work/sandbox
cd /work/sandbox
touch file1.txt file2.txt file3.txt

rm file2.txt

cat file1.txt file3.txt > merged.txt
```