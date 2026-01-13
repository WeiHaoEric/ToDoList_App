# Git 推送指南

## 🚀 將專案推送到 GitHub 的完整步驟

### 步驟 1：在 GitHub 創建新倉庫
1. 前往 https://github.com
2. 點擊右上角 `+` → `New repository`
3. 輸入倉庫名稱（例如：todolist-app）
4. 選擇 Public 或 Private
5. **不要**勾選 "Initialize this repository with a README"
6. 點擊 `Create repository`

### 步驟 2：複製倉庫 URL
GitHub 會顯示您的倉庫 URL，例如：
- `https://github.com/YOUR_USERNAME/todolist-app.git`

### 步驟 3：添加遠端倉庫（在終端機執行）

```bash
# 切換到專案目錄
cd /Users/erichuang/Documents/code/cursor/app/toDoList

# 添加遠端倉庫（請替換成您的實際 URL）
git remote add origin https://github.com/YOUR_USERNAME/todolist-app.git

# 驗證遠端倉庫已添加
git remote -v
```

### 步驟 4：將分支重新命名為 main（可選，但建議）

```bash
# 將 master 分支重新命名為 main
git branch -M main
```

### 步驟 5：推送到遠端倉庫

```bash
# 推送代碼到遠端倉庫
git push -u origin main
```

### 步驟 6：驗證推送成功
回到 GitHub 網頁，重新整理頁面，您應該會看到所有文件都已上傳。

---

## 📋 後續操作

### 查看遠端倉庫資訊
```bash
git remote -v
```

### 推送新的更改
```bash
# 1. 查看狀態
git status

# 2. 添加變更的文件
git add .

# 3. 提交變更
git commit -m "描述您的變更"

# 4. 推送到遠端
git push
```

### 從遠端拉取最新代碼
```bash
git pull origin main
```

---

## ⚠️ 可能遇到的問題

### 問題 1：需要輸入 GitHub 帳號密碼
如果使用 HTTPS，可能需要輸入帳號密碼。建議使用 Personal Access Token (PAT)：
1. 前往 GitHub Settings → Developer settings → Personal access tokens
2. 生成新的 token
3. 使用 token 作為密碼

### 問題 2：推送被拒絕
如果看到 "Updates were rejected"，可能需要先拉取遠端的變更：
```bash
git pull origin main --rebase
git push origin main
```

### 問題 3：使用 SSH 而不是 HTTPS
如果您想使用 SSH（不需要每次輸入密碼）：
```bash
# 設置 SSH 密鑰後，使用 SSH URL
git remote set-url origin git@github.com:YOUR_USERNAME/todolist-app.git
```

---

## ✅ 完成！
您的專案現在已經在 GitHub 上了！🎉
