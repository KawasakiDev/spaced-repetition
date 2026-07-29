**問題3-1**  
新規ユーザー`devuser`を作成し、そのユーザー専用のグループ`devteam`も作成してユーザーをグループに所属させよ。  
次に`/work/shared`ディレクトリを作成し、そのディレクトリの所有グループを`devteam`に変更、グループに書き込み権限を与えよ。

## 解答

```bash
groupadd devteam
useradd -m -G devteam devuser

mkdir -p /work/shared
chgrp devteam /work/shared
chmod g+w /work/shared
```