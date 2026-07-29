# Level4 - 問題3（統合）：インデックスとトランザクション分離レベル

## 使用する要素
DDL（CREATE INDEX）／EXPLAIN ANALYZE／TCL（トランザクション分離レベル）

## 問題

### パート1：インデックスと実行計画

1. `orders`テーブルに大量のダミーデータ（1万件程度、`generate_series`などを使って生成してよい）を投入せよ
2. `customer_id`で絞り込む`SELECT`文に対して`EXPLAIN ANALYZE`を実行し、インデックスがない状態での実行計画（Seq Scanになっているはず）を確認せよ
3. `customer_id`カラムに`CREATE INDEX`でインデックスを作成せよ
4. 同じ`SELECT`文で再度`EXPLAIN ANALYZE`を実行し、実行計画がインデックスを使う形（Index Scan）に変わったことを確認せよ

### パート2：トランザクション分離レベルの比較

2つのセッション（ターミナルを2つ開いて`psql`に接続）を用意し、以下の手順でトランザクション分離レベルの違いを確認せよ。

1. セッションAで`BEGIN`し、分離レベルを`READ COMMITTED`に設定した上で、`products`のある商品の`price`を`SELECT`する
2. セッションBで同じ商品の`price`を`UPDATE`して`COMMIT`する
3. セッションAで再度同じ商品を`SELECT`し、値が変わって見えることを確認する（`READ COMMITTED`の挙動）
4. 同様の手順を、セッションAの分離レベルを`REPEATABLE READ`に変えて再実行し、値が変わって見えないことを確認する

## 確認observation

- `EXPLAIN`と`EXPLAIN ANALYZE`の違い（実際に実行するかどうか）を理解しておくこと

## 解答

```sql
-- パート1: インデックスと実行計画
INSERT INTO orders (customer_id, status, amount)
SELECT
    (random() * 2 + 1)::int,
    'pending',
    (random() * 10000)::numeric(10, 2)
FROM generate_series(1, 10000);

EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 2;

CREATE INDEX idx_orders_customer_id ON orders (customer_id);

EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 2;
```

```sql
-- パート2: トランザクション分離レベル(セッションA)
BEGIN TRANSACTION ISOLATION LEVEL READ COMMITTED;
SELECT price FROM products WHERE id = 1;
-- (セッションBのCOMMIT後に再実行)
SELECT price FROM products WHERE id = 1;
COMMIT;
```

```sql
-- セッションB
UPDATE products SET price = price + 100 WHERE id = 1;
COMMIT;
```

```sql
-- セッションAをREPEATABLE READで再実行
BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
SELECT price FROM products WHERE id = 1;
-- (セッションBの更新・COMMIT後に再実行しても値は変わらない)
SELECT price FROM products WHERE id = 1;
COMMIT;
```
