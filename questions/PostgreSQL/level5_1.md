# Level5 - 問題1：トリガーによる在庫数の整合性チェック

## 使用する要素
DDL（CREATE FUNCTION, CREATE TRIGGER）／DML（UPDATE）

## 問題

`stock`テーブル（問題2-3で作成）の`quantity`が0未満にならないようにする仕組みを、アプリケーション側のチェックに頼らずデータベース側で保証したい。

1. `quantity`が更新される前に、更新後の値が0未満になる場合は例外を発生させる関数を`CREATE FUNCTION`で作成せよ（`RAISE EXCEPTION`を使用）
2. 作成した関数を、`stock`テーブルの`UPDATE`の前に実行される`BEFORE UPDATE`トリガーとして設定せよ
3. 在庫を減らす正常な`UPDATE`（0以上を保つ）が成功することを確認せよ
4. 在庫数を上回る数量を減らす`UPDATE`を試み、トリガーによってエラーになり処理が中断されることを確認せよ

## 確認observation

- アプリケーション側のバグに関係なく、データベース側で不正な状態を防げる点がトリガーを使う利点の一つであることを理解すること

## 解答

```sql
CREATE FUNCTION check_stock_quantity()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.quantity < 0 THEN
        RAISE EXCEPTION '在庫数が0未満になるため更新できません: %', NEW.quantity;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_check_stock_quantity
BEFORE UPDATE ON stock
FOR EACH ROW
EXECUTE FUNCTION check_stock_quantity();

-- 正常な更新
UPDATE stock SET quantity = quantity - 5 WHERE product_id = 1;

-- 在庫を上回る減算(トリガーによりエラーになることを確認)
UPDATE stock SET quantity = quantity - 999999 WHERE product_id = 1;
```
