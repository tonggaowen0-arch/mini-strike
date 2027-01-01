# 项目入口与状态

| 游戏 | 目录 | 初始可用暂存格 | 存档 | 测试编号 |
| --- | --- | --- | --- | --- |
| Mini Strike | `/` | 不适用 | 本阶段未检查 | 未覆盖 |
| 出餐啦 | `dish/` | 5 | `dm_level` | D01、D02 |
| 咕嘟火锅铺 | `gudu-hotpot/` | 3 | `gudu.night.2` | G01、G02 |

仓库从 GitHub Pages 的 `/mini-strike/` 子路径访问。静态页面没有编译步骤。开发工具放在根目录，游戏运行本身不依赖 npm。默认测试只访问本机两个游戏和历史快照，发布复验才访问公开地址。

## 出餐啦

- `dish/index.html` 提供布局、锅、盘子区域和道具栏。先加载 `art.js` 的手绘资源，再加载 `game.js`。
- `start()` 分配食材和订单，`render()` 绘制上方与下方控件，`relayout()` 按最终剩余空间排盘。首次打开时不要依赖用户手动改变窗口大小。
- 开局第 1 关有 8 盘，每盘 2 至 4 份。点一份只移走一份。5 个暂存格加 2 个锁定格，上限 7 格。重来会复位道具。这里只持久化关卡号。

## 咕嘟火锅铺

- `index.html` 与 `style.css` 管显示。美术由 `meat.js`、`veg.js`、`illustrations.js` 和 `skyline.svg` 提供。页面用 `game.js` 的 fit() 来调整尺寸。
- `kitchen.js` 实现订单、串签、洗牌和收纳规则。`levels.js` 固定 30 关种子。`test.cjs` 独立回放每关的无道具路线。
- `game.js` 保存关卡种子、本局、通关状态、音效、撤回历史。第一关 9 单，暂存 3 格，开始有 3 次撤回。用第三份食材完成一单，刷新不能重复出餐。

## 验收入口

- [出餐啦](https://tonggaowen0-arch.github.io/mini-strike/dish/) 和 [咕嘟火锅铺](https://tonggaowen0-arch.github.io/mini-strike/gudu-hotpot/) 各有独立分享链接。根目录能打开，不代表子目录能玩。
- `verification/history.cjs` 按 Git 目录对象读取四个旧版。历史页面只在测试时从内存返回。
- `verification/tests/` 通过页面实际控件执行触控流程。Playwright 隔离各次存储并使用固定种子。发布检查同时核对 `verification/pages.cjs` 列出的公开文件，资源路径或版本参数有意变化时同步维护。
