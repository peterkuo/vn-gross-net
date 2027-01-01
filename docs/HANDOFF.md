# vn-gross-net 專案交接

## 專案定位與地區標記
- **產品名稱**：VN Gross to Net Salary（越南薪資 Gross↔Net 試算 / Tính lương Gross ↔ Net）
- **Slug / Repo**：`vn-gross-net` / `peterkuo/vn-gross-net`（預計）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`VN`**（公開清單 `webApps` 標記 `data-region="VN"`）。
- **語系政策**：Beta 期產品內文 UI 支援 `vi` + `en`（其餘首選語系自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並標明適用越南（VN）。
- 目前本機 v003 · Beta，待獨立複驗。

## 檔案分工、資料保存與離線機制
- `calc.js`：純計算引擎（Gross→Net、Net→Gross 二分精確反推、BHXH 8% / BHYT 1.5% / BHTN 1% 含上限、按期扶養扣除、7 或 5 級 5%–35% 累進稅、雇主 21.5% 保險試算）。
- `locales.js`：`vi` / `en` 完整雙語文案與 `detectLanguage` 單一首選語系回退規則。
- `app.js`：狀態綁定 `localStorage`（`vn-gross-net.state.v1` 含 `schemaVersion: 2`，皆包 `try/catch` 降級）、Top-Layer `#toast` (`popover="manual"`) 含 Reset 4.2 秒 Undo、主頁高動機分享鈕 `#shareBtn`（R053）、全頁全域錯誤邊界。
- `offline.html`：由 `tools/prepare-preview.mjs` 自動建置之零 CDN 單檔離線版，僅保留 `#moreApps` 與 `#feedback` 兩組精確白名單外部連結，附完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs vn-gross-net --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs vn-gross-net
```

## GitHub 儲存庫與單線發布狀態（重要）
- **目前狀態**：**已完成本機驗收與乾淨本機 `git commit`（`main` 分支），尚未建立 GitHub 遠端倉或推送**。
- **預計目標**：Public Repo `peterkuo/vn-gross-net`，Pages 來源 `main` `/` 根目錄，預計正式網址 `https://peterkuo.github.io/vn-gross-net/`，公開清單標記 `data-region="VN"` 與 `Beta`。
- **下一步**：**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 GH 單線解耦規範，本開發對話不執行 `gh repo create` 或 `git push`）。
- **Local 測試清單**：已透過 `catalog.mjs --add vn-gross-net "VN Gross to Net Salary"` 登記。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（確認 `v001` 並產出 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 社保上限／4 區域 BHTN／11M+4.4M 扣除／7 級 PIT／Net→Gross 反推、`(A)` 類 `vi`+`en` 語系、18 語系 `directory-names.json`、雙導流白名單與 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs vn-gross-net --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs vn-gross-net`：PASS（5/5 gates，於 `concurrency-gate` 槽位保護下完成）
- 無頭 Edge 深度互動與 `file://offline.html` 檢核（`390×844`、`vi` 語系、`Net→Gross`、自訂投保基數、Reset+Undo Toast、`?` 彈窗 `#moreApps`／`#feedback`）：PASS（0 錯誤、0 溢位、所有手機按鈕 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 模型依據：Decree 73/2024/NĐ-CP（Lương cơ sở 2,340,000 ₫ → BHXH/BHYT 上限 46,800,000 ₫）、Decree 74/2024/NĐ-CP（區域最低薪資 I 4.96M / II 4.41M / III 3.86M / IV 3.45M → 20× BHTN 上限）、Resolution 954/2020/UBTVQH14（個人 11,000,000 ₫ + 每位受扶養人 4,400,000 ₫）與越南個人所得稅法 7 級累進稅率（5%–35%）。

## 已知限制與下一步
- 雇主端未自動計入選填 2% 工會費（Kinh phí công đoàn），已於「？」說明頁明確註記。
- 待轉正（移除 `Beta`）前可補齊 5 角色黑盒假人驗貨（Persona QA）、全 18 語系 UI 翻譯評估與實機 Safari / Chrome 安裝測試。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T02:54:01.109Z
- **GitHub 儲存庫**：https://github.com/peterkuo/vn-gross-net（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/vn-gross-net/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs vn-gross-net --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v003 · Beta

