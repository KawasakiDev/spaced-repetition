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
