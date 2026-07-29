**問題2-3**  
問題2-1で作成した`access.log`から、各IPアドレスが何回出現しているかを集計し、出現回数が多い順に並べて`/work/ip_count.txt`に保存せよ（`sort`, `uniq -c`などを組み合わせる）。

## 解答

```bash
awk '{print $1}' /work/access.log | sort | uniq -c | sort -rn > /work/ip_count.txt
```