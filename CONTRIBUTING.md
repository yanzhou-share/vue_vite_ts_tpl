# 贡献指南

感谢您对本项目的关注！以下是参与贡献的流程。

## GitFlow 分支策略

### 分支类型

| 分支 | 命名规范 | 说明 |
|------|----------|------|
| `main` | main | 生产环境分支，始终保持稳定 |
| `develop` | develop | 开发主分支，集成所有新功能 |
| `feature` | feature/xxx | 功能开发分支 |
| `release` | release/x.x.x | 发布准备分支 |
| `hotfix` | hotfix/xxx | 紧急修复分支 |

### 工作流程

#### 1. 功能开发

```bash
# 从 develop 创建功能分支
git checkout develop
git pull origin develop
git checkout -b feature/user-login

# 开发完成后
git add .
git commit -m "feat: 添加用户登录功能"

# 推送并创建 PR
git push origin feature/user-login
```

#### 2. 发布流程

```bash
# 从 develop 创建发布分支
git checkout develop
git checkout -b release/1.0.0

# 版本号修改等准备工作
git add .
git commit -m "chore: bump version to 1.0.0"

# 合并到 main 和 develop
git checkout main
git merge --no-ff release/1.0.0
git tag -a v1.0.0 -m "Release 1.0.0"

git checkout develop
git merge --no-ff release/1.0.0

# 删除发布分支
git branch -d release/1.0.0
```

#### 3. 紧急修复

```bash
# 从 main 创建 hotfix 分支
git checkout main
git checkout -b hotfix/fix-login-bug

# 修复完成后
git add .
git commit -m "fix: 修复登录异常问题"

# 合并到 main 和 develop
git checkout main
git merge --no-ff hotfix/fix-login-bug
git tag -a v1.0.1 -m "Hotfix 1.0.1"

git checkout develop
git merge --no-ff hotfix/fix-login-bug

# 删除 hotfix 分支
git branch -d hotfix/fix-login-bug
```

## Commit 规范

### 格式

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Type 类型

| 类型 | 说明 |
|------|------|
| feat | 新功能 |
| fix | Bug 修复 |
| docs | 文档更新 |
| style | 代码格式（不影响功能） |
| refactor | 重构 |
| perf | 性能优化 |
| test | 测试 |
| chore | 构建/工具变更 |

### 示例

```
feat(auth): 添加用户登录功能

- 实现用户名密码登录
- 添加记住密码选项
- 集成 JWT Token

Closes #123
```

## 提交 PR

1. 确保代码通过 lint 检查
2. 确保 TypeScript 类型检查通过
3. 确保构建成功
4. 填写 PR 模板中的所有必要信息
5. 请求至少一位团队成员 Review

## 代码审查

- 至少需要 1 个 Approve
- 所有 CI 检查必须通过
- 解决所有 Review 意见后方可合并

## 版本号规范

遵循 [Semantic Versioning](https://semver.org/):

- **MAJOR**: 不兼容的 API 变更
- **MINOR**: 向后兼容的功能新增
- **PATCH**: 向后兼容的问题修复
