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

## 解答

```sql
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(id),
    status VARCHAR(20) CHECK (status IN ('pending', 'shipped', 'cancelled')),
    amount NUMERIC(10, 2) CHECK (amount >= 0)
);

INSERT INTO orders (customer_id, status, amount) VALUES (1, 'pending', 3000);

-- 制約違反(エラーになることを確認)
INSERT INTO orders (customer_id, status, amount) VALUES (1, 'delivered', 3000);
INSERT INTO orders (customer_id, status, amount) VALUES (1, 'pending', -100);
```
