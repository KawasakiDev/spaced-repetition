# Level3 - 問題1：読み取り専用ロールの作成

## 使用する要素
DCL（CREATE ROLE, GRANT）／DML（SELECT, INSERT）

## 問題

1. `read_only_user`というロールを作成し、パスワードを設定してログイン可能（`LOGIN`属性）にせよ
2. このロールに対して、`customers`テーブルと`orders`テーブルへの`SELECT`権限のみを付与せよ（`INSERT`/`UPDATE`/`DELETE`権限は付与しないこと）
3. `read_only_user`として接続し、`customers`への`SELECT`が成功することを確認せよ
4. 同じ接続で`customers`への`INSERT`を試み、権限不足でエラーになることを確認せよ

## 確認observation

- PostgreSQLでは、テーブル作成後にデフォルトで他ユーザーに権限が付与されるわけではない点を意識すること（明示的な`GRANT`が必要）
