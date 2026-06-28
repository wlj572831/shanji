# 部署指南

本项目是 Vite 构建的静态单页应用（SPA）。生产部署需要发布 `dist/` 的全部内容，并将未知路由回退到 `index.html`。

## GitHub Pages（推荐）

仓库包含 `.github/workflows/deploy-pages.yml`，会在 `main` 分支更新时自动部署。

首次使用：

1. 打开 GitHub 仓库的 **Settings → Pages**。
2. 在 **Build and deployment** 中将 **Source** 设为 **GitHub Actions**。
3. 推送代码到 `main`，或在 **Actions → Deploy to GitHub Pages** 中手动运行工作流。
4. 等待工作流完成后访问 <https://wlj572831.github.io/shanji/>。

工作流使用 `/shanji/` 作为 Vite 基础路径，并生成 `404.html` 作为 GitHub Pages 的 SPA 路由回退页。

如果仓库将来改名，需要同步修改工作流构建命令中的 `--base=/shanji/`。

## 本地生产构建

```bash
npm ci
npm run check
npm run preview
```

默认构建面向域名根路径。部署在子路径时指定 `base`：

```bash
npm run build -- --base=/your-subpath/
```

## Nginx

先执行 `npm run build`，再将 `dist/` 上传到站点目录。示例配置：

```nginx
server {
  listen 80;
  server_name example.com;
  root /var/www/shanji/dist;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  location ~* \.(js|css|png|jpg|jpeg|gif|svg|webp|wasm)$ {
    expires 7d;
    add_header Cache-Control "public, max-age=604800";
    try_files $uri =404;
  }
}
```

修改配置后运行 `nginx -t`，确认无误再重新加载 Nginx。

## Vercel

1. 导入 GitHub 仓库。
2. Framework Preset 选择 **Vite**。
3. Build Command 使用 `npm run build`。
4. Output Directory 使用 `dist`。
5. 添加 `vercel.json` 或在平台中配置所有未知路径回退到 `/index.html`。

可用的 `vercel.json` 示例：

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

## Netlify

构建命令填写 `npm run build`，发布目录填写 `dist`。在发布目录中加入以下 `_redirects` 规则：

```text
/* /index.html 200
```

## 验收清单

- 首页、地图页、列表页和详情页均可直接访问及刷新
- 浏览器控制台没有 404 或 JavaScript 错误
- `/cesium/` 下的 worker、纹理和 WASM 文件可正常加载
- 3D 地球、筛选、搜索和路由跳转工作正常
- 移动端页面没有明显横向滚动或控件遮挡
