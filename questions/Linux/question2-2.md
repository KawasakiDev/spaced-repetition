**問題2-2**  
`/etc`ディレクトリ配下のファイル一覧を取得し、拡張子が`.conf`のものだけを抜き出し、さらにアルファベット順に並び替えた結果を`/work/conf_list.txt`に保存せよ。  
合計何件あったかも確認すること。

## 解答

```bash
find /etc -type f -name "*.conf" | sort > /work/conf_list.txt

wc -l /work/conf_list.txt
```