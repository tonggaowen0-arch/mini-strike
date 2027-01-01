# Mini Strike

手机网页上的迷你射击游戏原型（单文件 WebGL，无外部依赖）。

在线玩：https://tonggaowen0-arch.github.io/mini-strike/ （需在 Settings → Pages 打开 main 分支）

## 操作
- 手机（建议横屏）：左半屏拖动移动，右半屏拖动瞄准，按住「开火」射击，「跳」「换弹」按钮
- 电脑：WASD 移动，鼠标瞄准，左键开火，空格跳，R 换弹

消灭全部敌人赢下回合，难度随回合上升。

## 开发与验收

仓库还包含 [出餐啦](dish/) 和 [咕嘟火锅铺](gudu-hotpot/)。这两个游戏的回归用例从项目根目录运行。先读 [项目说明](docs/PROJECT.md) 和 [上次进度](docs/STATUS.md)。

```sh
npm ci
npx playwright install chromium
npm test
```

[验收清单](docs/ACCEPTANCE.md) 说明了历史对照、三轮复测、公开链接核验和失败定位方法。
