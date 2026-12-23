---
tags: [skill-creator]
max_turns: 200
timeout_seconds: 3600
allowed_tools: [Read, Glob, Grep, Skill, Agent, SendMessage, WebSearch, WebFetch, Write, Edit, Bash]
---

上游报价服务经常短暂抽风。给 /api/quote 加两样东西：1）调上游失败时自动重试，间隔逐渐拉长；2）每个 IP 每分钟最多 60 次，超了返回 429。做完跑通测试。

Input files: README.md, app.js, package-lock.json, package.json, server.js, test/app.test.js
