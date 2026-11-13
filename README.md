# モササウルス解説ショー 多言語字幕システム

- `index.html`：観客用（スマートフォン・QRコードアクセス）
- `operator.html`：手動送出用（次へ、戻る、ジャンプ、待機画面）
- `slides.json`：日本語と繁體中文の字幕53枚
- `style.css`：画面デザイン
- `firebase.js`：リアルタイム配信とログイン処理
- `config.js`：Firebase接続設定
- `database.rules.json`：Realtime Databaseセキュリティルールのひな形

## 重要：デモモードと本番配信

Firebase接続設定が空の場合、**デモモード**で動作します。同じPC上の同一ブラウザの複数タブを使えば送出テストできますが、別のスマートフォンには同期しません。観客のスマートフォンにリアルタイム配信するには以下のFirebase設定が必要です。

## GitHub Pagesへの設置

1. GitHubで新しいリポジトリを作成（例：`mosasaurus`）。既存の字幕システムとは分けることを推奨。
2. このフォルダのうち `build.py` 以外のファイルを、リポジトリのルートにアップロード（`Upload files`）。
3. Settings > Pages > Build and deployment で Deploy from a branch、`main` と `/(root)` を指定して保存。
4. 公開URLは通常 `https://<GitHubユーザーまたはOrganization>.github.io/mosasaurus/`、操作画面はそのURL末尾に `operator.html` を追加。
5. 観客用URLをQRコードにする。独自ドメインを使う場合は別途PagesとDNSを設定。

※DMMの名称・商標を含むOrganization名や公開URLを使う場合は、管理権限・使用許可を確認してください。

## Firebase初期設定（別端末へのリアルタイム同期に必須）

1. https://console.firebase.google.com/ でプロジェクトを作成または既存プロジェクトを選択。
2. Realtime Databaseを作成。地域を選び、**ロックモード**で開始。FirebaseコンソールからDatabase URLを控える。
3. Authentication > Sign-in method で **メール/パスワード** を有効化。
4. Authentication > Users でオペレーターのメールアドレスとパスワードのアカウントを作成し、その **UID** を控える。
5. Project settings > Your apps からWebアプリを登録し、`apiKey`, `authDomain`, `projectId`, `appId` を取得。`databaseURL`とともに `config.js` に入力。
6. Realtime Database > Rules に `database.rules.json` の内容を貼り付け、`REPLACE_WITH_OPERATOR_UID` を上記UIDへ置換し、Publishする。**UIDを置換する前には公開しない**。
7. GitHub Pagesから `operator.html` を開いてログインし、「次へ」を押す。別のスマホで `index.html` を開き、字幕が同時に切り替わることを確認。

### セキュリティ
- 観客に必要な `current` のみ誰でも読み取り可。書き込みは指定UIDのログインユーザーのみ。
- オペレーターページのURL自体は公開されますが、ログインとDBルールで送出を保護します。
- パスワードやFirebase管理者秘密鍵をGitHubへ置かないこと。WebアプリのFirebase設定値は公開前提ですが、必ずDBルールで保護してください。
- 送出操作が失敗する場合はDatabase URLとルールを確認してください。
- Firebaseは外部サービスであり、利用条件・無料枠・可用性についてはFirebaseの最新案内を確認してください。

## 字幕の編集

`slides.json`の各オブジェクトで `ja`（日本語）と `zh`（繁體中文）を修正できます。各1行が1スライド。**枚数を変更する場合**は `database.rules.json` の `<= 52` を新しい最終スライド番号（枚数-1）へ変更してください。

## 操作方法

- `operator.html` にログイン後、**次へ**を押すと観客端末の字幕が進みます。
- **戻る**で1つ前、**最初に戻す**で観客端末が待機画面に戻ります。
- ドロップダウンで指定スライドにジャンプできます。
- キーボードの `→` または Spaceで次へ、`←` で戻る（操作ボタン等にフォーカスがないとき）。
- 観客端末は日本語・繁體中文を切替可能。どちらも同じ進行位置で表示。

## 台本取り込みについて

提供された日中ペアを53枚に対応させました。「【骨格標本へ視線を誘導】」は観客向け字幕ではないためスライドに含めていません。科学的妥当性の監修、表現の調整は本パッケージに含みません。

## 動作確認の注意点

`file://` で直接開くと JSON 読み込みが制限されることがあります。GitHub Pagesで開くか、ローカルで `python3 -m http.server 8000` を実行して `http://localhost:8000/` を開いてください。
