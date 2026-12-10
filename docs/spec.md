# 个人求职作品集交付规格

## Outcome {#outcome}

构建可直接部署至 GitHub Pages 的静态个人求职网站，使招聘方在 3 秒内看清候选人定位（苗世超 · 智能网联/汽车软件研发/AI 工程应用），并可直观浏览 4 个真实项目（含真实 GUI 截图与 Archify 生成流程图）、基于 `vw-jd-query` 的目标岗位匹配分析、脱敏后的获奖证书原件及中英文简历下载。

## UI Contract {#ui-contract}

- 参考 `wpy030414/ui`：
  - 字体：`SF Pro SC`（无衬线）+ `JetBrains Mono`（等宽）。
  - 色彩：中性灰阶为主，单品牌色（`#0066cc` / 暗黑 `#2997ff`）仅用于每屏最多 1 个主操作；支持浅色/深色模式切换。
  - 间距：4px 基准网格；清晰拉开组件内、组件间、区块间层级。
  - 反 AI Slop：无紫/青发光渐变背景、无 Emoji 图标、无套娃卡片、无满屏解释性小字。
- 参考 `SimonAKing/HomePage`：
  - 首屏保留克制的交互式网格画布与平滑入场过渡，支持中英双语切换与 GitHub Pages 零构建托管。

## Project Visuals {#project-visuals}

| 项目 | 界面形态 | 展示方式 | 来源 |
| --- | --- | --- | --- |
| 冲压工艺仿真后处理与参数优选工具 | Tkinter 桌面 GUI | 真实运行界面截图 + 灯箱放大 | `github.com/wzsccy/chongya-gongyi-zhineng-youhua` |
| Shoebill Vision · YOLOv5 鲸头鹳识别平台 | PyQt5 桌面 GUI | 真实运行界面截图 + 灯箱放大 | `D:\Project\yolov5` |
| 基于 MISA 的多模态情感分析系统 | 无前端页面（训练/API/Kafka） | Archify 生成架构/数据流图（SVG + 交互 HTML） | `github.com/wzsccy/misa-duomotai-qinggan-fenxi` |
| AI 辅助实验报告自动生成工具 | 无前端页面（CLI + Skill） | Archify 生成工作流图（SVG + 交互 HTML） | `github.com/wzsccy/experiment-report-gen` |

## Target Roles {#target-roles}

借用 `TurnX-alt/vw-jd-query` 本地缓存（63 条 VCTC / CARIAD / VCIC 合肥实习岗，快照 `2026-12-08`），以完整简历文本运行 `recommend` 匹配本科可投的研发/测试岗位，诚实标注方法为「同义词归一 TF-IDF + 词表重合度分析，不代表录用概率」。

## Deployment {#deployment}

- 根目录为纯静态站点（`index.html` + `styles.css` + `app.js` + `data/` + `assets/` + `.nojekyll`），无需服务端渲染或构建步骤即可直接通过 GitHub Pages（`main` 分支根目录）托管。
- 蓝桥杯证书中的身份证号已完成脱敏；数学建模证书已旋正；所有相对路径适配子路径与根路径部署。
