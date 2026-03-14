# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Node.js CLI tool for checking MiniMax coding plan usage. It queries the MiniMax API to display remaining quota with a progress bar, refreshing every 10 seconds.

## Commands

- `npm start` or `npm run start` - Run the CLI tool

## Project Specification (from README.md)

### Functionality
1. Reads API key from `~/.claude/settings.json` under `ANTHROPIC_AUTH_TOKEN`
2. Reads model information from the same settings file (keys ending with `MODEL`)
3. Calls MiniMax API: `GET https://www.minimaxi.com/v1/api/openplatform/coding_plan/remains`
   - Requires `Authorization: Bearer ${apikey}` header
   - Requires `Content-Type: application/json` header

### Output Format
```
当前使用: ${已使用}/${剩余}
${开始时间，例如10:00} - ${结束时间，例如15:00} ${}小时${}分钟后重置
███████░░░░░░░░░░░░░░░░░░░░░░░░░░░░ ${已使用}%
```

- Progress bar: 30 characters wide
- Refreshes every 10 seconds

### API Response Fields
- `start_time`: Billing cycle start time (epoch ms)
- `end_time`: Billing cycle end time (epoch ms)
- `current_interval_total_count`: Total quota for current cycle
- `current_interval_usage_count`: Used quota in current cycle
- `model_name`: Model name (e.g., "MiniMax-M2", "MiniMax-M2.1", "MiniMax-M2.5")

The API returns duplicate data for multiple models - only one model being used needs to be displayed.

## Implementation

- `package.json` - Node.js project configuration (ES modules)
- `src/index.js` - Main entry point, handles config loading and main loop
- `src/config.js` - Reads API key and models from `~/.claude/settings.json`
- `src/api.js` - Fetches usage data from MiniMax API with timeout and retry logic
- `src/display.js` - Renders progress bar and usage information to console
