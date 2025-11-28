# 数据管理与查询系统

一个功能完整的数据管理与查询系统，包含管理后台、用户查询和二维码生成功能。

## 主要功能

### 数据管理后台
- 提供表单界面，用于输入统计数据，包括：人的姓名、个性化寄语和照片上传
- 实现数据的存储功能，确保信息安全且可检索
- 支持数据的增删改查操作
- 提供数据统计和搜索功能

### 用户查询功能
- 生成唯一的二维码，用户通过扫描访问查询页面
- 查询页面提供姓名输入框，用户输入后可显示对应存储的寄语和照片
- 支持响应式设计，适配手机和桌面端

## 技术栈

- **前端框架**: React 18+
- **语言**: TypeScript
- **路由**: React Router
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **图标**: Font Awesome
- **通知**: Sonner
- **二维码生成**: qrcode.react
- **构建工具**: Vite
- **数据存储**: LocalStorage

## 安装和运行

### 前提条件
- Node.js (v16.0+)
- npm, pnpm 或 yarn

### 安装依赖
```bash
# 使用pnpm（推荐）
pnpm install

# 或使用npm
npm install

# 或使用yarn
yarn install
```

### 开发模式运行
```bash
# 使用pnpm（推荐）
pnpm dev

# 或使用npm
npm run dev

# 或使用yarn
yarn dev
```

### 构建生产版本
```bash
# 使用pnpm（推荐）
pnpm build

# 或使用npm
npm run build

# 或使用yarn
yarn build
```

## 管理员账号

- 用户名: admin
- 密码: admin

## 项目结构

```
├── .gitignore
├── README.md
├── index.html
├── package.json
├── pnpm-lock.yaml
├── postcss.config.js
├── src
│   ├── App.tsx             # 应用入口和路由配置
│   ├── components          # 通用组件
│   │   ├── Empty.tsx       # 空状态组件
│   │   ├── ProtectedRoute.tsx # 保护路由组件
│   │   ├── UserDataForm.tsx # 用户数据表单组件
│   │   └── UserList.tsx    # 用户数据列表组件
│   ├── contexts            # React上下文
│   │   └── authContext.ts  # 认证上下文
│   ├── hooks               # 自定义钩子
│   │   ├── useTheme.ts     # 主题切换钩子
│   │   └── useUserData.ts  # 用户数据管理钩子
│   ├── index.css           # 全局样式
│   ├── lib                 # 工具函数
│   │   └── utils.ts        # 实用工具函数
│   ├── main.tsx            # 应用渲染入口
│   ├── pages               # 页面组件
│   │   ├── AdminPage.tsx   # 管理员页面
│   │   ├── Home.tsx        # 首页
│   │   ├── LoginPage.tsx   # 登录页面
│   │   ├── QRCodePage.tsx  # 二维码页面
│   │   └── QueryPage.tsx   # 查询页面
│   ├── types               # 类型定义
│   │   └── index.ts        # 共享类型定义
│   └── vite-env.d.ts       # Vite环境类型声明
├── tailwind.config.js      # Tailwind配置
├── tsconfig.json           # TypeScript配置
└── vite.config.ts          # Vite配置
```

## 使用说明

### 管理员操作流程
1. 访问 `/login` 页面，使用管理员账号登录
2. 登录成功后进入 `/admin` 管理后台
3. 在管理后台可以添加、编辑、删除用户数据
4. 点击"查看二维码"按钮获取用户查询页面的二维码

### 用户查询流程
1. 扫描二维码或直接访问 `/query` 页面
2. 在查询页面输入姓名
3. 系统将显示对应的个性化寄语和照片（如果有）

## 部署指南

### Vercel 部署
1. 登录 [Vercel](https://vercel.com/)
2. 点击 "New Project"
3. 导入您的 Git 仓库
4. 配置项目设置（保持默认设置即可）
5. 点击 "Deploy" 开始部署

### Netlify 部署
1. 登录 [Netlify](https://www.netlify.com/)
2. 点击 "Add new site" -> "Import an existing project"
3. 连接您的 Git 仓库
4. 配置构建命令：`npm run build` 或 `pnpm build`
5. 配置发布目录：`dist`
6. 点击 "Deploy site" 开始部署

### GitHub Pages 部署
1. 修改 `vite.config.ts` 添加 base 路径配置
2. 构建项目：`npm run build` 或 `pnpm build`
3. 将 `dist` 目录内容推送到 GitHub Pages 分支

## 数据安全

- 系统使用 LocalStorage 进行数据存储，所有数据仅保存在浏览器本地
- 管理员登录采用简单的前端验证，适合演示环境使用
- 实际生产环境中建议使用后端API进行用户认证和数据存储

## 浏览器兼容性

- Chrome (推荐)
- Firefox
- Safari
- Edge

## License

MIT