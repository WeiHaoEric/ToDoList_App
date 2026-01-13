# TODO LIST APP

![Deploy Status](https://github.com/WeiHaoEric/ToDoList_App/actions/workflows/deploy.yml/badge.svg)
![CI Status](https://github.com/WeiHaoEric/ToDoList_App/actions/workflows/ci.yml/badge.svg)

一個簡潔美觀的待辦事項應用程式，使用純 HTML、CSS 和 JavaScript 開發。

## 🌐 線上預覽

✨ **立即體驗：[https://weihaoeric.github.io/ToDoList_App/](https://weihaoeric.github.io/ToDoList_App/)**

> 無需安裝，直接在瀏覽器中使用！

## 功能特色

- ✨ 新增待辦事項
- 🗑️ 刪除待辦事項
- 💾 自動儲存到瀏覽器 LocalStorage
- 📱 響應式設計，支援手機與桌面裝置
- 🎨 美觀的 UI 設計

## 技術棧

- **HTML5** - 結構
- **CSS3** - 樣式與動畫
- **JavaScript (ES6+)** - 邏輯處理
- **LocalStorage** - 數據持久化

## 專案結構

```
toDoList/
├── index.html          # 主要 HTML 文件
├── style.css           # 樣式文件
├── script.js           # JavaScript 邏輯
├── package.json        # NPM 配置
├── .eslintrc.json      # ESLint 配置
├── .prettierrc.json    # Prettier 配置
├── .gitignore          # Git 忽略文件
└── README.md           # 專案說明
```

## 快速開始

### 1. 直接開啟

直接在瀏覽器中開啟 `index.html` 即可使用。

### 2. 使用本地伺服器（推薦）

如果您已安裝 Node.js，可以使用以下方式：

```bash
# 使用 Python 的簡易伺服器
python3 -m http.server 8000

# 或使用 Node.js 的 http-server
npx http-server -p 8000
```

然後在瀏覽器中訪問 `http://localhost:8000`

## 開發工具

### 安裝依賴

```bash
npm install
```

### 程式碼檢查（Lint）

```bash
# 檢查程式碼
npm run lint

# 自動修復問題
npm run lint:fix
```

### 程式碼格式化（Prettier）

```bash
# 格式化所有文件
npm run format

# 檢查格式化狀態
npm run format:check
```

## Git 版本控制

### 初始化 Git 倉庫

```bash
git init
git add .
git commit -m "Initial commit: Create ToDoList App"
```

### 常用 Git 指令

```bash
# 查看狀態
git status

# 新增變更
git add .

# 提交變更
git commit -m "Your commit message"

# 查看歷史紀錄
git log --oneline
```

## 使用說明

1. 在輸入框中輸入待辦事項
2. 點擊 "Add" 按鈕或按下 Enter 鍵新增
3. 點擊 "Delete" 按鈕刪除對應的事項
4. 所有事項會自動儲存到瀏覽器中

## 瀏覽器支援

- Chrome / Edge (最新版本)
- Firefox (最新版本)
- Safari (最新版本)

## 授權

MIT License

---

Made with ❤️ using vanilla JavaScript
