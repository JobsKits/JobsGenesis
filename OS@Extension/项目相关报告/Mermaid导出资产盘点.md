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

2026-12-14 核对两端的入口和导出行为。直接渲染 Markdown 中的 Mermaid 图，图的边界取自图形本身，超长流程不依赖屏幕尺寸或滚动拼接。

## 一、<span id="sources">入口与数据流</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 入口 | 数据源 | 目标文件夹 |
| --- | --- | --- |
| Finder 或 Explorer 右键选中的 `.md` 文件 | 直接使用选中的文件，跳过数据源提问 | 可输入或拖入，回车使用系统桌面 |
| 系统桌面空白处右键 | 必须输入或拖入 Markdown 文件或目录，递归查找目录中的 `.md` | 同上 |
| 独立包双击启动 | 与桌面空白处右键相同 | 同上 |

两端启动器检查依赖后，用 Node.js 运行各自的 [MacOS 导出核心](<../MacOS@Extension/【MacOS】导出 Mermaid 图/Scripts/【MacOS】导出Mermaid图.command/export.cjs>) 或 [WindowsOS 导出核心](<../WindowsOS@Extension/【WindowsOS】导出 Mermaid 图/Scripts/【WindowsOS】导出Mermaid图.ps1/export.cjs>)。两份 `export.cjs` 均负责路径校验、提取代码块、本地浏览器渲染及写入文件。

- `readBatch` 在交互时反复询问来源。空回车、全空白、引号未闭合、任一指定路径无效或整批没有可导出的图，均提示原因并重问。多选时重新输入整组。目录内个别文件或图出错时，仍可处理其余图。
- `askOutput` 检查输出目录或最近的已有上级。目录不可用时保留已扫描的图，只重问输出目录。`configure` 在确认后创建目录，创建失败时保留格式、倍率和主题，改选目录后重新确认。Ctrl+C 或输入流结束可停止，批量模式不等待键盘输入。
- `exportFiles` 按一次运行中成功写入的文件数决定保存位置。一个文件直接保存到所选目录，两个及以上文件统一放进一个新建的 `Mermaid 导出` 子文件夹。一张图选全部格式会产生三个文件。若部分失败后只剩一个文件，将它单独保存到所选目录并清理空的分组目录。全部渲染失败不创建分组。`createUnique` 遇到同名目录或文件会依次追加 `-2`、`-3`，不覆盖也不混入旧批次。

一次导出只处理当次输入。跳过依赖、构建目录和符号链接，保留已有同名文件。格式默认 SVG，可选 PNG、PDF 或全部。PNG 默认 3 倍，可选 1 至 4 倍。背景默认浅色，可选深色或透明。工具缓存按用户保留，源文档和输出目录选择不持久化。

## 二、<span id="status">实现与验收</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 平台 | 功能位置 | 当前验证 |
| --- | --- | --- |
| MacOS | [Finder 功能包](<../MacOS@Extension/【MacOS】导出 Mermaid 图/README.md>) | 菜单范围、单选、多选与过期请求回归通过。已在本机单项更新，宿主及联合 App 验签通过，登记连续稳定 60 秒。Finder 未重启，其余 19 个组件文件校验值不变。此前实点访达「桌面」目录背景菜单已确认启动安装目录中的 `export.cjs --interactive`。本次分组验证直接运行已安装脚本。 |
| WindowsOS | [Explorer 功能包](<../WindowsOS@Extension/【WindowsOS】导出 Mermaid 图/README.md>) | PowerShell 隔离打包和菜单契约 50 项通过，十种语言通过。Windows 原生 CMD、PowerShell 5.1、Explorer 注册与右键显示待实机核对。 |

- 两端管理面板均登记 `mermaid-export`，也可从各自独立管理入口安装、更新和卸载。右键运行使用安装包内的资源，不要求保留源码目录。更新源码后须重新安装或更新菜单。卸载保留已导出图形和用户工具缓存。
- [Finder 匹配规则](<../MacOS@Extension/【MacOS】导出 Mermaid 图/Shared/MermaidTarget/MermaidTarget.swift>) 对单选及多选使用同一会话。Windows [注册计划](<../WindowsOS@Extension/【WindowsOS】导出 Mermaid 图/Scripts/PackageInstaller.psm1>) 仅面向当前用户的 `DesktopBackground` 与 `SystemFileAssociations\.md`，[文档动作](<../WindowsOS@Extension/【WindowsOS】导出 Mermaid 图/Scripts/Action.psm1>) 按文档分别打开终端。批量导出到同一目录可从桌面入口一次拖入多份文件。
- 两端随包资源与 [MacOS 独立包](<../../JobsCommand@Others/Others@MacOS/【MacOS】导出Mermaid图.command/README.md>)、[WindowsOS 独立包](<../../JobsCommand@Others/Others@WindowsOS/【WindowsOS】导出Mermaid图.ps1/README.md>) 分别按文件比对，四份源码和本机已安装的 `export.cjs` 逐字节一致。[自动化回归](<../../JobsCommand@Others/Tests/MermaidExporter.test.cjs>) 12 项通过，覆盖单文件、多图、单图多格式、部分及全部失败、连续错误、失效预选路径、默认桌面、取消、批量模式、重名保护与长图渲染。macOS 伪终端中，已安装的 zsh 入口和 PowerShell 随包入口在连续五次无效输入后均接受正确来源，随后纠正两次无效输出路径并生成内容一致的 SVG。另验证了确认时目录被文件占用后改选目录并再次确认。
- 2026-12-14 在 macOS 临时目录用 `JobsIM/README.md` 导出 3 倍透明 PNG。已装版和独立脚本都将 11 份文件保存在一个 `Mermaid 导出` 子文件夹，PowerShell 再次导出到独立脚本的目标目录时创建了 `Mermaid 导出-2`。三批 PNG 逐文件内容一致，源文档摘要未变。单个 SVG 直接保存在所选目录。
- 2026-12-13 在 MacOS 使用临时目录验证，54 张部署及反部署图全部导出。另用超过 5 万字符的测试图验证超长 PNG 和单页 PDF。两端随包启动器在同一台 Mac 上分别由 zsh 与 PowerShell 驱动，导出的样例 PNG 逐字节一致。Windows 全仓语言检查另遇既有 Flutter 升级条目缺译，未改动此条。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
