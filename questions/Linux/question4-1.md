**問題4-1**  
`/work`配下の`.txt`ファイルをすべて1つのtarアーカイブ（`text_files.tar.gz`）にまとめ、圧縮せよ。  
その後、別のディレクトリに展開し、元のファイルと展開後のファイルの中身が一致するか`diff`で確認せよ。

## 解答

```bash
cd /work
tar -czvf text_files.tar.gz *.txt

mkdir -p /work/extracted
tar -xzvf text_files.tar.gz -C /work/extracted

diff /work/<元ファイル名>.txt /work/extracted/<元ファイル名>.txt
```