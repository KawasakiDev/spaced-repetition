# Level5 - 問題3（統合・実務シナリオ）：注文処理の一連のトランザクション

## 使用する要素
DML（SELECT, UPDATE, INSERT）／TCL（BEGIN, COMMIT, ROLLBACK）／制約（CHECK, トリガー）

## 問題

「新規注文を受け付ける」という実務的な処理を、1つのトランザクションとして実装せよ。処理の流れは以下の通りとする。

1. `BEGIN`でトランザクションを開始する
2. 対象商品の`stock.quantity`を`SELECT`し、注文数量分の在庫があるか確認する
3. 在庫が十分にある場合：
   - `stock.quantity`を注文数量分だけ`UPDATE`で減らす
   - `orders`テーブルに新規注文レコードを`INSERT`する（`status`は`'pending'`）
   - `COMMIT`して確定する
4. 在庫が不足している場合：
   - どのUPDATE・INSERTも行わず（あるいは行った操作を`ROLLBACK`し）、注文を受け付けずに処理を終了する

以下の2パターンを実際に試すこと。

- **パターンA**：在庫が十分にある商品に対して注文処理を行い、正常にCOMMITされることを確認する
- **パターンB**：在庫が不足している商品に対して注文処理を試み、`ROLLBACK`されて`stock`・`orders`のどちらにも変更が反映されていないことを確認する

## 確認observation

- 問題5-1で作成したトリガーが、この処理においても不正な在庫更新を防ぐ「最後の防衛線」として機能していることを意識すること

## 解答

```sql
-- パターンA: 在庫が十分な場合
BEGIN;

SELECT quantity FROM stock WHERE product_id = 1 FOR UPDATE;

UPDATE stock SET quantity = quantity - 3 WHERE product_id = 1;

INSERT INTO orders (customer_id, status, amount) VALUES (1, 'pending', 3000);

COMMIT;
```

```sql
-- パターンB: 在庫が不足している場合
BEGIN;

SELECT quantity FROM stock WHERE product_id = 1 FOR UPDATE;

-- 在庫を上回る数量を指定するとトリガーでエラーになる
UPDATE stock SET quantity = quantity - 999999 WHERE product_id = 1;

ROLLBACK;

SELECT * FROM stock WHERE product_id = 1;
SELECT * FROM orders WHERE customer_id = 1 ORDER BY id DESC LIMIT 1;
```
