# 历史错误与复验办法

每条记录指向可以运行的检查。只把证据明确的现象写成事实，不能从一个中间提交推断线上事故。

## M01 · 开局底排食材被遮挡

[4cbc1654](https://github.com/tonggaowen0-arch/mini-strike/commit/4cbc16540fd9e50f20a56f0151ff19c0d026c34c) 创建盘子时，锅、暂存格与工具栏还没有占据最终高度。首次渲染结束后，底排仍按旧高度定位。[dcfeaaf1](https://github.com/tonggaowen0-arch/mini-strike/commit/dcfeaaf17ee02f709c7d8205764bd05e218d11a9) 在 render() 后补了 relayout()。

运行 `npm run test:history`。先让初始窗口尺寸稳定，再交付页面脚本，避免加载末尾的 resize 意外帮旧版重新排盘。点按前逐个检查食材中心命中和盘子下沿。固定种子下，两种尺寸的旧版都漏了底排 9 份，修复版漏 0 份。D01 继续检查点取和重开。

## M02 · 页面返回成功，关键脚本却缺失

[2056f9f8](https://github.com/tonggaowen0-arch/mini-strike/commit/2056f9f8d4befc6567ac389e4726d9d01c5bb50c) 的页面需要 art.js，但这个版本缺该文件。[af377e42](https://github.com/tonggaowen0-arch/mini-strike/commit/af377e42f85134768f5935170cdb6822075c9b86) 补齐。浏览器实测旧页面返回 200，脚本返回 404，抛出 `ART is not defined`，无可玩食材。是否曾上线未知。

运行 `npm run test:history`。旧版必须命中特定资源和异常，修复版需要加载并成功点取。发布候选版本应包含所有相互依赖的页面、脚本和资源。

## M03 · 火锅铺在手机模拟中超出屏幕

在 af377e42 中，fit() 读取 innerWidth / innerHeight。首屏内容尚未适配时，这两项可能包含溢出范围。模拟屏宽 375 与 390 时，实测游戏区域可能达到 973 与 981 像素。具体数值随加载顺序变化。

G01 和 G02 会检查游戏宽度、食材和道具的中心点可达性。修复时只把布局依据换成文档根元素的 clientWidth / clientHeight。用 `npm run test:repeat` 复验，不能通过强制点按或跳过屏幕检查掩盖问题。固定两个尺寸下，实际宽度应分别约为 375 和 390 像素，27 份食材与 3 个工具的中心均应命中。
