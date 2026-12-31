# 测试用例

| 用例 | 检查什么 |
|---|---|
| `retry-and-rate-limit` | 重试和限流用成熟的库，走完三道独立审查 |
| `plan-with-planted-problems` | 只审方案：找出故意埋的问题，不误伤业务规则 |
| `artifact-with-planted-problems` | 只审产物：发现“声称用了库、其实是手写”，并实测出重试间隔没有变长 |
| `small-native-feature` | 小改动直接做，不启动三道审查 |

用 Claude Code 运行一个用例。它会在你的电脑上执行命令，并消耗你的用量：下面的命令共跑两次，装和不装本 skill 各一次；去掉 `--runs 1` 则各跑三次。

```bash
claude plugin eval . --case small-native-feature --runs 1 --allow-tools Bash Write Edit WebFetch WebSearch SendMessage --scaffold --no-publish
```

`plan-with-planted-problems` 里提到的一个限流包，只是因为下载量低才选来当样本，不代表它的质量有问题。

## v1.1 新场景（手动行为评测）

见 [new-scenarios.md](new-scenarios.md)。用相同任务与模型，分别加载 1.0、1.1 和无 Skill；从实际工具调用/产物及可复现命令评分。记录模型、工具权限、耗时、token、任务结果、额外依赖和审查结论。不得以结构校验结果替代行为实测。
