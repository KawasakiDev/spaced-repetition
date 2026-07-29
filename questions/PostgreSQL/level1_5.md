# Level1 - 問題5：テーブル削除と条件付きデータ削除

## 使用する要素
DDL（CREATE TABLE, DROP TABLE）／DML（INSERT, DELETE, SELECT）

## 問題

1. テスト用に`temp_logs`テーブル（カラムは`id`と`message`のみでよい）を作成し、適当なデータを2〜3件INSERTせよ。
2. その後、`temp_logs`テーブル全体を`DROP TABLE`で削除せよ。
3. 問題1-3で作成した`orders`テーブルから、`status`が`'cancelled'`のレコードのみを`DELETE`で削除せよ（事前に`status = 'cancelled'`のデータを数件INSERTしておくこと）。
4. 削除前と削除後で`SELECT COUNT(*)`を実行し、件数が正しく減っていることを確認せよ。

## 確認observation

- `DROP TABLE`後に`temp_logs`を`SELECT`しようとするとエラーになることを確認すること

## 解答

```sql
CREATE TABLE temp_logs (
    id SERIAL PRIMARY KEY,
    message TEXT
);

INSERT INTO temp_logs (message) VALUES ('log1'), ('log2'), ('log3');

DROP TABLE temp_logs;

-- DROP後にSELECTするとエラーになることを確認
SELECT * FROM temp_logs;

INSERT INTO orders (customer_id, status, amount) VALUES
    (1, 'cancelled', 1000),
    (1, 'cancelled', 2000);

SELECT COUNT(*) FROM orders;

DELETE FROM orders WHERE status = 'cancelled';

SELECT COUNT(*) FROM orders;
```
