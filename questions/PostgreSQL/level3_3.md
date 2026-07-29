# Level3 - 問題3：一時的な権限付与とREVOKE

## 使用する要素
DCL（GRANT, REVOKE）／DML（UPDATE）

## 問題

1. 問題3-1で作成した`read_only_user`に対して、一時的に`products`テーブルへの`UPDATE`権限を`GRANT`せよ
2. `read_only_user`として接続し、`products`の`price`を`UPDATE`できることを確認せよ
3. 動作確認後、付与した`UPDATE`権限を`REVOKE`せよ
4. `REVOKE`後、再度`UPDATE`を試みてエラーになることを確認せよ

## 確認observation

- 権限を「付与して確認し、不要になったら取り消す」という一連の流れは、実務における一時的な作業権限の付与（例：障害調査のための一時アクセス）でも使われる考え方である

## 解答

```sql
GRANT UPDATE ON products TO read_only_user;
```

```bash
psql -U read_only_user -d practice_db
```

```sql
UPDATE products SET price = 999 WHERE id = 1;
```

```sql
REVOKE UPDATE ON products FROM read_only_user;
```

```bash
psql -U read_only_user -d practice_db
```

```sql
-- 権限不足でエラーになることを確認
UPDATE products SET price = 999 WHERE id = 1;
```
