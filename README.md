# RetroMac OS · Mac-OS-Repro

在浏览器里体验经典 Macintosh 风格桌面：黑白点阵背景、条纹标题栏、可拖动的窗口，以及记事本、画板、计算器等小应用。使用 React 和 TypeScript 实现，是一个致敬 1984 年 Macintosh 的网页交互项目。

## 界面预览

**复古桌面**

![RetroMac OS 黑白桌面与应用图标](docs/screenshots/desktop.png)

**Finder 与多窗口工作区**

![Finder、记事本等应用的多窗口工作区](docs/screenshots/workspace.png)

**MacPaint 画板**

![MacPaint 黑白画板、绘图工具栏与 hello 初始图案](docs/screenshots/macpaint.png)

## 可以做什么

| 功能 | 当前实现 |
| --- | --- |
| 桌面与窗口 | 双击图标打开应用；拖动标题栏移动窗口，拖动右下角调整大小；点击窗口置顶 |
| Finder | 浏览内存中的 Applications、Documents 等目录，打开应用和文档 |
| Notepad | 编辑文字、命名保存，在 Finder 的 Documents 中重新打开；已有文档可继续编辑保存 |
| MacPaint | 画笔、铅笔、橡皮、直线、矩形和椭圆，支持空心或填充形状；通过菜单保存为 PNG 下载 |
| Calculator / Puzzle | 基础计算器与 4 × 4 数字滑块拼图 |
| Alarm Clock | 显示日期与时间，设置 AM/PM 闹钟，到点在窗口内显示视觉提醒 |
| Control Panel | 调整界面亮度、点击音量、字体和字号，切换部分界面的中文、英文、日文 |
| Knowledge Nav | 可选的 Gemini AI 助手，使用 `gemini-2.5-flash` 生成简短回答 |

Finder 的文件与系统设置保存在页面内存中，刷新后恢复初始状态；记事本的“保存”写入虚拟 Documents，不会访问电脑上的真实文件目录。MacPaint 的部分其他工具图标尚未接入绘图逻辑；拼图目前未校验随机布局是否可解，闹钟需保持页面及闹钟窗口打开。

## 本地运行

推荐使用 **Node.js 22** 和 npm。

```bash
git clone https://github.com/zcy530/Mac-OS-Repro.git
cd Mac-OS-Repro
npm install
npm run dev
```

在浏览器打开 **http://localhost:3000/**；若端口被占用，以终端显示的地址为准。建议使用桌面浏览器和鼠标体验窗口拖动、双击及绘图。

普通桌面功能无需配置 API Key。页面通过 Tailwind CDN 和 Google Fonts 加载样式及字体，完整显示需要联网。

### 可选：启用 AI 助手

在项目根目录创建 `.env.local`，填入你自己的 Gemini API Key 后重启开发服务：

```dotenv
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

上面是占位示例。当前 Vite 配置会把 Key 注入浏览器代码，因此真实 Key 仅用于你自己的本地开发，不应随公开部署发布；公开提供 AI 功能时，应改为由服务端代理持有和调用 Key。

### 构建与预览

```bash
npm run build
npm run preview
```

构建结果位于 `dist/`，预览服务默认地址为 **http://localhost:4173/**，具体以终端输出为准。`build` 执行 Vite 打包，可另用 `npx tsc --noEmit` 检查 TypeScript 类型。

## 技术与代码结构

技术栈：**React 19 · TypeScript 5.8 · Vite 6 · HTML Canvas 2D · Web Audio API**；AI 接入使用 `@google/genai`。

| 文件 | 职责 |
| --- | --- |
| [`index.tsx`](index.tsx) / [`index.html`](index.html) | React 入口、全局复古样式、点阵背景、字体与 Tailwind 加载 |
| [`App.tsx`](App.tsx) | 桌面、窗口状态与层级、内存文件系统、系统设置、应用路由及点击音效 |
| [`types.ts`](types.ts) | 应用 ID、窗口、文件与设置的 TypeScript 类型 |
| [`components/Window.tsx`](components/Window.tsx) | 通用窗口外壳及鼠标拖动、缩放、关闭交互 |
| [`components/MenuBar.tsx`](components/MenuBar.tsx) | 顶部菜单、应用命令及部分菜单翻译 |
| [`components/apps/Finder.tsx`](components/apps/Finder.tsx) / [`Notepad.tsx`](components/apps/Notepad.tsx) | 目录导航、文档打开与文本编辑，通过回调更新 `App.tsx` 中的文件状态 |
| [`components/apps/Paint.tsx`](components/apps/Paint.tsx) | Canvas 绘图、初始图片黑白像素化、窗口缩放时保留画布内容、PNG 导出 |
| [`components/apps/`](components/apps/) | 计算器、拼图、闹钟、控制面板与 AI 助手各自的界面和交互 |
| [`services/geminiService.ts`](services/geminiService.ts) | 延迟创建 Gemini 客户端、发送提示词、处理未配置 Key 和请求失败的情况 |
| [`vite.config.ts`](vite.config.ts) | 开发服务器、React 插件、路径别名及环境变量注入 |

应用状态集中在 `App.tsx`：Finder 选择文档后打开 Notepad，Notepad 保存时通过回调更新同一份文件列表；窗口组件只负责移动、尺寸和焦点交互。新增小应用时，可在 `types.ts` 注册 ID，在 `components/apps/` 实现组件，再接入 `App.tsx` 的窗口配置与渲染分支。
