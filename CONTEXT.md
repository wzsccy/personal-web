# 个人求职作品集上下文 (`web`)

本文件登记本项目的权威信息来源、产出契约与消费关系，遵循 `babel-context` 登记格式。

```babel-context
id="portfolio"
owner="苗世超 (wzsccy)"

[relations]
"sources -> portfolio"={kind="customer-supplier",contract="docs/spec.md",translation="static-site-build"}
"portfolio -> github-pages"={kind="customer-supplier",contract="docs/spec.md#deployment",translation="static-publish"}

[items]
outcome={kind="spec",ref="docs/spec.md#outcome",names=["交付目标","结束条件"]}
resume-zh={kind="evidence",ref="简历.pdf",names=["中文简历"]}
resume-en={kind="evidence",ref="Miao_Shichao_English_Resume.pdf",names=["英文简历"]}
awards={kind="evidence",ref="获奖证书/",names=["获奖证书"]}
ui-rules={kind="spec",ref="docs/spec.md#ui-contract",names=["界面规范"]}
diagram-rules={kind="spec",ref="docs/spec.md#project-visuals",names=["流程图契约"]}
jd-matching={kind="spec",ref="docs/spec.md#target-roles",names=["岗位匹配"]}
deployment={kind="spec",ref="docs/spec.md#deployment",names=["GitHub托管"]}
site-entry={kind="code",ref="index.html",uses=["portfolio/outcome","portfolio/ui-rules","portfolio/diagram-rules","portfolio/jd-matching"]}
site-data={kind="code",ref="data/portfolio.js",uses=["portfolio/resume-zh","portfolio/resume-en","portfolio/awards","portfolio/jd-matching"]}
verification={kind="evidence",ref="docs/verification.md",uses=["portfolio/outcome","portfolio/site-entry"]}
```
