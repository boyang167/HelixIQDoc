---
number: 16
title: "附录"
slug: "16-appendix"
icon: "⊞"
description: "路由索引、状态枚举与需要管理员确认的提示。"
---

## 16.1 路由索引

常用入口可对照当前界面。登录后默认进入工作台；平台运营使用独立布局。

![工作台入口](/guide-images/02-overview.png)

*工作台 `/overview` 是登录后的默认落点，侧栏可进入项目、分子、任务、工作流、算法、报告和审核。*

![运营概览入口](/guide-images/31-operations.png)

*平台运营 `/operations` 使用独立导航，默认不读取项目科学数据。*

| 路径 | 页面 |
| --- | --- |
| `/login` | 登录 |
| `/overview` | 工作台 |
| `/projects`、`/projects/new`、`/projects/<ID>` | 项目列表、新建、详情 |
| `/projects/<ID>/members` | 项目成员 |
| `/projects/<ID>/settings/workflows` | 分析与工作流设置 |
| `/projects/<ID>/molecules/new` | 项目内新建分子 |
| `/molecules`、`/molecules/new`、`/molecules/<ID>` | 分子库、添加、详情 |
| `/molecules/<ID>/versions/new` | 追加版本 |
| `/molecules/<ID>/versions/<VID>` | 版本页 |
| `/molecules/samples/<样本ID>` | 参考样本视图 |
| `/analysis` | 任务中心 |
| `/analysis-runs/<ID>` | 运行工作台 |
| `/analysis-runs/<ID>/sequence` | 序列探索 |
| `/analysis-runs/<ID>/structure` | 结构与拓扑 |
| `/analysis-runs/<ID>/developability` | 可开发性 |
| `/analysis-runs/<ID>/evidence` | 知识与证据 |
| `/analysis-runs/<ID>/reports` | 运行报告 |
| `/workflows`、`/workflows/new` | 工作流库、新建 |
| `/workflows/<ID>`、`/workflows/<ID>/edit` | 详情、编辑草稿 |
| `/workflows/work`、`/workflows/governance` | 我的工作、审批与审计 |
| `/workflow-runs/<ID>` | 工作流运行 |
| `/workflow-batches/<ID>` | 批次详情 |
| `/modules` | 算法中心 |
| `/reports`、`/reports/<ID>`、`/reports/compare` | 报告中心、阅读、比较 |
| `/reviews` | 审核与复核 |
| `/engineering` | 分子工程，规划中 |
| `/quality` | 质量中心首页 |
| `/quality/registry`、`/quality/registry/<ID>` | 样本管理、样本详情 |
| `/quality/datasets`、`/quality/datasets/new`、`/quality/datasets/<ID>` | 评测数据集 |
| `/quality/reviews` | 参考审核（演示） |
| `/quality/assessments`、`/quality/benchmarks` | 评估与评测运行（演示） |
| `/quality/comparisons/...`、`/quality/releases/...` | 版本对比、发布检查（演示） |
| `/trust/algorithms` | 已交付报告（演示） |
| `/quality/audit` | 来源与审计（原型事件） |
| `/settings`、`/settings/profile` | 工作区设置、个人信息 |
| `/settings/workspaces`、`/settings/workspaces/new` | 工作区列表、新建 |
| `/settings/workspaces/<ID>` | 工作区资料与成员 |
| `/operations` | 运营概览 |
| `/operations/users`、`/operations/workspaces` | 用户、工作区 |
| `/operations/grants`、`/operations/audit` | 查阅授权、审计 |

## 16.2 运行状态

| 代码 | 界面 |
| --- | --- |
| `queued` | 排队中 |
| `running` | 运行中 |
| `succeeded` | 已完成 |
| `partial` | 部分完成 |
| `failed` | 失败 |
| `cancelled` | 已取消 |

## 16.3 模块状态

| 代码 | 界面 |
| --- | --- |
| `success` | 已完成 |
| `partial_success` | 部分完成 |
| `skipped` | 未运行 / 已跳过 |
| `not_applicable` | 不适用 |
| `failed` | 失败 |

工作台目录还可能显示：有输出、未启用、规划中、运行中、无记录。

## 16.4 样本与数据集状态

| 对象 | 状态 |
| --- | --- |
| 样本 | 草稿、待审核、已核验、已驳回 |
| 样本核验标记 | 待核验、已核验、已驳回 |
| 数据集 | 草案、已校验、已冻结 |
| 数据集证据 | 已核验、部分覆盖、待核验、未知、不适用、已驳回 |

## 16.5 角色速查

| 范围 | 角色 | 关键限制 |
| --- | --- | --- |
| 项目 | 管理员 | 可管理成员 |
| 项目 | 科学家 | 不能管理成员 |
| 项目 | 评审人 | 不能发起分析 |
| 工作区 | 管理员 | 可进入质量中心 |
| 工作区 | 成员 | 不能进入质量中心 |
| 平台 | 运营者 | 默认不读取项目科学数据 |

## 16.6 本地开发速查

| 项目 | 值 |
| --- | --- |
| 前端 | http://localhost:3001 |
| 部署前端 | `http://<主机>:3000` |
| 种子账号 | `admin` / `123456` |
| 种子工作区 | `INTERNAL` / 内部研发 |
| 种子项目 | `LOCAL` |
| 会话时长 | 12 小时 |

## 16.7 需要管理员确认的提示

| 提示 | 找谁 |
| --- | --- |
| 没有可访问的项目 | 项目管理员 |
| 当前项目暂无可用工作流 | 项目管理员 |
| 进不了质量中心 | 工作区管理员 |
| 没有工作区 | 平台运营者 |
| 忘记密码或账号停用 | 平台运营者 |
| 运行长时间排队 | 部署管理员，检查 Worker |
| 报告摘要校验失败 | 部署管理员，检查产物存储 |
| 接口格式不匹配或需要迁移 | 部署管理员，确认 API、迁移并重启 |

## 16.8 引用结果的最小信息

对外给出一个数时，至少同时提供：分子版本、运行 ID、方法、单位、适用条件和限制。缺少其中任何一项，这份结果都还不能单独作为复核依据。

## 16.9 曲妥珠单抗核对值

| 项目 | 预期 |
| --- | --- |
| 重链长度 | 450 |
| 轻链长度 | 214 |
| 拷贝数 | 各 2 |
| 恒定区 | IgG1 与 κ |
| 装配二硫键 | 16 |
| 未糖基化理论平均分子量 | 约 145.36 kDa |

这些值用于核对相同输入下的计算是否一致，不代替实测。
