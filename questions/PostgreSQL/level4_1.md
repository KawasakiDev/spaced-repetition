# Level4 - 問題1：ウィンドウ関数による集計とビュー化

## 使用する要素
DDL（CREATE VIEW）／ウィンドウ関数（SUM() OVER, RANK()）

## 問題

`orders`テーブルを使って、以下の集計を行うクエリを作成せよ。

1. 顧客ごとに、注文を`created_at`（または`id`）の順に並べた際の**注文金額の累計（running total）**をウィンドウ関数で算出する
2. 同時に、顧客ごとの**注文金額が大きい順の順位**を`RANK()`で算出する
3. 上記の結果を`customer_order_ranking`という名前の`VIEW`として保存する
4. 作成したビューに対して`SELECT`し、意図した結果になっているか確認する

## 確認observation

- ウィンドウ関数の`PARTITION BY`と`ORDER BY`の役割の違いを意識すること

## 解答

```sql
CREATE VIEW customer_order_ranking AS
SELECT
    customer_id,
    id AS order_id,
    amount,
    SUM(amount) OVER (PARTITION BY customer_id ORDER BY id) AS running_total,
    RANK() OVER (PARTITION BY customer_id ORDER BY amount DESC) AS amount_rank
FROM orders;

SELECT * FROM customer_order_ranking;
```
