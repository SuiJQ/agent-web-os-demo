# agent-web-os-demo

`agent-web-os` 官网的 **GitHub Pages 部署实例**，用于直接体验「跑在浏览器里、不需要服务器的 AI agent 操作系统」。

在线体验：https://suijq.github.io/agent-web-os-demo/

## 这是什么

`agent-web-os` 是一个 npm 库，让 agent 在用户浏览器标签页里获得一个完整的 Linux 式子环境：

| 层 | 实现 |
|---|---|
| 运行时 | `almostnode` —— 打进 WASM 的 Node.js v20 + npm 9.6.4 |
| Shell | `just-bash`（browser build），纯前端 bash，支持自定义命令 |
| Python | Pyodide 0.29.5 / CPython 3.13，懒加载 CDN，跑在隐藏的独立 iframe 里 |
| 文件系统 | `ObservableInMemoryFs` —— 每次读写删改都可订阅的内存 FS |
| 网络 | `server-bridge` + Service Worker，可在浏览器里起 vite dev server |
| 终端 UI | `xterm.js`（非内置，由使用方自行接 stdin/stdout） |

没有后端。所有执行都发生在你自己的浏览器标签页里。

## 体验

打开上面的在线地址，页面里的终端是真实可用的沙箱，可以敲：

```bash
node --version            # v20.0.0
python --version          # Python 3.13
ls /                      # bin dev home node_modules proc usr workspace
echo hello > /workspace/a.txt && cat /workspace/a.txt
```

内存 FS 的特点：**刷新页面即清空**。它不为持久化负责，持久化要由宿主应用接。

## 本仓库是什么

只有上游的 `website/` 目录（Vite + React 官网前端），从 npm 依赖 `agent-web-os@0.5.1`
打包，未修改功能逻辑，仅两处改动：

1. `vite.config.ts` 的 `base` 由 `'/'` 改为 `'/agent-web-os-demo/'`
   —— GitHub Pages 项目站点部署在子路径下，不改为绝对路径会整页白屏。
2. 新增 `.github/workflows/deploy-pages.yml`、`NOTICE.md` 与本 README。

## 本地开发

```bash
npm install
npm run dev      # vite
npm run build    # 产物在 dist/
npm run preview  # 预览 dist/
```

注意本环境 npm 默认 `global=true`（受 `NPM_CONFIG_GLOBAL` 与 `NPM_CONFIG_PREFIX` 影响），
依赖会装到 `/app/user-packages/node` 而不是项目内 `node_modules`，导致 `tsc`/`vite` 找不到。
本地跑要显式覆盖：

```bash
NPM_CONFIG_GLOBAL=false NPM_CONFIG_PREFIX= npm install --include=dev
```

## 许可

上游 MIT，详见 [NOTICE.md](./NOTICE.md)。
