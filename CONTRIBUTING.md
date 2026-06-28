# 贡献指南

感谢参与中国名山徒步地图的建设。

## 开发流程

1. 从 `main` 创建功能分支，例如 `feat/mountain-search` 或 `fix/map-marker`。
2. 使用 `npm ci` 安装锁定版本的依赖。
3. 完成改动后运行 `npm run check`。
4. 提交 Pull Request，并说明改动目的、用户影响和验证方式。

## 提交约定

建议使用简洁的 Conventional Commits 风格：

```text
feat: add province filter
fix: correct Cesium asset path
docs: improve deployment guide
```

请勿提交 `node_modules/`、`dist/`、编辑器缓存、访问令牌或其他敏感信息。

## 数据贡献

修改山岳数据时，请保持 `src/types/mountain.ts` 定义的字段结构，并尽量核对山名、坐标、海拔和路线风险信息。具有时效性的开放状态和票务信息不应写成永久事实。
