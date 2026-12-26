<!-- ONE-AICODER:CODEX-AGENTS:BEGIN -->
# one-aicoder Codex 项目约定

- 需要检查或修复 Codex 环境时，使用 `one-aicoder-codex` skill。
- 项目级规则写入本文件的受控区块，项目其他内容保持不变。
- Claude Code 专用的 `CLAUDE.md`、`.claude` 和 `CLAUDE_CODE_*` 配置不属于 Codex 项目运行面。
<!-- ONE-AICODER:CODEX-AGENTS:END -->

## 本地使用 One AICoder

将已有且获授权使用的 One AICoder 插件目录复制到
`.agents/local/one-aicoder/`，在该目录下应能找到 `.codex-plugin/plugin.json`。
项目的插件清单使用这个相对路径，插件文件位于 Git 忽略目录。

从仓库根目录运行 Codex 项目检查。Windows 可先在 PowerShell 中设置
`$env:PYTHONUTF8 = '1'`。

```sh
python .agents/local/one-aicoder/skills/one-aicoder-codex/codex_env_check.py --mode check --project-root .
```

`--run-selftest` 可额外诊断插件的上游环境，其中包含需要 PyYAML 的通用自测和 Claude Code 发布门禁检查。
