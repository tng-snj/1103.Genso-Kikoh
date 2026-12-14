# 1103 デッキ紹介サイト

GitHub Pages(Jekyll)用のファイル一式です。

## 公開手順

1. GitHubでリポジトリを作り、このフォルダの中身をすべてpushする
2. リポジトリの Settings → Pages で「Deploy from a branch」、ブランチ `main` / フォルダ `/ (root)` を選ぶ
3. リポジトリ名が `<ユーザー名>.github.io` でない場合は、`_config.yml` の `baseurl` を `"/リポジトリ名"` にする

## 書き換える場所

| やりたいこと | ファイル |
|---|---|
| 本文(コンセプト・対面・改善点) | `decks/tg-hage.md` の `<!-- -->` の部分 |
| カード名・枚数・一言コメント | `_data/decks/tg-hage.yml` |
| デッキを追加 | `decks/` にページ、`_data/decks/` にYAML、`assets/cards/<デッキ名>/` に画像を置き、`index.md` にリンクを足す |
| 見た目 | `assets/css/style.css` |

## 画像について

- `assets/img/` … ニューロンのデッキレシピ画面のスクリーンショット
- `assets/cards/tg-hage/` … 上のスクショから1種類1枚ずつ切り出したカード画像
