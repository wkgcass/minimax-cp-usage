import fs from 'fs';
import path from 'path';
import os from 'os';

export const SETTINGS_PATH = path.join(os.homedir(), '.claude', 'settings.json');
export const API_URL = 'https://www.minimaxi.com/v1/api/openplatform/coding_plan/remains';
export const REFRESH_INTERVAL = 10000;
export const PROGRESS_BAR_WIDTH = 30;
export const FETCH_TIMEOUT = 5000;
export const MAX_RETRIES = 3;

export function readSettings() {
  try {
    const content = fs.readFileSync(SETTINGS_PATH, 'utf-8');
    const settings = JSON.parse(content);

    const config = settings.env || settings;

    const apiKey = config.ANTHROPIC_AUTH_TOKEN;
    if (!apiKey) {
      throw new Error('未找到 ANTHROPIC_AUTH_TOKEN，请检查 ~/.claude/settings.json');
    }

    const models = [...new Set(Object.keys(config)
      .filter(key => key.endsWith('MODEL'))
      .map(key => config[key]))];

    if (models.length === 0) {
      throw new Error('未找到正在使用的模型，请检查 ~/.claude/settings.json');
    }

    return { apiKey, models };
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error(`配置文件不存在: ${SETTINGS_PATH}`);
    }
    throw error;
  }
}
