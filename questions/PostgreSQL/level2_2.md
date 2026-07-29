# Level2 - 問題2：一括UPDATEとトランザクションでの検証

## 使用する要素
TCL（BEGIN, COMMIT, ROLLBACK）／DML（UPDATE, SELECT）

## 問題

`products`テーブル（問題1-2で作成）の全商品の価格を10%引きにする、という処理を安全に検証しながら実施する。

1. まず`UPDATE`前の状態として、全商品の`id`と`price`を`SELECT`で確認・記録する
2. `BEGIN`でトランザクションを開始し、全商品の`price`を10%引きにする`UPDATE`を実行する
3. トランザクション内で再度`SELECT`し、価格が正しく更新されていることを確認する
4. ここで`ROLLBACK`し、価格が元の値に戻っていることを`SELECT`で確認する
5. 同じ`UPDATE`を再度実行し、今度は`COMMIT`して確定させる

## 確認observation

- 「本番実行前にトランザクション内で確認してからCOMMITする」という進め方は、実務でも事故防止のためによく使われる手順である

## 解答

```sql
SELECT id, price FROM products;

BEGIN;

UPDATE products SET price = price * 0.9;

SELECT id, price FROM products;

ROLLBACK;

SELECT id, price FROM products;

BEGIN;

UPDATE products SET price = price * 0.9;

COMMIT;
```
