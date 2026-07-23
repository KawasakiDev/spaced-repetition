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

## 3. 演習カレンダー例（最初の3週間）

| Day | 新規問題 | 復習問題 |
|---|---|---|
| 1 | level1_1, level1_2, level1_3 | - |
| 2 | level1_4, level1_5 | level1_1〜1-3（前日分） |
| 3 | level2_1 | level1_4, 1-5（前日分） |
| 4 | level2_2 | level1_1〜1-5（3日後復習） |
| 5 | level2_3 | level2_1（前日分） |
| 6 | level2_4 | level2_2（前日分） |
| 7 | level3_1 | level1_1〜1-5（7日後復習）、level2_3〜2-4（前日分） |
| 8 | level3_2 | level3_1（前日分） |
| 9 | level3_3 | level2_1〜2-4（7日後復習） |
| 10 | level3_4 | level3_2（前日分） |
| 11 | - （復習のみ） | level3_3〜3-4 |
| 12 | level4_1 | level1_1〜1-5（14日後復習） |
| 13 | level4_2 | level4_1（前日分） |
| 14 | level4_3 | level3_1〜3-4（7日後復習） |
| 15 | - （復習のみ） | level4_2〜4-3 |
| 16 | level5_1 | level2_1〜2-4（14日後復習） |
| 17 | level5_2 | level5_1（前日分） |
| 18 | level5_3 | level3_1〜3-4（14日後復習） |
| 19以降 | - | level4・level5を14日後・30日後サイクルで復習しつつ、実務で使った操作を自分で追加課題化する |

---

準備ができたら`problems/level1_1.md`から始めてみてください。解答が必要になったら「level1_1の解答を教えてください」のように伝えてください。
