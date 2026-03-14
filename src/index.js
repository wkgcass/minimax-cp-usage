import { readSettings, REFRESH_INTERVAL } from './config.js';
import { fetchUsage } from './api.js';
import { displayUsage } from './display.js';

async function main() {
  console.log('正在读取配置...');

  let settings;
  try {
    settings = readSettings();
  } catch (error) {
    console.error(`错误: ${error.message}`);
    process.exit(1);
  }

  console.log(`已找到模型: ${settings.models.join(', ')}`);
  console.log('开始监控配额使用情况，每10秒刷新一次...');

  try {
    const modelRemains = await fetchUsage(settings.apiKey);
    displayUsage(modelRemains, settings.models);
  } catch (error) {
    console.error(`获取数据失败: ${error.message}`);
    process.exit(1);
  }

  setInterval(async () => {
    try {
      const modelRemains = await fetchUsage(settings.apiKey);
      displayUsage(modelRemains, settings.models);
    } catch (error) {
      console.error(`\n获取数据失败: ${error.message}`);
    }
  }, REFRESH_INTERVAL);
}

main();
