# Level1 - 問題3：CHECK制約の設定と検証

## 使用する要素
DDL（CREATE TABLE, CHECK制約, FOREIGN KEY）／DML（INSERT）

## 問題

`orders`テーブルを作成せよ。カラムと制約は以下の通り。

- `id`：自動連番の主キー
- `customer_id`：`customers.id`（問題1-1で作成したテーブル）を参照する外部キー
- `status`：`'pending'`, `'shipped'`, `'cancelled'`のいずれかの値のみ許可する`CHECK`制約
- `amount`：0以上の値のみ許可する`CHECK`制約

テーブル作成後、以下2パターンのデータ投入を試すこと。

1. `status = 'pending'`, `amount = 3000`など、制約を満たす正常なデータを1件INSERT
2. `status = 'delivered'`（許可されていない値）や`amount = -100`（負の値）など、制約に違反するデータをINSERTしようとして、エラーになることを確認

## 確認observation

- エラーメッセージにどの制約に違反したかが表示されることを確認すること
