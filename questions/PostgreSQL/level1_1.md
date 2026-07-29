# Level1 - 問題1：顧客テーブルの作成と初期データ投入

## 使用する要素
DDL（CREATE TABLE）／DML（INSERT, SELECT）

## 問題

ECサイトを想定し、`customers`テーブルを作成せよ。カラムは以下の条件を満たすこと。

- `id`：自動連番の主キー
- `name`：必須（NULL不可）、100文字以内
- `email`：一意制約、必須（NULL不可）
- `created_at`：デフォルトで現在時刻が入る

テーブル作成後、以下の3件のダミーデータを`INSERT`せよ。

| name | email |
|---|---|
| 田中太郎 | tanaka@example.com |
| 佐藤花子 | sato@example.com |
| 鈴木一郎 | suzuki@example.com |

最後に、全件を`SELECT`して登録内容を確認せよ。

## 確認observation

- `created_at`が自動でセットされていることを確認すること
- `id`が自動で連番になっていることを確認すること

## 解答

```sql
CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT now()
);

INSERT INTO customers (name, email) VALUES
    ('田中太郎', 'tanaka@example.com'),
    ('佐藤花子', 'sato@example.com'),
    ('鈴木一郎', 'suzuki@example.com');

SELECT * FROM customers;
```