[核心任務與裝置矩陣](../tools/test-profile.json)（R219）。
- VN-GROSS-NET-P0-001。2026 年 30M 月薪、無扶養人，投保全薪，稅額 635,000，實領 26,215,000。2025 同條件仍為 25,222,500。分期、官方原文與限制見 KNOWLEDGE.md。
- 新試算採 2026 下半年，未分期的舊草稿保留 2025 舊口徑並提示確認。日期以越南時區判斷。數字欄採純數字，格式不支援、空白或超限時保留輸入、清空金額及禁止分享。
- 驗證 node --test tools/verify.mjs。回歸需含上下半年、2025、扶養、四區、正反推、舊草稿、單檔、離線、雙頁衝突及逗號粘貼。未發布。

## v005 · Beta（A 軌 `calculator-kit` 同位取代完成）

- **合併與基準**：已先合併 `origin/main`（`b709adc` v004、`f1ea088` `?` 彈窗 `#helpShareApp`、`history/v003.html`），保留本地 `8436cae`（`docs/LAW-SPEC.md` `R0-VERIFIED`）。
- **單一計算核心**：依 `docs/LAW-SPEC.md` 與 `docs/KNOWLEDGE.md` 建立純資料 `tools/calculator-kit/descriptor.json`（407 節點、深度 ≤ 30、3 個 `ruleSets`：`vn-2025` / `vn-2026h1` / `vn-2026h2`）與獨立 `tools/oracles/index.json`（12 筆獨立案例＋R230 probes），編譯產出 `calc-kit.js`、`calc-descriptor.js`、`tools/batch-profile.json`、`tools/batch-probes.mjs` 與鎖檔。`calc.js` 改為薄 UMD 包裝器，零重複公式並保留既有匯出介面。
- **Parity Matrix（零閹割）**：`VN-GN-01`~`09` 全部 `preserved` 或 `improved`（含 `2025`/`2026H1`/`2026H2` 分期、四區上限、自訂投保基數、5/7 級 PIT 明細、精確 `Net→Gross` 反推、雇主 21.5%、純數字驗證、`vn-gross-net.state.v1` 無損遷移與回退、`#helpShareApp`、雙導流與離線單檔）。
- **順手品質打磨**：`#helpShareApp` 移除違規 `window.prompt` 改用 `execCommand('copy')` + Toast；`<svg id="compSvg">` 補 `preserveAspectRatio="none"` 消除右側灰邊；手機 `≤600px` 快捷金額改 3×2 網格；`#undoBtn` 補 `44px` 熱區；`gross === 0` 實領率顯示 `—`。
- **驗收結果**：
  - `check-law-spec.mjs vn-gross-net --require-r0-verified`：PASS（`R0-VERIFIED`）
  - 三方對拍（舊引擎 × 新引擎 × 獨立 Oracle）：**10,000 / 10,000 matched**、12/12 Oracle、40,000/40,000 不變量、0 退步／未決差異
  - 狀態遷移與回退演練（`v1 → v005 → v004 → v005`）：PASS；突變測試：`5/5` 攔截
  - `node --test tools/verify.mjs`：24/24 PASS
  - `verify-calc-app.mjs vn-gross-net --require-law-spec --smoke`：PASS（`stability-lint --strict` 0 error / 0 warn、`stability-smoke` 8/8 gates、R230 5/5 checks、byte-parity 一致）
  - `cdp-capture.mjs` 5 視窗（1280×800、390×844、844×390、offline、print）：0 水平溢位
- **備註**：保留 `docs/REVIEW.md`（原本即為未追蹤評審報告，未擅自刪除）；`LAW_META.reviewDue` 維持 `'2026-12-31'`，待官方公布 2027 制度後另案覆核。
