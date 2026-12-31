# WheelCheck · 轮子先行

让 AI 写代码前先找成熟的现成方案，再由没参与的 agent 把关，减少重复造轮子。

> **English:** Search before building. WheelCheck helps coding agents discover reusable project code, libraries and Agent Skills, assess source and integration risks, and validate the result. Use independent reviewers when your harness supports them. The canonical install slug remains `no-handroll` so existing installations keep working.

## 为什么做这个 Skill

现成轮子能省下重复实现和边界调试，但盲目拼装也会增加兼容性、授权和维护成本。WheelCheck 要求具体的复用决定、来源、验证证据，以及明确的自研边界。不是依赖越多越好，也不把搜索不到的东西当成不存在。

**v1.1.0 的变化：** 支持先找已有 Skill；依赖采用量和版本新旧作为风险信号而非硬阈值；检查真实组合运行；跨 Claude Code/Codex 等环境按实际可用工具和授权降级。旧版安装名和历史保留。

## 它做什么

1. **调研，写方案**：先找项目已有代码、标准库、官方 SDK 和成熟的开源库，都不合适才自己写。选用的每个依赖都要查使用规模、维护、测试、安全、授权、兼容性和长期成本，并附来源。
2. **独立审方案**：新开一个 agent 找重复造轮子、不合适的依赖和多余的复杂度，通过后才动手。
3. **按方案实施**：基础能力用选定的库，自己写的部分保持小、有测试。
4. **独立审产物，独立实测**：再派两个新 agent，一个读真实代码，一个按验收标准实际运行。

改错字、改名、已有函数的小事直接做，不走完整流程。寻找或改造 Skill 时先查现成能力，不重建重复入口。

## 安装

任选一种。装好后新开一个会话。

**Claude Code 插件**（在 Claude Code 里输入）：

```text
/plugin marketplace add yujian-still/no-handroll
/plugin install no-handroll@no-handroll
```

**skills 命令行工具**（按其当前 Node.js 要求）：

```bash
npx skills add yujian-still/no-handroll -g -a claude-code
# Codex 可选择其对应目标（先查看 npx skills add --help）
```

**手动安装（Claude Code 或 Codex）**：从本仓库的已审阅版本取 `skills/no-handroll` 整个目录，复制到目标 agent 的个人或项目 Skill 目录。不覆盖已修改的本地版本。也可下载经校验的 [v1.1.0 安装包](https://github.com/yujian-still/no-handroll/releases/tag/v1.1.0)，解压后按下方方式安装。历史版本保留在 [Releases](https://github.com/yujian-still/no-handroll/releases)。

```bash
# 在本仓库的本地副本中执行；如目标已存在，请先比较/备份
mkdir -p ~/.claude/skills
test ! -e ~/.claude/skills/no-handroll && cp -R skills/no-handroll ~/.claude/skills/
# Codex（用户级目录，具体发现路径以当前工具文档为准）
mkdir -p ~/.agents/skills
test ! -e ~/.agents/skills/no-handroll && cp -R skills/no-handroll ~/.agents/skills/
```

## 怎么用

照常交代任务就行，涉及依赖、通用能力或技术选型时会自动启用。想确保启用，就点名：

| 你想要 | 可以这样说 |
|---|---|
| 完整流程 | “WheelCheck：给这个接口加失败重试和限流” |
| 只比较选型 | “有没有现成的库能解析 cron？” |
| 只审已有代码 | “审一下这个项目有没有手搓” |
| 找现成 Skill | “先找已有 PDF 转换 Skill，别再自己造一个” |
| 快一点 | “给这个接口加失败重试，走快档” |

也可以输入 `/no-handroll`；用插件方式安装的，命令是 `/no-handroll:no-handroll`。

**快档**只用于小改动：跳过动手前的方案审，由审产物的 agent 事后补查。涉及密码、权限、收付款、数据迁移或换框架的，仍走完整流程。

## 用之前要知道

- **完整流程更耗时，可能消耗更多额度。** 完整流程多派至少 3 个 agent，多数任务要 20–45 分钟；从零新建项目时出现过约 85 分钟。
- **小任务不一定需要它。** 作者自测时，同一个模型不装本 skill，在两道小题里也主动用了成熟的库，结果同样正确，其中一道约 95 秒就做完了。它多出来的是选型证据和独立审查。
- **不保证每次自动启用。** 重要的任务请直接点名。
- **兼容性：** 1.0 版有 Claude Code 实测记录，1.1 版增加跨环境指导；尚无本版 Codex/其他 harness 的完整行为评测。没有独立 agent 时会明确标注未验证，高风险变更暂停。

### 历史实测（1.0 版，不是本版新评测）

同一道“重试 + 限流”小任务，2026 年 12 月，次数很少，只供参考。隐藏测试是作者另备、做任务的 agent 看不到的测试。

| | 用时 | 隐藏测试 |
|---|---|---|
| 完整流程（与快档同时跑），1 次 | 22 分钟 | 6/6 |
| 快档，2 次 | 12、15 分钟 | 都是 6/6 |

另外，在故意埋了错的代码里，审查找出了两处错误：声称用了库、其实是手写的限流，以及没有逐渐变长的重试间隔。

新版增加的 Skill 发现、组合验证和受限环境用例见 [evals/README.md](evals/README.md)，本版已执行的检查见 [验证记录](docs/validation.md)。未跑的模型行为试验明确标未验证；不宣称节省固定百分比 token。

## 目录

```text
skills/no-handroll/   skill 本体，安装的就是这个目录
evals/                评测用例与验证记录
.claude-plugin/       Claude Code 插件清单
```

修改后重新打包：

```bash
mkdir -p dist && (cd skills && zip -r ../dist/no-handroll.skill no-handroll -x '*.DS_Store')
```

## 来源与许可证

MIT，部分衍生内容保留 Apache-2.0 授权和原版权声明。参见 NOTICE 和许可证文件。

反手搓思路受 [花色毛衣（pianoboy1）2026 年 12 月 18 日的讨论](https://linux.do/t/topic/3388032) 启发。具体实现与后续改进另有来源。

流程和部分文字改编自 fanshoucuo、reuse-before-build、gsd-core、enowxcli、ECC、superpowers、gstack 和 compound-engineering-plugin。每个来源用在哪里、改了什么，见 [NOTICE.md](skills/no-handroll/NOTICE.md)。

## 相关项目与取舍

[对比与来源](docs/alternatives.md)：已有复用优先类 Skill；WheelCheck 是有明确继承来源的整合与改进，不宣称首创。
