# Level5 - 問題2（統合）：バックアップ・リストアとロール設計

## 使用する要素
運用コマンド（pg_dump, pg_restore/psql）／DCL（ロール設計）

## 問題

これまで作成したテーブル群（`customers`, `products`, `categories`, `orders`, `stock`, `employees`など）が入った`practice_db`を対象に、以下を行え。

1. `pg_dump`を使って、`practice_db`全体のバックアップファイルを取得せよ（コンテナ内、またはホスト側にファイルを出力する手順を整理すること）
2. `practice_db_restored`という新しいデータベースを作成し、取得したバックアップファイルからデータをリストアせよ
3. リストア後のデータベースに対して、以下2種類のロールを設計し、権限を付与せよ
   - 読み取り専用ロール：すべてのテーブルへの`SELECT`のみ可能
   - 書き込み可能ロール：`orders`と`stock`への`INSERT`/`UPDATE`は可能だが、`DELETE`と`DDL`操作（`CREATE`/`DROP`/`ALTER`）は不可

## 確認observation

- 本番運用ではバックアップの定期取得だけでなく、「リストアが実際にできるか」の確認（リストア訓練）も重要であることを意識すること
