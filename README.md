# 苗世超 · 个人求职作品集网站

可直接部署到 GitHub Pages 的纯静态求职作品集网站，遵循 [MIGDAL-BABEL/babel-context](https://github.com/MIGDAL-BABEL/babel-context) 协作与验收规范。

## 核心内容

- **目标岗位匹配**：基于 [TurnX-alt/vw-jd-query](https://github.com/TurnX-alt/vw-jd-query) 缓存池（VCTC / CARIAD 合肥 63 条实习岗），展示本科可投研发/测试岗位的真实匹配得分与项目对标。
- **项目作品（4 项）**：
  - 有桌面界面：`stamping-process-optimizer`（Tkinter）与 `Shoebill Vision / YOLOv5`（PyQt5）展示真实运行界面截图。
  - 无前端界面：`misa-multimodal-sentiment`、`experiment-report-gen` 采用 `archify` 技能生成并校验通过的浅/深双主题流程图（SVG 预览 + 交互式 HTML 视图）。
- **竞赛荣誉与证书**：4 项省级获奖证书原件（数学建模证书已旋正，蓝桥杯证书身份证号已脱敏）。
- **双语与主题**：支持中英双语切换、浅色/深色模式切换与中英文 PDF 简历直接下载。

## 部署到 GitHub Pages

1. 在 GitHub 新建公开仓库（例如 `wzsccy.github.io` 或 `portfolio`）。
2. 在本目录执行：

```powershell
git init
git add index.html styles.css app.js data assets .nojekyll AGENTS.md CONTEXT.md docs README.md
git commit -m "feat: initial personal portfolio site"
git branch -M main
git remote add origin https://github.com/wzsccy/wzsccy.github.io.git
git push -u origin main
```

3. 在仓库的 **Settings → Pages** 中将 Source 设为 **Deploy from a branch**，选择 `main` 分支根目录 `/` 保存即可上线。
