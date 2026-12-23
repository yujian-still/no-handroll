# 来源与许可证

本 skill 由下列项目的文字和规则改编、组合而成，不含它们的代码。取用日期：2026-12-22。

| 来源 | 提交 | 许可证 | 用在哪里，改了什么 |
|---|---|---|---|
| [Tok1saki/fanshoucuo](https://github.com/Tok1saki/fanshoucuo) | 70aaa03 | MIT，© 2026 Tok1saki | 三道门和三个独立角色；`audit-playbook.md` 和 `briefs.md` 以它的手册和派单为底。沿用同一审阅者复审、改两次不过就停、只审时不改文件也来自它。改动：审阅者要自己搜；方案审增加依赖数据和验收标准的检查；换了新问题可以继续审；去掉三处重复 |
| [Ai-Eastern/reuse-before-build](https://github.com/Ai-Eastern/reuse-before-build) | 14e1acc | MIT，© 2026 Ai-Eastern | 按任务大小分级、搜索顺序、读实现和测试再选型、“没读到不等于不存在”、只问或只审时不动代码、与其他 skill 共用一次搜索。改动：加了启动三道审查的条件和使用规模、维护、安全三项 |
| [open-gsd/gsd-core](https://github.com/open-gsd/gsd-core) | e1845a7 | MIT，© 2026 Open GSD | 淘汰线的信号和默认值（30 天、周下载 1000、源码仓库、弃用、安装脚本）；停滞就交给用户；修法只是建议。改动：分三档；3 轮上限改为“连续三轮都有新问题才停” |
| [enowdev/enowxcli](https://github.com/enowdev/enowxcli) 的 research-libraries | 38293fe | Apache-2.0，© 2026 enowdev | 七项评估的查法、长期成本、许可证分类、先在临时目录试用。改动：缩写并译成中文；不采用“重试循环自己写” |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) 的 search-first | 40de59a | MIT，© 2026 Affaan Mustafa | 搜索渠道的分法，渠道不可用要如实说明 |
| [obra/superpowers](https://github.com/obra/superpowers) | 522986d | MIT，© 2025 Jesse Vincent | 审阅者不轻信报告、派单不预设结论；复审只看旧问题、改动处和改动带来的新问题 |
| [garrytan/gstack](https://github.com/garrytan/gstack) 的 plan-eng-review | 773211e | MIT，© 2026 Garry Tan | 方案审阅者自己搜索 |
| [EveryInc/compound-engineering-plugin](https://github.com/EveryInc/compound-engineering-plugin) 的 scope-guardian | 624c2b9 | MIT，© 2025 Every | 先问“已经有什么”；检查没有使用者的抽象层 |

自写的部分：把以上规则接成一条不互相矛盾的流程；淘汰线里归档、无许可证、未修复漏洞、版本太新各归哪一档；没有下载量接口的生态怎么判；与“代码越少越好”类 skill 冲突时取哪边；需求读法不同与库的缺陷怎么分；库有缺陷时的处理顺序；全部依赖合起来再看一遍；数据来源的已知坑（实测得出）。

## MIT License

适用于上表中 MIT 许可的来源，版权人见表。

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Apache License 2.0

enowxcli：“enowxcli, Copyright 2026 enowdev. This product is licensed under the Apache License, Version 2.0.” 许可证全文见 [licenses/Apache-2.0.txt](licenses/Apache-2.0.txt)。`references/vetting.md` 含有改编自该项目的内容，已作修改。
