import chalk from 'chalk';
import { PROGRESS_BAR_WIDTH } from './config.js';

export function clearScreen() {
  process.stdout.write('\x1B[2J\x1B[0f');
}

export function formatTime(timestamp) {
  const date = new Date(timestamp);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

export function formatTimeRemaining(endTime) {
  const now = Date.now();
  const remaining = endTime - now;

  if (remaining <= 0) {
    return '即将重置';
  }

  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) {
    return `${hours}小时${minutes}分钟后重置`;
  }
  return `${minutes}分钟后重置`;
}

export function createProgressBar(usedPercentage, remainingPercentage) {
  const filled = Math.round((usedPercentage / 100) * PROGRESS_BAR_WIDTH);
  const empty = PROGRESS_BAR_WIDTH - filled;

  let color;
  if (remainingPercentage > 50) {
    color = chalk.green;
  } else if (remainingPercentage > 20) {
    color = chalk.yellow;
  } else {
    color = chalk.red;
  }

  const bar = color('█'.repeat(filled)) + chalk.gray('░'.repeat(empty));
  return `${bar} ${Math.round(usedPercentage)}%`;
}

export function displayUsage(modelRemains, usedModels) {
  clearScreen();

  const relevantModel = modelRemains.find(m => usedModels.includes(m.model_name))
    || modelRemains[0];

  if (!relevantModel) {
    console.log('无可用数据');
    return;
  }

  const { start_time, end_time, current_interval_total_count, current_interval_usage_count } = relevantModel;

  if (typeof start_time !== 'number' || typeof end_time !== 'number' ||
      typeof current_interval_total_count !== 'number' || typeof current_interval_usage_count !== 'number') {
    console.log('数据格式异常');
    return;
  }

  const remaining = current_interval_usage_count;
  const total = current_interval_total_count;
  const used = total - remaining;

  if (total <= 0) {
    console.log('配额数据异常');
    return;
  }

  const remainingPercentage = (remaining / total) * 100;
  const usedPercentage = (used / total) * 100;

  console.log(chalk.bold(`当前使用: ${used}/${total}`));
  console.log(`${formatTime(start_time)} - ${formatTime(end_time)} ${formatTimeRemaining(end_time)}`);
  console.log(createProgressBar(usedPercentage, remainingPercentage));
}
