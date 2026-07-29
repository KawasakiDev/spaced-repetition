# Level2 - 問題4：SAVEPOINTを使った部分的なロールバック

## 使用する要素
TCL（BEGIN, SAVEPOINT, ROLLBACK TO, COMMIT）／DML（INSERT）

## 問題

複数の顧客データを登録する中で、一部だけを取り消したい場面を想定する。

1. `BEGIN`でトランザクションを開始する
2. 顧客A（例：`山田次郎`）を`customers`に`INSERT`する
3. 顧客Aの挿入直後に`SAVEPOINT sp1`を設定する
4. 顧客B（例：`高橋三郎`）を`INSERT`する
5. 顧客C（例：`伊藤四郎`）を`INSERT`する
6. Cの登録内容に問題があったと仮定し、`ROLLBACK TO sp1`でCの登録のみを取り消す
7. 最終的にA・Bのみが登録されている状態で`COMMIT`する
8. `SELECT`で最終的に登録されている顧客を確認する

## 確認observation

- `SAVEPOINT`は、トランザクション全体を取り消さずに一部だけ取り消したい場合に有効であることを理解すること

## 解答

```sql
BEGIN;

INSERT INTO customers (name, email) VALUES ('山田次郎', 'yamada@example.com');

SAVEPOINT sp1;

INSERT INTO customers (name, email) VALUES ('高橋三郎', 'takahashi@example.com');
INSERT INTO customers (name, email) VALUES ('伊藤四郎', 'ito@example.com');

ROLLBACK TO sp1;

COMMIT;

SELECT * FROM customers;
```
