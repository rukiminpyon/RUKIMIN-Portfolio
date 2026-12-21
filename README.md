# RUKIMIN Portfolio

RUKIMIN's static portfolio for Minecraft Bedrock Edition Add-Ons.

## ローカル確認

リポジトリ直下でローカルサーバーを起動します。

```powershell
python -m http.server 8080
```

ブラウザで `http://localhost:8080/` を開いてください。

## プロジェクトの追加方法

`assets/js/projects.js` の `RUKIMIN_PROJECTS` 配列に1件追加します。

```javascript
{
  title: "Project Name",
  description: "English description.",
  detail: "Additional English information.",
  category: "Project Category",
  image: "assets/images/projects/project-name.png",
  alt: "Description of the screenshot",
  url: "https://example.com/"
}
```
