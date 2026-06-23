# ECNU Design School Website

华东师范大学设计学院数字档案网站，使用 Vite、React 和 TypeScript 构建。

## 本地运行

```bash
npm install
npm run dev
```

## 打包发布

```bash
npm run build
```

生产文件会生成到 `dist/`，这个目录不需要上传到 GitHub。

## 部署到 Netlify

把 GitHub 仓库连接到 Netlify 后，Netlify 会读取 `netlify.toml`：

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `22`

## 需要上传到 GitHub

- `src/`
- `public/`
- `index.html`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `vite.config.ts`
- `netlify.toml`
- `.gitignore`
- `README.md`
- `AGENTS.md`

## 不需要上传

- `node_modules/`
- `dist/`
- `.env` 或其他本地密钥文件
- `serve-dist.cjs`
- `*.bat`
- `.chrome-profile*/`
- `.edge-profile/`
- 日志、截图、临时文件
