# Level2 - 問題1：トランザクションによる複数テーブル操作

## 使用する要素
TCL（BEGIN, COMMIT, ROLLBACK）／DML（INSERT）

## 問題

新規顧客が注文をする、という一連の処理を想定する。

1. `BEGIN`でトランザクションを開始する
2. `customers`テーブルに新規顧客を1件`INSERT`する
3. 続けて`orders`テーブルにその顧客の注文を1件`INSERT`する（`customer_id`は直前でINSERTした顧客のidを使う）
4. ここで一度`ROLLBACK`し、`customers`と`orders`のどちらにもデータが反映されていないことを確認する
5. 同じ処理を再度行い、今度は`COMMIT`して正常にデータが反映されることを確認する

## 確認observation

- `ROLLBACK`した場合、`customers`に自動採番された`id`が「歯抜け」になることがある点にも触れておくとよい（`SERIAL`のシーケンスはロールバックされない仕様のため）

## 解答

```sql
BEGIN;

INSERT INTO customers (name, email) VALUES ('新規太郎', 'shinki@example.com');

INSERT INTO orders (customer_id, status, amount)
VALUES (currval('customers_id_seq'), 'pending', 5000);

ROLLBACK;

-- どちらにも反映されていないことを確認
SELECT * FROM customers WHERE email = 'shinki@example.com';

-- 同じ処理を再度行いCOMMIT
BEGIN;

INSERT INTO customers (name, email) VALUES ('新規太郎', 'shinki@example.com');

INSERT INTO orders (customer_id, status, amount)
VALUES (currval('customers_id_seq'), 'pending', 5000);

COMMIT;
```
