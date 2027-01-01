# vn-gross-net 專案知識庫

> 最後壓縮日期：2026-12-27
> 本檔為 `vn-gross-net` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 為越南在職者、外派人員與 HR 提供零上傳、離線可用的 Vietnam Gross ↔ Net 薪資試算工具，一次算清 BHXH/BHYT/BHTN 區域封頂上限、家庭扶養扣除與 7 級累進個人所得稅。

### 🏛️ 不可動憲法原則
- **(A) 類硬地區限定 (`VN`)**：嚴格遵守 2025–2026 越南法定常數，清楚標示僅供本機試算參考、非正式法律／稅務意見。
- **零上傳隱私與雙導流按鈕**：所有薪資輸入僅留本機 `localStorage`；「？」彈窗底部保留 `#moreApps` 與 `#feedback`，分享按鈕 `#shareBtn` 依 R053 置於主頁結果高動機區。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-27`｜`Net → Gross` 反推演算法｜因各級保險與稅額會四捨五入至整數 VND，單純解析反推在進位邊界偶有 1 ₫ 誤差；改採整數二分搜尋搭配 ±2 ₫ 鄰近校準，確保 `netToGross(grossToNet(g).net).net` 精確一致且耗時 < 0.05ms｜未來若開放稅制年度切換只需調整常數表。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-27`｜保險基數支援「全額正式薪資」與「自訂投保薪資」雙模式｜越南實務常見企業以合約底薪（非全額薪資）申報社保，預設隱藏自訂輸入框維持 80/20 主頁克制，點選「自訂」才展開。
- `2026-12-27`｜7 級累進 PIT 明細收折於 `<details>`｜首屏保留結果與主要控件，讓想逐級核對 5%–35% 稅額的使用者一鍵展開而不佔滿首屏高度。

## 📥 第四層：近期討論收件區（待壓縮）

- `2026-12-27`｜Phase 2 `v001 · Beta` 首版開發完成並依 GH 單線解耦規範本機提交待發布。
- `2027-01-01`｜**A 軌 `calculator-kit` 同位取代完成（`v005 · Beta`）**：以純資料 `tools/calculator-kit/descriptor.json`（407 節點、深度 ≤ 30、零浮點 BigInt）與獨立 `tools/oracles/index.json`（12 筆）編譯產出 `calc-kit.js` / `calc-descriptor.js`；`calc.js` 改為零重複公式的薄 UMD 包裝器並完整保留既有匯出介面。實測 10,000 組三方對拍（舊引擎 × 新引擎 × 獨立 Oracle）`100%` 零差異、`40,000` 不變量全過、5/5 突變攔截、雙向遷移回退（`v1 → v005 → v004 → v005`）零遺失。
  - **純 DAG `Net → Gross` 技巧**：越南 3 段社保上限（`cap1`, `cap2`）＋ 5/7 級累進稅為分段線性且三項保費跳升餘數（`mod 200`：`{19,44,69,94,119,144,169,194}` / `{34,100,167}` / `{50,150}`）彼此互斥，故 `net(gross)` 嚴格單調不遞減且步長 ∈ `{0, 1}`；先以連續分段線性反推 `g0`（60,000 組實測誤差 ∈ `[-2, +1]`），再平行評估 `[-4..+3]` 8 候選並以共享二元樹取最小命中 `gross`，精確至 1 ₫ 且不超 `maxDagDepth = 32`。
  - **順手修補**：合併遠端 `origin/main`（`v004` `#helpShareApp`、`history/v003.html`）並將 `#helpShareApp` 內違規 R099/R143 的 `window.prompt` 改為 `execCommand('copy')` + Toast；修正 `<svg id="compSvg">` 缺少 `preserveAspectRatio="none"` 導致右側留灰邊問題；手機 `≤600px` 6 顆月薪快捷鍵改為 3×2 網格；`#undoBtn` 補齊 `44px` 最小熱區；`gross === 0` 時實領率膠囊顯示 `—`。
  - **未延期覆核日**：保留 `LAW_META.reviewDue = '2026-12-31'`，故 `2027-01-01` 起頁面誠實顯示 2026 費率到期提醒 `#expiry`（待官方確認 2027 稅制後另案更新）。

## 領域與參考關係

```knowledge-links
{"app":"vn-gross-net","domain":"財務／稅務／法規試算","secondary":["薪資"],"families":["docs/KNOWLEDGE-CALC-FINANCE.md"],"links":[]}
```

## v003 越南薪資期覆核（2026-12-28）

上方保留原話與歷史。七級表僅適用 2025。限越南一般受僱居民、按月、標準投保，未含特殊減免、外派例外與年度匯算。自訂基數最高取月薪，未判斷法定最低基數。員工和雇主每項保費、每級稅額各自四捨五入到整越盾，屬本機估算假設。分享只含選定期別和估算摘要。
- [2025 舊表](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/8/46034/58648-1-20251283-1284103-vbhn-vpqh.pdf) 的 11M／4.4M 與七級表保留。2026 薪資從一月即適用[整編稅法第 9、10 條及生效條款](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/112-vbhn-vpqh.pdf)和[第 110 號決議](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/11/nq110cuaubtvqh.pdf)。個人 15.5M、每名扶養 6.2M，級距端點 10、30、60、100M，依序 5、10、20、30、35%。
- [一般受僱費率](https://baohiemxahoi.gov.vn/tintuc/Pages/chinh-sach-ho-tro-nguoi-lao-dong-tu-quy-bhtn.aspx?CateID=0&ItemID=24900&OtItem=date) 社保、健保、失業險員工 8、1.5、1%，雇主 17.5、3、1%。[2026 七月基薪調整](https://xaydungchinhsach.chinhphu.vn/tu-1-7-nhieu-khoan-tro-cap-bhxh-thay-doi-the-nao-khi-luong-co-so-tang-119260523163024829.htm)使前兩項基數上限由 46.8M 變 50.6M。
- [失業險上限](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/217-vbhn-vpqh.signed.pdf)採區域最低薪資 20 倍，2025 依 NĐ 74/2024 為 4.96、4.41、3.86、3.45M，[2026 一月起](https://xaydungchinhsach.chinhphu.vn/nghi-dinh-so-293-2025-nd-cp-quy-dinh-muc-luong-toi-thieu-doi-voi-nguoi-lao-dong-lam-viec-theo-hop-dong-lao-dong-119251110172808433.htm)改為 5.31、4.73、4.14、3.70M。
- 依家族 KNOWLEDGE-CALC-FINANCE 檢核金額與反推。整數欄用 text 和 numeric 鍵盤，先判完整字串，非法草稿保留。不可沿用到允許小數或千分位的欄位。回歸 1,5 整串貼上、失焦、停出結果與分享，再改 0 恢復。測試見 tools/verify.mjs。
