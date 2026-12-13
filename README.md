# Animate Concepts · 动画讲概念

学习或复习时，先看可操作的动画，再读简短解释。适用于过程、空间关系和容易混淆的概念，领域不限。

## 试一试

1. [启动子与增强子](https://nigmat-future.github.io/animate-concepts/skills/animate-concepts/assets/#promoter)　拖到末尾，切换增强子状态。哪些变化了，哪些没变？
2. [Cohesin 与染色质环挤出](https://nigmat-future.github.io/animate-concepts/skills/animate-concepts/assets/#cohesin)　追踪两个彩色位点。为什么沿链距离不变，空间距离却缩短？

也可下载 [单文件演示](skills/animate-concepts/assets/index.html) 后用浏览器离线打开。数字和构象均为教学示意，来源见各段下方。

## 在 Codex 使用

将 [skills/animate-concepts](skills/animate-concepts) 整个文件夹复制到 ~/.codex/skills/ 下，打开新会话。支持自动匹配，也可显式调用。

> $animate-concepts 用动画解释为什么月相会变。让我拖动月球的位置，同时看到从地球望出去的月亮。

> $animate-concepts 复习梯度下降。固定起点，比较三种学习率下的轨迹。

[技能说明](skills/animate-concepts/SKILL.md) 定义如何选择对照、同步字幕、标注模型边界和验证结果。播放器只用原生 HTML、SVG 与 JavaScript。开发者已安装 playwright-core 和 Chrome 时，可在仓库根目录运行 node check.cjs 验证演示。
