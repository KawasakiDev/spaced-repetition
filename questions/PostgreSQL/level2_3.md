# Level2 - 問題3：注文キャンセル時の在庫戻し処理

## 使用する要素
DDL（CREATE TABLE）／DML（UPDATE）／TCL（BEGIN, COMMIT）

## 問題

在庫管理を行う`stock`テーブルを新規作成せよ（カラム：`product_id`（`products.id`への外部キー）、`quantity`（数量、0以上のCHECK制約付き））。作成後、既存の`products`各商品に対応する初期在庫データを投入せよ。

その上で、「ある注文をキャンセルする」処理を1つのトランザクションとして実装せよ。

1. `BEGIN`でトランザクションを開始する
2. `orders`テーブルの対象注文の`status`を`'cancelled'`に`UPDATE`する
3. 同時に、`stock`テーブルの該当商品の`quantity`を、注文数量分だけ加算（戻す）`UPDATE`する
4. 両方の更新が正しく行われたことを`SELECT`で確認し、`COMMIT`する

## 確認observation

- 2つのUPDATEが「両方成功する」か「両方失敗する」かの一貫性を保つのがトランザクションの目的であることを意識すること

## 解答

```sql
CREATE TABLE stock (
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER NOT NULL CHECK (quantity >= 0)
);

INSERT INTO stock (product_id, quantity)
SELECT id, 100 FROM products;

BEGIN;

UPDATE orders SET status = 'cancelled' WHERE id = 1;

UPDATE stock SET quantity = quantity + 2 WHERE product_id = 1;

SELECT * FROM orders WHERE id = 1;
SELECT * FROM stock WHERE product_id = 1;

COMMIT;
```
