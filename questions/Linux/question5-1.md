**問題5-1（総合）**  
架空のWebサーバのログファイル（1000行程度、ステータスコード・IP・タイムスタンプを含む形式を自作してよい）を用意せよ。  
以下をすべて満たす調査を行い、結果を`/work/investigation_report.txt`にまとめよ。  
1. 直近のアクセスの中でエラー（5xx系）が発生している時間帯を特定
2. 最もアクセス数の多い上位5つのIPアドレスを抽出
3. 特定のIPアドレスからのアクセスだけを別ファイルに保存
4. ディスク容量を圧迫しないよう、調査対象のログを圧縮してアーカイブ化

## 解答

```bash
for i in $(seq 1 1000); do
  ip="192.168.1.$((RANDOM % 50))"
  hour=$(printf "%02d" $((RANDOM % 24)))
  status=$([ $((RANDOM % 5)) -eq 0 ] && echo 500 || echo 200)
  echo "$ip - - [10/Jan/2024:$hour:00:00 +0900] \"GET /page$i\" $status"
done > /work/access.log

# 1. 5xx系エラーが発生している時間帯を特定
grep ' 5[0-9][0-9]$' /work/access.log | grep -oE ':[0-9]{2}:[0-9]{2}:[0-9]{2}' | cut -d: -f2 | sort | uniq -c | sort -rn

# 2. 最もアクセス数の多い上位5IPを抽出
awk '{print $1}' /work/access.log | sort | uniq -c | sort -rn | head -5

# 3. 特定IPアドレスのアクセスを別ファイルに保存
grep '^192.168.1.10 ' /work/access.log > /work/ip_192.168.1.10.log

# 4. ログを圧縮してアーカイブ化
gzip -k /work/access.log
```