# Pixel Art Quiz Game (React + Vite + Google Apps Script)

這是一個復古像素風的網頁問答遊戲，使用 React 開發，並串接 Google Sheets 作為後端資料庫。

## 🎮 功能特色
- **像素藝術風格**：致敬 2000 年代街機遊戲介面。
- **Google Sheets 整合**：題目管理與成績紀錄完全透過 Google Sheets。
- **隨機題庫**：每次遊玩隨機抽取題目。
- **成績結算**：自動計算分數並記錄玩家遊玩歷程。

## 🚀 安裝與執行

### 1. 專案安裝
請確保您已安裝 [Node.js](https://nodejs.org/)。

```bash
# 複製專案
git clone <repository-url>
cd pixel-game

# 安裝套件
npm install

# 啟動開發伺服器
npm run dev
```

### 2. 環境變數設定
複製 `.env.example` 並重新命名為 `.env`：

```bash
cp .env.example .env
```

編輯 `.env` 檔案，填入以下資訊：

```env
VITE_GOOGLE_APP_SCRIPT_URL=你的_WEB_APP_URL
VITE_PASS_THRESHOLD=3
VITE_QUESTION_COUNT=5
```

---

## ☁️ Google 雲端設定 (Backend)

### 步驟 1：建立 Google Sheets
建立一個新的 Google Sheet，並重新命名兩個工作表（Tabs）：

**工作表 1：`題目`**
| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| **題號** | **題目** | **A** | **B** | **C** | **D** | **解答** |
| 1 | 什麼是 AI? | 選項A | 選項B | 選項C | 選項D | 選項A |

**工作表 2：`回答`**
| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| **ID** | **闖關次數** | **總分** | **最高分** | **第一次通關分數** | **花了幾次通關** | **最近遊玩時間** |

### 步驟 2：設定 Google Apps Script
1. 在 Google Sheet 中，點選 `擴充功能` > `Apps Script`。
2. 將專案中的 `google-apps-script/Code.gs` 內容完整複製貼上到編輯器中。
3. 點選存檔。
4. **初次設定**：執行 `setup` 函式以設定腳本屬性（如通過門檻），執行時會要求權限，請點選「審查權限」並允許。

### 步驟 3：部署為 Web App
1. 點選右上角 `部署` > `新增部署作業`。
2. 類型選擇 `網頁應用程式` (Web App)。
3. **執行身分**：選擇 `我` (Me)。
4. **誰可以存取**：選擇 `任何人` (Anyone) **(重要！否則前端無法呼叫)**。
5. 點選 `部署`，複製產生的 `Web App URL`。
6. 將此 URL 貼回 `.env` 的 `VITE_GOOGLE_APP_SCRIPT_URL` 欄位。

---

## 🧪 測試用題庫 (生成式 AI 基礎知識)

請將以下測試題目複製到您的 `題目` 工作表中（請從第 2 列開始貼上）：

| 題號 | 題目 | A | B | C | D | 解答 |
|---|---|---|---|---|---|---|
| 1 | 什麼是生成式 AI (Generative AI) 的主要特徵？ | 只能分析數據 | 可以創造新的內容 | 只能執行預設指令 | 完全取代人類 | 可以創造新的內容 |
| 2 | 以下哪個不是常見的生成式 AI 模型？ | GPT-4 | Midjourney | Excel | Claude | Excel |
| 3 | ChatGPT 是由哪家公司開發的？ | Google | Meta | OpenAI | Microsoft | OpenAI |
| 4 | "Prompt Engineering" 指的是什麼？ | 修理電腦硬體 | 設計 AI 模型的指令提示詞 | 編寫 Python 程式碼 | 訓練神經網絡 | 設計 AI 模型的指令提示詞 |
| 5 | 大型語言模型 (LLM) 通常是如何訓練的？ | 閱讀大量文本數據 | 手動輸入規則 | 隨機生成 | 只看圖片 | 閱讀大量文本數據 |
| 6 | 在使用生成式 AI 時，什麼是「幻覺」(Hallucination)？ | AI 變得很聰明 | AI 產生自信但錯誤的資訊 | AI 拒絕回答 | AI 畫出美麗的圖片 | AI 產生自信但錯誤的資訊 |
| 7 | Midjourney 主要用於生成什麼類型的內容？ | 文字 | 試算表 | 圖片 | 音樂 | 圖片 |
| 8 | 下列何者是使用生成式 AI 應注意的倫理問題？ | 版權與原創性 | 電腦過熱 | 網路速度 | 螢幕亮度 | 版權與原創性 |
| 9 | 什麼是 Transformer 架構在 AI 中的應用？ | 變形金剛電影 | 自然語言處理的基礎架構 | 轉換電壓 | 傳輸檔案 | 自然語言處理的基礎架構 |
| 10 | 想要讓 AI 扮演特定角色，應該在 Prompt 中怎麼做？ | 罵它 | 給予角色設定 (Persona) | 隨便打字 | 關掉電源 | 給予角色設定 (Persona) |

---

## 🛠️ 開發與修改
- **樣式修改**：主要樣式位於 `src/index.css` 與各組件內。
- **API 邏輯**：位於 `google-apps-script/Code.gs`。修改後記得要 `新增部署作業` 並更新版本，否則變更不會生效。

---

## 🌍 自動部署 (Github Pages)

本專案已設定 Github Actions，當程式碼推送到 `main` 分支時，會自動部署到 Github Pages。

### 設定步驟

1. **Repository Settings**:
   - 進入 Github Repository 的 `Settings` > `Actions` > `General`
   - 在 `Workflow permissions` 區域，選取 **Read and write permissions** 並存檔。

2. **設定環境變數 (Secrets & Variables)**:
   - 進入 `Settings` > `Secrets and variables` > `Actions`
   - **Secrets** (敏感資訊):
     - 点击 `New repository secret`
     - Name: `VITE_GOOGLE_APP_SCRIPT_URL`
     - Value: 填入你的 Google Apps Script Web App URL
   - **Variables** (一般變數 - 可選):
     - 点击 `New repository variable` (若需要調整預設值)
     - `VITE_QUESTION_COUNT`: 預設為 5
     - `VITE_PASS_THRESHOLD`: 預設為 3

3. **啟用 Pages**:
   - 進入 `Settings` > `Pages`
   - 在 `Build and deployment` 下的 `Source` 選擇 **GitHub Actions** (注意：**不是** Deploy from a branch)

4. **推送到 Main**:
   - 將程式碼 push 到 `main` 分支，Github Actions 就會開始運作。
   - 完成後，可在 Action 頁面或 Pages 設定頁面看到部署後的網址。

