**問題5-2（総合）**  
コンテナ内で以下の状況を再現し、対応せよ：ディスク容量が不足しているという想定で、`/work`配下に大きめのダミーファイル（`dd`コマンドなどで作成）をいくつか置く。  
①ディスク使用量の全体像を確認するコマンドを実行  
②`/work`内でどのディレクトリ・ファイルが容量を消費しているかを特定  
③不要なファイルを削除して容量を解放 ④解放後に容量が減っていることを確認する、という一連の対応をコマンドで行え。

## 解答

```bash
dd if=/dev/zero of=/work/dummy1.bin bs=1M count=200
dd if=/dev/zero of=/work/dummy2.bin bs=1M count=300

df -h

du -sh /work/* | sort -rh

rm /work/dummy1.bin /work/dummy2.bin

df -h
```