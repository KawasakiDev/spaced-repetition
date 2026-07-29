**問題1-1**  
`/work`配下に`project/{src,docs,tests}`という構成のディレクトリを一括作成し、`src`に`main.py`、`docs`に`README.md`、`tests`に`test_main.py`を作成せよ。  
次に`README.md`の内容を`# My Project`という1行に書き換え、最後に`project`ディレクトリ全体を`project_backup`という名前で`/work`直下にコピーせよ。

## 解答

```bash
mkdir -p /work/project/{src,docs,tests}
touch /work/project/src/main.py
touch /work/project/docs/README.md
touch /work/project/tests/test_main.py

echo "# My Project" > /work/project/docs/README.md

cp -r /work/project /work/project_backup
```