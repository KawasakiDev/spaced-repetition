# Level3 - 問題4（統合）：スキーマを使った権限の分離

## 使用する要素
DDL（CREATE SCHEMA, CREATE TABLE）／DCL（CREATE ROLE, GRANT USAGE, GRANT SELECT）／DML（INSERT）

## 問題

1. `sales`という新しいスキーマを作成せよ
2. `sales`スキーマの中に`monthly_report`テーブル（カラムは`id`, `month`, `total_amount`など自由に設計）を作成し、適当なデータを2〜3件投入せよ
3. `analyst_role`というログイン可能なロールを作成せよ
4. `analyst_role`に対して、`sales`スキーマへの`USAGE`権限と、`sales.monthly_report`テーブルへの`SELECT`権限のみを付与せよ
5. `analyst_role`として接続し、`sales.monthly_report`は参照できるが、`public`スキーマの既存テーブル（例：`customers`）にはアクセスできないことを確認せよ

## 確認observation

- PostgreSQLでは、テーブルへの権限だけでなく、スキーマ自体への`USAGE`権限がないとテーブルにアクセスできない点に注意すること

## 解答

```sql
CREATE SCHEMA sales;

CREATE TABLE sales.monthly_report (
    id SERIAL PRIMARY KEY,
    month VARCHAR(7),
    total_amount NUMERIC(12, 2)
);

INSERT INTO sales.monthly_report (month, total_amount) VALUES
    ('2024-01', 150000),
    ('2024-02', 180000);

CREATE ROLE analyst_role WITH LOGIN PASSWORD 'password123';

GRANT USAGE ON SCHEMA sales TO analyst_role;
GRANT SELECT ON sales.monthly_report TO analyst_role;
```

```bash
psql -U analyst_role -d practice_db
```

```sql
SELECT * FROM sales.monthly_report;

-- publicスキーマにはアクセスできないことを確認
SELECT * FROM customers;
```
