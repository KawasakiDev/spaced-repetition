# PostgreSQL学習ロードマップ（Docker実践 × エビングハウス反復学習）

## 0. このドキュメントの使い方

- 演習問題は`problems`フォルダに1問1ファイルで格納しています。
- 各問題の解答は掲載していません。解答が欲しいときは「（問題番号）の解答を教えてください。」と伝えてください。
- SELECT/FROM/WHERE/JOIN/WITHなどの参照系操作はSnowflakeでの経験を前提とし、DDL・DML・DCL・TCLと、それらを組み合わせた実務的な操作に重点を置いています。
- レベルが上がるほど1日の新規問題数を減らし、代わりに過去問の「復習」を混ぜています（エビングハウスの忘却曲線：翌日・3日後・7日後・14日後・30日後に復習すると定着しやすいという考え方に基づく）。

---

## 1. Docker環境構築

### 1-1. 作業用フォルダの準備（ホスト側）

```bash
mkdir -p ~/postgres-practice
cd ~/postgres-practice
```

### 1-2. docker-compose.ymlの作成

永続化のため、データをホスト側にマウントしたPostgreSQLコンテナを用意します。

```yaml
# ~/postgres-practice/docker-compose.yml
version: "3.8"
services:
  postgres:
    image: postgres:16
    container_name: pg-practice
    restart: unless-stopped
    environment:
      POSTGRES_USER: practice_admin
      POSTGRES_PASSWORD: practice_pass
      POSTGRES_DB: practice_db
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:
```

### 1-3. コンテナの起動

```bash
docker compose up -d
```

### 1-4. コンテナへの接続（psql）

```bash
docker exec -it pg-practice psql -U practice_admin -d practice_db
```

- 接続後は`\dt`でテーブル一覧、`\du`でロール一覧、`\d テーブル名`でテーブル構造を確認できます。
- `\q`で終了します。

### 1-5. 演習で複数ロール・複数セッションを扱う場合

Level3以降ではロール（ユーザー）を切り替えて動作確認する問題があります。以下のように、ユーザーを指定して別セッションで接続できます。

```bash
docker exec -it pg-practice psql -U read_only_user -d practice_db
```

トランザクション分離レベルの検証などで「2つのセッション」が必要な場合は、ターミナルを2つ開き、それぞれで`docker exec -it pg-practice psql ...`を実行してください。

---

## 2. レベル構成

| レベル | テーマ | 新規問題数/日 | 目安期間 | 問題数 |
|---|---|---|---|---|
| Level 1 | DDLの基礎・制約・基本DML | 3〜4問 | Day1〜3 | 5問 |
| Level 2 | DML（INSERT/UPDATE/DELETE）とTCL（トランザクション） | 2〜3問 | Day4〜7 | 4問 |
| Level 3 | DCL（ロール・権限管理） | 2問 | Day8〜11 | 4問 |
| Level 4 | 高度なクエリ・インデックス・トランザクション分離レベル | 1〜2問 | Day12〜16 | 3問 |
| Level 5 | 実務総合演習（トリガー・バックアップ・実務シナリオ） | 1問 | Day17〜22 | 3問 |

問題ファイルは`problems/level1_1.md`〜`problems/level5_3.md`という名前で格納しています。

---

## 3. 習得レベルの目安

### 1. 基本的な CRUD 操作
 - SELECT, INSERT, UPDATE, DELETE を正確に書ける
 - WHERE、ORDER BY、LIMIT などの基本句を使いこなせる
 - Snowflake 経験があるなら、ここは既にクリア

### 2. テーブル設計・作成
 - CREATE TABLE で テーブルを一から設計できる
 - データ型の選択が適切（INTEGER, VARCHAR, TIMESTAMP, BOOLEAN, JSON など）
 - 主キー（PRIMARY KEY）、外部キー（FOREIGN KEY） を正確に定義できる
 - 例：ユーザーテーブル、投稿テーブルなどを関連させて設計できる

### 3. JOIN の完全な理解と使用
 - INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN の違いが説明できる
 - 複数テーブル間でのデータ取得が正確にできる
 - N+1 問題を理解し、回避できる

### 4. インデックス
 - CREATE INDEX でインデックスを作成できる
 - どのカラムにインデックスを張るべきかの判断ができる
 - EXPLAIN ANALYZE でクエリの実行計画を確認し、最適化できる
 - 本番環境で「クエリが遅い」を自力で診断・改善できる

### 5. トランザクション・制約
 - BEGIN, COMMIT, ROLLBACK の概念が理解できている
 - UNIQUE, NOT NULL, DEFAULT, CHECK などの制約を正確に設定できる
 - ACID 特性を説明できる

### 6. スキーマ管理・マイグレーション
 - テーブル構造の変更（ALTER TABLE）ができる
 - Alembic（Python ORM のマイグレーションツール）で本番反映できる
 - 本番環境でのスキーマ変更を安全に実行できる

### 7. 基本的な管理操作
 - psql コマンドライン操作（接続、クエリ実行、メタコマンド）
 - ユーザー・ロール管理（CREATE USER, GRANT など）
 - データベースのバックアップ・リストア（pg_dump, pg_restore）
 - 重要スキル（実務で頻繁に必要）

### 8. 集計・グループ化
 - GROUP BY, HAVING, COUNT(), SUM(), AVG() などが使える
 - 複雑な集計クエリが書ける

### 9. ウィンドウ関数
 - ROW_NUMBER(), RANK(), LAG(), LEAD() などで複雑な分析ができる
 - Snowflake 経験があれば比較的簡単に習得可

### 10. サブクエリ・CTE
 - WITH 句（Common Table Expression）で複雑クエリを可読性高く書ける
 - サブクエリの使い分けができる

### 11. JSON・配列型
 - JSON カラムの操作（->, ->> など）
 - 配列型の操作（ARRAY_AGG, UNNEST など）
 - PostgreSQL 固有の型を活用できる

### 12. パフォーマンスチューニング
 - EXPLAIN ANALYZE で実行計画を読める
 - スロークエリログで遅いクエリを検出
 - クエリ改善で実際に速度向上させた経験がある


## 4. 具体的レベル
| レベル | 内容 |
|---|---|
| 初心者（「触ったことある」） | SELECT/INSERT は書けるが、JOIN や最適化はできない |
| 基本レベル（「使える」の最小値） | テーブル設計、JOIN、インデックス、簡単なクエリ最適化ができる |
| 実務レベル（「本番環境対応」） | 複雑クエリ、マイグレーション、パフォーマンスチューニング、バックアップができる |
| DBA レベル（「データベース設計できる」） | スキーマ設計から本番運用まで全て任せられる |


## 5.最小限チェックリスト：「PostgreSQL が使える」と言うために

以下が全てできれば、「PostgreSQL 使えます」と言えるレベルです：
 - CRUD 操作が正確に書ける
 - テーブル設計：主キー、外部キー、データ型を正確に選択できる
 - JOIN：INNER/LEFT/FULL OUTER JOIN を正確に使い分けられる
 - インデックス：どこに張るべきか判断でき、EXPLAIN ANALYZE で改善できる
 - トランザクション：ACID 特性を説明できる
 - マイグレーション：Alembic で本番スキーマ変更ができる
 - バックアップ：pg_dump でバックアップ・リストアできる
 - パフォーマンス診断：遅いクエリを特定し、改善できる
 - 環境構築：PostgreSQL をセットアップし、ユーザー・権限管理ができる