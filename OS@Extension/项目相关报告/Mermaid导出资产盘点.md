# Mermaid 导出资产盘点

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、入口与数据流](#sources)
- [二、实现与验收](#status)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

2026-12-13 核对两端的入口和导出行为。直接渲染 Markdown 中的 Mermaid 图，图的边界取自图形本身，超长流程不依赖屏幕尺寸或滚动拼接。

## 一、<span id="sources">入口与数据流</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 入口 | 数据源 | 目标文件夹 |
| --- | --- | --- |
| Finder 或 Explorer 右键选中的 `.md` 文件 | 直接使用选中的文件，跳过数据源提问 | 可输入或拖入，回车使用系统桌面 |
| 系统桌面空白处右键 | 必须输入或拖入 Markdown 文件或目录，递归查找目录中的 `.md` | 同上 |
| 独立包双击启动 | 与桌面空白处右键相同 | 同上 |

一次导出只处理当次输入。跳过依赖、构建目录和符号链接，保留已有同名文件。格式默认 SVG，可选 PNG、PDF 或全部。PNG 默认 3 倍，可选 1 至 4 倍。背景默认浅色，可选深色或透明。工具缓存按用户保留，源文档和输出目录选择不持久化。

## 二、<span id="status">实现与验收</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 平台 | 功能位置 | 当前验证 |
| --- | --- | --- |
| MacOS | [Finder 功能包](<../MacOS@Extension/【MacOS】JobsMermaidExporter/README.md>) | 独立与联合菜单双架构构建、签名、菜单范围、单选和多选文件参数及过期请求回归通过。尚未安装到系统 Finder 点击验收。 |
| WindowsOS | [Explorer 功能包](<../WindowsOS@Extension/【WindowsOS】JobsMermaidExporter/README.md>) | PowerShell 隔离打包和菜单契约 50 项通过，十种语言通过。Windows 原生 CMD、PowerShell 5.1、Explorer 注册与右键显示待实机核对。 |

- 两端管理面板均登记 `mermaid-export`，也可从各自独立管理入口安装、更新和卸载。右键运行使用安装包内的资源，不要求保留源码目录。更新源码后须重新安装或更新菜单。卸载保留已导出图形和用户工具缓存。
- [Finder 匹配规则](<../MacOS@Extension/【MacOS】JobsMermaidExporter/Shared/MermaidTarget/MermaidTarget.swift>) 对单选及多选使用同一会话。Windows [注册计划](<../WindowsOS@Extension/【WindowsOS】JobsMermaidExporter/Scripts/PackageInstaller.psm1>) 仅面向当前用户的 `DesktopBackground` 与 `SystemFileAssociations\.md`，[文档动作](<../WindowsOS@Extension/【WindowsOS】JobsMermaidExporter/Scripts/Action.psm1>) 按文档分别打开终端。批量导出到同一目录可从桌面入口一次拖入多份文件。
- 两份随包导出器与 [MacOS 独立包](<../../JobsCommand@Others/Others@MacOS/【MacOS】导出Mermaid图.command/README.md>)、[WindowsOS 独立包](<../../JobsCommand@Others/Others@WindowsOS/【WindowsOS】导出Mermaid图.ps1/README.md>) 分别按文件比对。[自动化回归](<../../JobsCommand@Others/Tests/MermaidExporter.test.cjs>) 验证 Markdown 解析、路径、默认桌面、重名保留、异常隔离与长图渲染。
- 2026-12-13 在 MacOS 使用临时目录验证，54 张部署及反部署图全部导出。另用超过 5 万字符的测试图验证超长 PNG 和单页 PDF。两端随包启动器在同一台 Mac 上分别由 zsh 与 PowerShell 驱动，导出的样例 PNG 逐字节一致。Windows 全仓语言检查另遇既有 Flutter 升级条目缺译，未改动此条。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
