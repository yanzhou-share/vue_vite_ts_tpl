# Vue Vite TypeScript Template

基于 Vue 3 + TypeScript + Vite + Element Plus 的企业级项目模板。

## 技术栈

- **框架**: Vue 3.5.x + `<script setup>` + Composition API
- **语言**: TypeScript 5.x
- **构建**: Vite 6.x
- **UI**: Element Plus 2.9.x
- **样式**: SCSS + Tailwind CSS 3.x
- **状态管理**: Pinia 2.x + pinia-plugin-persistedstate
- **路由**: Vue Router 4.x
- **请求**: Axios 1.x

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发环境

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## Docker 部署

### 构建镜像

```bash
docker build -t vue-app .
```

### 运行容器

```bash
docker run -d -p 8080:80 --name vue-app vue-app
```

访问 http://localhost:8080

## 项目结构

```
src/
├── api/              # 接口请求
├── assets/           # 静态资源
│   ├── images/
│   └── styles/
├── components/       # 公共组件
├── composables/      # 组合式函数
├── layouts/          # 布局组件
├── router/           # 路由配置
├── stores/           # Pinia 状态
├── types/            # TypeScript 类型
├── utils/            # 工具函数
├── views/            # 页面视图
├── App.vue
└── main.ts
```

## 开发规范

- 文件命名: `kebab-case` (如 `user-login.vue`)
- 组件语法: `<script setup lang="ts">`
- 样式: SCSS + Tailwind CSS
- 状态管理: Pinia + 持久化插件
- 图标: @element-plus/icons-vue

## License

MIT
