# 中国名山徒步地图

一个面向徒步、登山与山岳文化爱好者的交互式地图网站。项目通过本地数据展示中国代表性山岳，并提供地图探索、条件筛选、海拔对比、路线信息和文化故事等内容。

## 在线访问

启用 GitHub Pages 后，站点地址为：

<https://wlj572831.github.io/shanji/>

首次部署前，请在仓库的 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。

## 主要功能

- 轻量 SVG 地形首页，以及按需加载的 CesiumJS 3D 地球
- 全国山岳地图、标记弹窗和组合筛选
- 山岳搜索、排序与卡片列表
- 山岳详情、徒步路线、风险提示和装备建议
- 山岳历史、诗词与人物典故
- 山岳海拔可视化对比

## 技术栈

- React 18、TypeScript、Vite
- Tailwind CSS
- React Router
- Leaflet / React Leaflet
- CesiumJS
- ESLint、GitHub Actions

## 本地开发

### 环境要求

- Node.js 18 或更高版本
- npm 9 或更高版本

### 启动项目

```bash
git clone git@github.com:wlj572831/shanji.git
cd shanji
npm ci
npm run dev
```

浏览器访问 <http://localhost:5173>。

### 可用命令

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run lint` | 执行 ESLint 检查 |
| `npm run build` | 类型检查并生成生产构建 |
| `npm run preview` | 本地预览生产构建 |
| `npm run check` | 依次执行 lint 和 build |

生产构建输出到 `dist/`。该目录是生成产物，不提交到 Git。

## 数据与目录

```text
shanji/
├─ public/                 # GeoJSON 与 Cesium 静态资源
├─ src/
│  ├─ components/         # 页面组件与地图组件
│  ├─ data/               # 山岳数据
│  ├─ lib/                # 数据读取与工具函数
│  ├─ pages/              # 路由页面
│  └─ types/              # TypeScript 类型
├─ .github/workflows/     # CI 与 GitHub Pages 自动部署
└─ docs/DEPLOYMENT.md     # 完整部署说明
```

主要山岳数据位于 `src/data/mountains.json`，类型定义位于 `src/types/mountain.ts`。后续接入数据库或 API 时，可保持 `Mountain` 类型稳定，并替换 `src/lib/mountains.ts` 中的数据来源。

## Cesium 资源说明

Cesium 仅在用户切换至 3D 地球时加载。当前版本使用本地 Natural Earth 纹理和椭球地球，不需要 Cesium ion token。

Cesium 静态资源位于 `public/cesium/`。应用根据 Vite 的 `BASE_URL` 自动设置资源根路径，因此既支持根域名部署，也支持 GitHub Pages 的 `/shanji/` 子路径部署。

## 部署

仓库内置 GitHub Pages 工作流：推送到 `main` 后，CI 通过即自动构建和发布。Nginx、Vercel、Netlify 等其他部署方式及 SPA 路由配置见 [部署文档](docs/DEPLOYMENT.md)。

## 参与开发

提交代码前请运行：

```bash
npm run check
```

分支、提交和 Pull Request 约定见 [贡献指南](CONTRIBUTING.md)。

## 数据与安全提示

- 山岳和路线内容仅供展示与行程研究，不替代当地管理部门公告或专业向导建议。
- 出发前应核实天气、道路开放状态、门票政策和救援信息。
- 当前仓库未配置任何密钥；请勿将 Cesium token 或其他凭据直接提交到代码中。

## 开源许可

项目暂未指定开源许可证。在作者明确添加许可证前，代码版权由仓库所有者保留。
