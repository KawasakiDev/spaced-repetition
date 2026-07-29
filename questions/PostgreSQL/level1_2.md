# Level1 - 問題2：外部キー制約とカテゴリ集計

## 使用する要素
DDL（CREATE TABLE, FOREIGN KEY）／DML（INSERT）／集計（JOIN, GROUP BY）

## 問題

以下の2つのテーブルを作成せよ。

**categoriesテーブル**
- `id`：自動連番の主キー
- `name`：必須、50文字以内

**productsテーブル**
- `id`：自動連番の主キー
- `name`：必須、100文字以内
- `price`：数値（小数を含む金額として扱えるデータ型を使うこと）
- `category_id`：`categories.id`を参照する外部キー

作成後、`categories`に2件（例：「食品」「日用品」）、`products`に5件（それぞれ`category_id`を割り振る）のデータを投入せよ。

最後に、`JOIN`と`GROUP BY`を使って、**カテゴリごとの商品数**を集計するクエリを作成せよ。

## 確認observation

- 存在しない`category_id`を指定して`products`にINSERTしようとするとエラーになることも確認すること（外部キー制約の動作確認）

## 解答

```sql
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    category_id INTEGER REFERENCES categories(id)
);

INSERT INTO categories (name) VALUES ('食品'), ('日用品');

INSERT INTO products (name, price, category_id) VALUES
    ('りんご', 150, 1),
    ('パン', 200, 1),
    ('牛乳', 180, 1),
    ('洗剤', 500, 2),
    ('ティッシュ', 300, 2);

SELECT c.name AS category, COUNT(*) AS product_count
FROM products p
JOIN categories c ON p.category_id = c.id
GROUP BY c.name;

-- 存在しないcategory_idでエラーになることを確認
INSERT INTO products (name, price, category_id) VALUES ('不正データ', 100, 999);
```
