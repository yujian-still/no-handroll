# 已有方案与 WheelCheck 的定位

核对日期：2026-12-31。范围为公开 GitHub、原始项目文档和公开搜索，不是完整市场普查，也没有对全部候选做成对的模型实测。

| 项目 | 已提供的能力 | 与 WheelCheck 的关系 |
|---|---|---|
| [Tok1saki/fanshoucuo](https://github.com/Tok1saki/fanshoucuo) | 明确调用、方案/产物/验证三个独立角色，提供 DSH 安装器及冒烟记录 | 直接来源，衍生工作保留版权和历史；不把原作者的理念称为自己的首创 |
| [Ai-Eastern/reuse-before-build](https://github.com/Ai-Eastern/reuse-before-build) | Take/Borrow/Build，优先本地与标准库，提供案例与对照评估 | 低风险任务尤其适合；也是原版已鸣谢的来源 |
| [ShanedevPro/dont-reinvent-the-wheel-skill](https://github.com/ShanedevPro/dont-reinvent-the-wheel-skill) | 通用查找现成方案，简洁 Skill 文档 | 适合轻量提示，不必为小改动额外引入多 Agent 流程 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | 更广的 Agent Harness 工具与 research-before-coding 工作流 | 原版借鉴 search-first；若已使用完整工具集，先检查是否能组合现有能力，避免重复装 |
| [LucioLiu/dont-reinvent](https://github.com/LucioLiu/dont-reinvent) | 面向 Agent 能力获取的相关工作（项目公开说明） | 与代码复用相邻，不能据此宣称 Skill 发现理念新颖 |

WheelCheck 的具体目标：既避免手写有边界情况的通用代码，也避免为了复用引入重依赖；检查依赖实际被调用、来源与授权、版本、真实组合运行、可失败的验收和独立审查。它不是任何同类项目的强替代：没有统一真实测试就不能证明哪一个整体更成熟。

原版评测发现，在部分小任务中没有 Skill 的模型也会主动复用成熟库。这说明应当按任务规模和风险选择工作流；评测须记录真实成本，而不是假定多 Agent 总能省 token。

原始讨论例子：[路遥的跨平台游戏开发组件清单](https://x.com/JamesDa55049936/status/2138417351460864376)。即使库本身成熟，组合时仍要检查 Wasm 初始化、渲染管线、移动端性能和授权。此处不宣称已经测试这些具体库的组合。

规范参考：[OpenAI Skill 评测指南](https://developers.openai.com/blog/eval-skills)；[Skills CLI 文档](https://www.skills.sh/docs/cli)。
