# TERMINAL_01 個人作品集

復古終端機風格的個人作品集，用電影感轉場介紹作品和成長歷程。

## 功能

- 便當點餐、MBTI、CNN 三個作品的問題、做法和成果
- 四階段成長歷程：曾經、轉折、現在、未來
- 3D 效果與中英文切換

## 開始使用

需要 Node.js 20 以上。

```bash
git clone https://github.com/cometjolin-cmyk/Personal-website-.git ./Personal-website
cd ./Personal-website
npm install
npm run dev
```

打開 http://localhost:3000 。

建置正式版本：`npm run build`，結果在 `dist/`。

## 怎麼用

從導覽列切換作品和自我介紹。點作品可以看完整說明。

## 使用技術

React、TypeScript、Vite、Tailwind CSS、React Three Fiber

## 檔案說明

`src/components/Portfolio.tsx`（作品）、`About.tsx` 和 `AboutMe.tsx`（介紹）、`src/context/LanguageContext.tsx`（語言）

## 已知限制

- 較新的作品集請看 [JolinWeb](https://github.com/cometjolin-cmyk/JolinWeb)。
- 部分成果描述（例如完測率提升）沒有附上數據，正式投履歷前建議補上依據或改寫。
