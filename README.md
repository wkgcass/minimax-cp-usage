# minimax coding plan usage

这是一个用于获取minimax coding plan用量的命令行小工具。使用Nodejs编写。

通过`npm run`来运行。

## 版本记录

### 初始版本(ver 1.0.0)

1. 从`~/.claude/settings.json`中，获取`ANTHROPIC_AUTH_TOKEN`指定的minimax的apikey
2. 依旧是从上述文件中，获取正在使用的模型信息，以`MODEL`结尾的key，去重
3. 按如下方式调用api接口（下面以curl的形式呈现，但是程序中会用库直接调用api接口）：
   ```bash
   curl --location 'https://www.minimaxi.com/v1/api/openplatform/coding_plan/remains' \
           --header 'Authorization: Bearer ${apikey}' \
           --header 'Content-Type: application/json'
   ```
4. 响应如下所示：
   ```json
   {"model_remains":[{"start_time":1773453600000,"end_time":1773471600000,"remains_time":14878087,"current_interval_total_count":1500,"current_interval_usage_count":1011,"model_name":"MiniMax-M2"},{"start_time":1773453600000,"end_time":1773471600000,"remains_time":14878087,"current_interval_total_count":1500,"current_interval_usage_count":1011,"model_name":"MiniMax-M2.1"},{"start_time":1773453600000,"end_time":1773471600000,"remains_time":14878087,"current_interval_total_count":1500,"current_interval_usage_count":1011,"model_name":"MiniMax-M2.5"}],"base_resp":{"status_code":0,"status_msg":"success"}}
   ```
5. json响应中，会包含多个模型的用量信息。但是实际上它们都是一模一样的。我们只需挑选任意一个我们正在使用的模型，来查看它的用量即可。
6. 响应字段含义：
   * `start_time`: 计量周期开始时间
   * `end_time`: 计量周期结束时间
   * `current_interval_total_count`: 当前周期总配额
   * `current_interval_usage_count`: 当前周期剩余配额
7. 程序从响应中解析上述内容，汇总为如下格式的输出：
   ```
   当前使用
   ${开始时间，例如10:00}-${结束时间，例如15:00}
   ${}小时${}分钟后重置
   --------------->------------------------------ ${}%已使用
   ```
   最下面的进度条，用一个好看的库来画，宽度不要太宽，设置为50个字符的长度就可以了
8. 每10秒请求并刷新一次输出内容，不断清理然后打印新的结果

### ver 1.1.0

展示格式不好看，需要改进：

1. 在“当前使用”后面增加一个冒号，后面跟`${已使用}/${总配额}`的用量统计
2. 开始结束时间那一行，跟后面的重置那一行合并为同一行
