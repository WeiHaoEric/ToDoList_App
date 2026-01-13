# GitHub Pages 部署指南

## 🌐 將 ToDoList App 部署到 GitHub Pages

### 快速步驟

1. 前往：https://github.com/WeiHaoEric/ToDoList_App
2. 點擊 **Settings** 標籤
3. 在左側選單找到 **Pages**
4. 在 "Source" 下選擇：
   - Branch: **main**
   - Folder: **/ (root)**
5. 點擊 **Save**
6. 等待 1-2 分鐘
7. 訪問：https://weihaoeric.github.io/ToDoList_App/

---

## 📖 詳細步驟說明

### 步驟 1：進入倉庫設定

```
GitHub 倉庫首頁
↓
點擊 Settings（齒輪圖示）
↓
進入設定頁面
```

### 步驟 2：配置 Pages

在左側選單中找到：
```
Code and automation
  ├── Actions
  ├── Environments
  └── Pages  ← 點擊這裡
```

### 步驟 3：選擇部署來源

```
Build and deployment
  └── Source
      ├── [選擇] Deploy from a branch
      
  └── Branch
      ├── [選擇] main
      ├── [選擇] / (root)
      └── [點擊] Save
```

### 步驟 4：確認部署狀態

部署過程中會看到：
- 🔵 藍色框：正在部署
- 🟢 綠色框：部署成功

部署成功後顯示：
```
✅ Your site is live at https://weihaoeric.github.io/ToDoList_App/
```

---

## 🔄 更新網站內容

當您對程式碼進行修改後，只需推送到 GitHub：

```bash
# 1. 修改文件後，添加變更
git add .

# 2. 提交變更
git commit -m "更新網站內容"

# 3. 推送到 GitHub
git push

# 4. 等待 1-2 分鐘，GitHub Pages 會自動更新
```

---

## ⚙️ 進階設定

### 自訂網域（可選）

如果您有自己的網域，可以在 Pages 設定中：
1. 找到 "Custom domain" 欄位
2. 輸入您的網域（例如：todolist.example.com）
3. 點擊 Save
4. 在您的網域供應商設定 DNS CNAME 記錄

### 強制 HTTPS（建議）

在 Pages 設定中：
1. 勾選 "Enforce HTTPS"
2. 這會讓您的網站更安全

---

## 🎯 分享您的專案

部署完成後，您可以：

1. **在 README.md 中添加網站連結**
   ```markdown
   ## 🌐 線上預覽
   
   立即體驗：[ToDoList App](https://weihaoeric.github.io/ToDoList_App/)
   ```

2. **在 GitHub 倉庫首頁添加網站連結**
   - 點擊倉庫名稱下方的 ⚙️（設定）
   - 在 "Website" 欄位輸入：https://weihaoeric.github.io/ToDoList_App/
   - 點擊 Save changes

3. **分享給朋友**
   - 直接分享網址：https://weihaoeric.github.io/ToDoList_App/
   - 或分享 QR Code

---

## 🐛 常見問題

### Q1: 部署後看到 404 錯誤？
**A:** 等待幾分鐘，GitHub Pages 需要時間建置網站。

### Q2: 更新程式碼後網站沒有變化？
**A:** 
1. 確認已經 `git push` 到 GitHub
2. 清除瀏覽器快取（Ctrl+Shift+R 或 Cmd+Shift+R）
3. 等待 1-2 分鐘讓 GitHub Pages 重新部署

### Q3: 網站顯示不正常？
**A:** 檢查：
1. 確保所有檔案路徑都是相對路徑
2. 檔案名稱大小寫是否正確（GitHub Pages 區分大小寫）
3. 檢查瀏覽器的開發者工具（F12）查看錯誤訊息

### Q4: 如何查看部署狀態？
**A:** 
1. 前往倉庫首頁
2. 點擊 "Actions" 標籤
3. 查看最新的 "pages build and deployment" 工作流程

---

## ✅ 檢查清單

- [ ] 已進入 GitHub 倉庫的 Settings
- [ ] 已找到並點擊 Pages 選項
- [ ] 已選擇 main 分支和 / (root) 目錄
- [ ] 已點擊 Save 按鈕
- [ ] 已等待部署完成（看到綠色提示）
- [ ] 已成功訪問網站
- [ ] 已在 README 中添加網站連結

---

## 🎉 完成！

恭喜您的 ToDoList App 現在已經在網路上了！
任何人都可以通過網址訪問您的作品！

分享您的網站：https://weihaoeric.github.io/ToDoList_App/
