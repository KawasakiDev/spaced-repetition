# Level1 - 問題4：カラムの追加と一意制約の確認

## 使用する要素
DDL（ALTER TABLE）／DML（UPDATE, INSERT）

## 問題

問題1-1で作成した`customers`テーブルに対して、以下を行え。

1. `phone_number`カラム（NULL許容）を`ALTER TABLE`で追加する
2. 既存の3件のデータに対して、`UPDATE`で任意の電話番号を設定する（顧客ごとに異なる値でよい）
3. 既存のメールアドレス（例：`tanaka@example.com`）と同じ値で新しい顧客を`INSERT`しようとし、一意制約によってエラーになることを確認する

## 確認observation

- `\d customers`（psqlのメタコマンド）でテーブル構造を確認し、`phone_number`カラムが追加されていることを確認すること
