# AGENTS.md — 个人求职作品集网站 (`d:\Project\web`)

本仓库遵循 [MIGDAL-BABEL/babel-context](https://github.com/MIGDAL-BABEL/babel-context) 协作与交付规则：先定标与明确权威来源，再按契约实施，最后从真实用户入口完成消费签收。

## 上下文入口

- 领域词表、权威来源与契约登记见 [CONTEXT.md](CONTEXT.md)。
- 交付规格与边界见 [docs/spec.md](docs/spec.md)。

## 工程约束

1. **信息权威**：个人经历、成绩、技能以 `简历.pdf` 与 `Miao_Shichao_English_Resume.pdf` 为准；竞赛奖项以 `获奖证书/` 原件为准；项目细节以对应仓库源码与文档为准；目标岗位数据以 `vw-jd-query` 缓存为准，不得虚构指标或夸大工程边界。
2. **隐私边界**：公开发布到 GitHub Pages 前，必须对证书中的敏感证件号码进行脱敏处理，不得暴露本地密钥或未脱敏个人信息。
3. **展示契约**：
   - 有前端/桌面界面的项目（冲压工艺仿真后处理与参数优选工具、Shoebill Vision YOLOv5 识别平台）展示真实运行界面截图。
   - 无前端界面的项目（MISA、`experiment-report-gen`）使用 `archify` 技能生成并校验通过的架构/流程图（内嵌导出 SVG，并提供交互式 HTML 视图入口）。
4. **前端规范**：遵循 `wpy030414/ui` 的排版、色彩、间距与反 AI Slop 原则，融合 `SimonAKing/HomePage` 的首屏交互氛围与 GitHub Pages 静态托管结构。
5. **验收标准**：交付前必须通过本地静态服务在真实浏览器中验证首屏、项目截图、流程图、证书弹窗、暗黑模式、中英切换及移动端响应式布局，无控制台错误与断图。
