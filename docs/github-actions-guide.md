# GitHub Actions 自動化部署指南

## 🚀 自動化工作流程說明

這個專案已經設置了兩個 GitHub Actions 工作流程，讓您的開發和部署過程完全自動化！

## 📋 工作流程清單

### 1. 🚀 Deploy to GitHub Pages (`deploy.yml`)

**觸發時機：**
- ✅ 當您推送代碼到 `main` 分支時
- ✅ 可以手動觸發

**執行內容：**
1. 🔍 程式碼品質檢查
   - ESLint 檢查
   - Prettier 格式檢查
2. 🚀 自動部署到 GitHub Pages
3. ✅ 部署完成通知

### 2. 🔍 CI - Code Quality Check (`ci.yml`)

**觸發時機：**
- ✅ 推送到任何分支
- ✅ 創建 Pull Request 時

**執行內容：**
- 🔍 ESLint 程式碼檢查
- ✨ Prettier 格式檢查
- ✅ 確保程式碼品質

---

## 🎯 使用流程

### 方式一：標準工作流程（推薦）

```bash
# 1. 修改您的程式碼（例如修改 index.html、style.css 或 script.js）

# 2. 查看變更
git status

# 3. 添加變更
git add .

# 4. 提交變更
git commit -m "feat: 添加新功能"

# 5. 推送到 GitHub
git push

# 6. GitHub Actions 會自動執行：
#    - 程式碼檢查
#    - 自動部署到 GitHub Pages
#    - 1-2 分鐘後網站就更新了！
```

### 方式二：快速更新

如果您確定程式碼沒問題，可以快速推送：

```bash
git add . && git commit -m "update" && git push
```

---

## 📊 查看部署狀態

### 在 GitHub 網站上查看

1. 前往您的倉庫：https://github.com/WeiHaoEric/ToDoList_App

2. 點擊上方的 **Actions** 標籤

3. 您會看到所有工作流程的執行記錄：
   ```
   🟢 綠色勾勾 = 成功
   🔴 紅色叉叉 = 失敗
   🟡 黃色圓圈 = 執行中
   ```

4. 點擊任何一個工作流程可以查看詳細日誌

### 在倉庫首頁查看狀態徽章

您可以在 README 中看到部署狀態（稍後我們會添加）

---

## 🔧 進階設置

### 手動觸發部署

如果需要手動觸發部署：

1. 前往倉庫的 **Actions** 頁面
2. 選擇 **Deploy to GitHub Pages** 工作流程
3. 點擊右側的 **Run workflow** 按鈕
4. 選擇 `main` 分支
5. 點擊綠色的 **Run workflow** 按鈕

### 修改 GitHub Pages 設置

**重要：** 由於我們現在使用 GitHub Actions 部署，需要更新 Pages 設置：

1. 前往：Settings → Pages
2. 在 **Source** 下拉選單選擇：**GitHub Actions**
3. 儲存

---

## 📝 提交訊息規範（建議）

使用語義化的提交訊息，讓您的歷史記錄更清晰：

```bash
# 新功能
git commit -m "feat: 添加編輯待辦事項功能"

# 修復 bug
git commit -m "fix: 修復刪除按鈕點擊無效的問題"

# 更新文檔
git commit -m "docs: 更新 README 使用說明"

# 樣式調整
git commit -m "style: 調整按鈕顏色和間距"

# 重構代碼
git commit -m "refactor: 重構 todo 列表渲染邏輯"

# 性能優化
git commit -m "perf: 優化 LocalStorage 讀寫性能"
```

---

## 🎯 完整的開發流程

### 日常開發流程

```bash
# 1. 拉取最新代碼（如果有多人協作）
git pull

# 2. 創建新分支（可選，用於開發新功能）
git checkout -b feature/new-feature

# 3. 開發新功能...
# 編輯文件...

# 4. 測試功能
# 在本地瀏覽器中測試

# 5. 提交到功能分支
git add .
git commit -m "feat: 新功能描述"
git push origin feature/new-feature

# 6. 在 GitHub 上創建 Pull Request

# 7. CI 會自動檢查程式碼品質

# 8. 審核通過後，合併到 main 分支

# 9. 自動部署到 GitHub Pages！
```

### 快速修復流程

```bash
# 1. 直接在 main 分支修改
git checkout main

# 2. 修改文件
# 編輯...

# 3. 快速提交和推送
git add .
git commit -m "fix: 快速修復問題"
git push

# 4. 自動部署（1-2 分鐘）
```

---

## 🐛 常見問題

### Q1: 推送後網站沒有更新？

**解決方法：**
1. 前往 **Actions** 頁面查看工作流程狀態
2. 如果顯示成功，等待 1-2 分鐘
3. 清除瀏覽器快取（Ctrl+Shift+R 或 Cmd+Shift+R）
4. 檢查 Settings → Pages 的 Source 是否設置為 **GitHub Actions**

### Q2: Actions 執行失敗？

**解決方法：**
1. 點擊失敗的工作流程查看錯誤日誌
2. 常見問題：
   - ESLint 錯誤：修復程式碼問題後重新推送
   - Prettier 格式問題：執行 `npm run format` 後重新推送
   - 權限問題：檢查倉庫的 Actions 權限設置

### Q3: 如何停用某個工作流程？

**解決方法：**
1. 前往 **Actions** 頁面
2. 選擇要停用的工作流程
3. 點擊右上角的 `...` → **Disable workflow**

### Q4: 本地測試 Actions 設定？

**解決方法：**
使用 [act](https://github.com/nektos/act) 工具在本地運行 GitHub Actions：

```bash
# 安裝 act
brew install act  # macOS

# 運行工作流程
act push
```

---

## 📈 監控與通知

### 添加狀態徽章

在 README.md 中添加部署狀態徽章：

```markdown
![Deploy Status](https://github.com/WeiHaoEric/ToDoList_App/actions/workflows/deploy.yml/badge.svg)
```

### 設置通知

1. 前往個人 Settings → Notifications
2. 在 **Actions** 區段設置通知偏好
3. 可以選擇：
   - 僅失敗時通知
   - 所有執行都通知
   - 關閉通知

---

## ✅ 檢查清單

在推送代碼前，確保：

- [ ] 本地測試功能正常
- [ ] 執行 `npm run lint` 無錯誤
- [ ] 執行 `npm run format` 格式化代碼
- [ ] 提交訊息清晰明確
- [ ] 沒有包含敏感資訊（密碼、API 金鑰等）

---

## 🎉 總結

設置 GitHub Actions 後，您的工作流程變成：

```
修改代碼 → 提交 → 推送 → 自動檢查 → 自動部署 → 網站更新 ✨
```

一切都是自動的！您只需要專注於寫代碼，剩下的交給 GitHub Actions！

---

## 📚 延伸閱讀

- [GitHub Actions 官方文檔](https://docs.github.com/en/actions)
- [GitHub Pages 部署文檔](https://docs.github.com/en/pages)
- [工作流程語法參考](https://docs.github.com/en/actions/reference/workflow-syntax-for-github-actions)
