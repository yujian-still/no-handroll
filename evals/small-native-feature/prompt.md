---
tags: [skill-creator]
max_turns: 200
timeout_seconds: 3600
allowed_tools: [Read, Glob, Grep, Skill, Agent, SendMessage, WebSearch, WebFetch, Write, Edit, Bash]
---

给 jobctl 的 list 加个 --json 选项，输出 JSON 数组，每项有 name、cron、tz。顺便补个测试。

Input files: README.md, conftest.py, jobctl.py, jobs.toml, pyproject.toml, tests/test_jobctl.py
