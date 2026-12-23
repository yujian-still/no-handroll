# 反手搓 no-handroll

让 AI 写代码前先找成熟的现成方案，再由没参与的 agent 把关，减少重复造轮子。

> **English:** A Claude Code skill that makes the agent look for mature, well-used solutions before it writes code. Fresh subagents then review the plan, review the result and run real tests. The instructions are in Chinese; the trigger description also covers English requests.

## 它做什么

1. **调研，写方案**：先找项目已有代码、标准库、官方 SDK 和成熟的开源库，都不合适才自己写。选用的每个依赖都要查使用规模、维护、测试、安全、授权、兼容性和长期成本，并附来源。
2. **独立审方案**：新开一个 agent 找重复造轮子、不合适的依赖和多余的复杂度，通过后才动手。
3. **按方案实施**：基础能力用选定的库，自己写的部分保持小、有测试。
4. **独立审产物，独立实测**：再派两个新 agent，一个读真实代码，一个按验收标准实际运行。

改错字、改名、调配置这类小事会直接做，不走流程。

## 安装

任选一种。装好后新开一个会话。

**Claude Code 插件**（在 Claude Code 里输入）：

```text
/plugin marketplace add yujian-still/no-handroll
/plugin install no-handroll@no-handroll
```

**skills 命令行工具**（需要 Node.js 22.20 以上）：

```bash
npx skills add yujian-still/no-handroll -g -a claude-code
```

**安装包**：从本仓库的 [Releases](https://github.com/yujian-still/no-handroll/releases) 下载 `no-handroll.skill`，或使用别人直接发给你的文件，解压到个人 skill 目录。它就是一个 zip 文件。

```bash
mkdir -p ~/.claude/skills && unzip no-handroll.skill -d ~/.claude/skills
```

## 怎么用

照常交代任务就行，涉及依赖、通用能力或技术选型时会自动启用。想确保启用，就点名：

| 你想要 | 可以这样说 |
|---|---|
| 完整流程 | “反手搓：给这个接口加失败重试和限流” |
| 只比较选型 | “有没有现成的库能解析 cron？” |
| 只审已有代码 | “审一下这个项目有没有手搓” |
| 快一点 | “给这个接口加失败重试，走快档” |

也可以输入 `/no-handroll`；用插件方式安装的，命令是 `/no-handroll:no-handroll`。

**快档**只用于小改动：跳过动手前的方案审，由审产物的 agent 事后补查。涉及密码、权限、收付款、数据迁移或换框架的，仍走完整流程。

## 用之前要知道

- **慢，而且更费用量。** 完整流程多派至少 3 个 agent，多数任务要 20–45 分钟；从零新建项目时出现过约 85 分钟。
- **小任务不一定需要它。** 作者自测时，同一个模型不装本 skill，在两道小题里也主动用了成熟的库，结果同样正确，其中一道约 95 秒就做完了。它多出来的是选型证据和独立审查。
- **不保证每次自动启用。** 重要的任务请直接点名。
- **只在 Claude Code 上测过。** 没有子 agent 的环境做不了独立审查，它会写明哪一道没做。

### 实测

同一道“重试 + 限流”小任务，2026 年 12 月，次数很少，只供参考。隐藏测试是作者另备、做任务的 agent 看不到的测试。

| | 用时 | 隐藏测试 |
|---|---|---|
| 完整流程（与快档同时跑），1 次 | 22 分钟 | 6/6 |
| 快档，2 次 | 12、15 分钟 | 都是 6/6 |

另外，在故意埋了错的代码里，审查找出了两处错误：声称用了库、其实是手写的限流，以及没有逐渐变长的重试间隔。

## 目录

```text
skills/no-handroll/   skill 本体，安装的就是这个目录
evals/                测试用例
.claude-plugin/       Claude Code 插件清单
```

修改后重新打包：

```bash
mkdir -p dist && (cd skills && zip -r ../dist/no-handroll.skill no-handroll -x '*.DS_Store')
```

## 来源与许可证

MIT。其中 `references/vetting.md` 含有改编自 Apache-2.0 项目的内容。

流程和部分文字改编自 fanshoucuo、reuse-before-build、gsd-core、enowxcli、ECC、superpowers、gstack 和 compound-engineering-plugin。每个来源用在哪里、改了什么，见 [NOTICE.md](skills/no-handroll/NOTICE.md)。
