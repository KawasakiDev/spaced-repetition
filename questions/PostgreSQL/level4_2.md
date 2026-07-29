# Level4 - 問題2：再帰CTEで組織階層をたどる

## 使用する要素
DDL（CREATE TABLE, 自己参照の外部キー）／DML（INSERT）／再帰CTE（WITH RECURSIVE）

## 問題

1. `employees`テーブルを作成せよ。カラムは`id`（主キー）, `name`, `manager_id`（自分自身の`employees.id`を参照する外部キー、トップの社員は`NULL`）とする
2. 3〜4階層程度の組織データ（例：社長 → 部長 → 課長 → メンバー）を`INSERT`せよ
3. `WITH RECURSIVE`を使い、ある特定の社員（例：ある部長）を起点として、**その配下にいる全ての社員（部下の部下も含む）**を取得するクエリを作成せよ

## 確認observation

- 再帰CTEの「初期条件（アンカー部分）」と「再帰条件」がそれぞれどの役割を持っているか説明できるようにしておくこと

## 解答

```sql
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    manager_id INTEGER REFERENCES employees(id)
);

INSERT INTO employees (name, manager_id) VALUES ('社長', NULL);
INSERT INTO employees (name, manager_id) VALUES ('部長A', 1);
INSERT INTO employees (name, manager_id) VALUES ('課長A-1', 2);
INSERT INTO employees (name, manager_id) VALUES ('メンバーA-1-1', 3);
INSERT INTO employees (name, manager_id) VALUES ('メンバーA-1-2', 3);

WITH RECURSIVE subordinates AS (
    SELECT id, name, manager_id
    FROM employees
    WHERE id = 2

    UNION ALL

    SELECT e.id, e.name, e.manager_id
    FROM employees e
    JOIN subordinates s ON e.manager_id = s.id
)
SELECT * FROM subordinates;
```
