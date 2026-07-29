# Level3 - 問題2：グループロールを使った権限管理

## 使用する要素
DCL（CREATE ROLE, GRANT, グループロールへの所属）

## 問題

1. `app_writers`というグループロール（ログイン属性は不要）を作成せよ
2. `app_writers`に対して、`orders`テーブルへの`INSERT`, `UPDATE`, `DELETE`権限を付与せよ
3. `user1`というログイン可能なロールを新規作成せよ
4. `user1`を`app_writers`グループに所属させよ（`GRANT app_writers TO user1;`）
5. `user1`として接続し、`orders`テーブルに直接権限を付与されていないにもかかわらず、`INSERT`が成功することを確認せよ

## 確認observation

- グループロールに権限をまとめておくと、メンバーの追加・削除だけで権限管理ができ、実務でも管理コストが下がることを理解すること

## 解答

```sql
CREATE ROLE app_writers;

GRANT INSERT, UPDATE, DELETE ON orders TO app_writers;

CREATE ROLE user1 WITH LOGIN PASSWORD 'password123';

GRANT app_writers TO user1;
```

```bash
psql -U user1 -d practice_db
```

```sql
INSERT INTO orders (customer_id, status, amount) VALUES (1, 'pending', 1000);
```
