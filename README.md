# StudyHub（React + TypeScript）

## 起動方法
```bash
npm install
npm run dev      # 開発サーバー
npm run build    # 型チェック + 本番ビルド
```

## 構成
- `src/App.tsx` … 画面の切り替え（ログイン → ようこそ → アプリ）、サイドバー、トップバー
- `src/components/Welcome.tsx` … ようこそアニメーション（ようこそ → 名前 → 画面をタップ → 今日は何をしますか？ → はじめる）
- `src/components/Worksheet.tsx` … ワークシート（閉じるボタンはアニメーションで閉じる）
- `src/components/PenPalette.tsx` … ペンのメニュー（ドラッグで移動、拡大縮小、折りたたみ）
- `src/views/` … 今日 / クラス詳細（ストリーム・提出物・教材）/ 教材
- `src/data.ts` … 元のStudyHubのデータ（クラス・投稿・提出物・タスク・教材）
- `src/styles.css` … 元のStudyHubと同じ配色・フォント

## 未移植（元の studyhub-material-v6.html から、次の段階で移植）
時間割、質問（チャット）、ノート、設定、その他、ファイルビューア、登録ダイアログ（時計ダイヤル）、提出モーダル
