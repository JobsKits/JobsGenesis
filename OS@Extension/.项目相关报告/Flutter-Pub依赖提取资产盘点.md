# Flutter Pub 依赖提取资产盘点

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、入口与生命周期](#pub-export-entrypoints)
- [二、验证](#pub-export-verification)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：16（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

2026-11-28 核对 Finder 和文件资源管理器中普通 Pub 依赖提取、专用私库提取及独立功能入口。

## 一、<span id="pub-export-entrypoints">入口与生命周期</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 平台与入口 | 业务源码 | 行为 |
| --- | --- | --- |
| macOS Finder 的 Flutter 工具组，普通 Pub／专用私库提取 | [工具组提取脚本](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】ExtractFlutterDependencies.zsh/【MacOS】ExtractFlutterDependencies.zsh>) | 打开独立终端，确认后选输出父目录、提取范围及后续归档。专用私库入口固定范围。 |
| macOS 独立 Flutter 依赖提取 | [独立提取脚本](<../MacOS@Extension/【MacOS】提取 Flutter Pub 依赖/Scripts/【MacOS】ExtractFlutterDependencies.zsh/【MacOS】ExtractFlutterDependencies.zsh>) | 在可见终端内执行提取；回车选默认私库候选。 |
| Windows 文件资源管理器的 Flutter 工具组，普通 Pub／专用私库提取 | [工具组提取 worker](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/Actions/extract/Scripts/Action.psm1) | 确认后先选输出父目录，再选择范围。优先检查项目 FVM Dart，继续探测现有原生 Flutter／Dart SDK。提取完成后可选择 ZIP。 |
| Windows 独立 Flutter 依赖提取的既有安装 | [独立业务脚本](<../WindowsOS@Extension/【WindowsOS】提取 Flutter 第三方依赖/Scripts/Action.psm1>) | 范围默认私库候选，原先默认全部。新安装入口转交 Flutter 工具组，既有独立业务源码也支持 ZIP 流程。 |

输出父目录直接回车使用系统桌面。普通提取回车选择 Git、path、自建 Pub 源等私库候选，输入任意非空字符后回车选择全部。Dart 检查确认后读取当前项目已解析的依赖，生成带清单的独立目录和本轮日志。完成后回车打包 ZIP，非空保留目录。ZIP 通过完整目录校验后再次询问，回车保留源目录，非空才删除本轮提取目录。同名 ZIP、回执越界、校验失败和确认期间的文件变化都会保留源目录。

Windows 日志按运行写入功能安装目录的 `logs`。新归档保存在确认的输出父目录。选择及取消只作用于本轮，菜单开关继续由已有扩展管理配置控制。

## 二、<span id="pub-export-verification">验证</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

- 两份 Windows worker 通过 PowerShell 解析，提取归档函数一致。现有 [FlutterDependencyExtractor.Tests.ps1](../WindowsOS@Extension/Tests/FlutterDependencyExtractor.Tests.ps1/FlutterDependencyExtractor.Tests.ps1) 通过 48 条隔离断言，含私库默认、完整回执、特殊路径、隐藏文件、空目录、同名 ZIP、变化保护及明确删除分支。
- 实际 Windows PowerShell 5.1、资源管理器启动、已安装包更新及真项目的 Dart 运行待验。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
