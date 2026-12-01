# Flutter Demo 独立运行资产盘点

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、入口、交互与生命周期](#jobs-toc-heading-2)
- [二、验证状态](#jobs-toc-heading-3)
- [Windows 运行终端的 URL 样式](#jobs-toc-heading-4)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

适用范围为 macOS Finder 与 Windows 文件资源管理器的 Flutter 项目及单个 Dart Demo 终端运行入口。核对日期为 2026-11-30。

## <span id="jobs-toc-heading-2" data-jobs-toc="v2">一、入口、交互与生命周期</span><!-- jobs-toc:heading-end -->

| 资产 | 当前行为 | 默认值、持久化与生命周期 | 源码位置 |
| --- | --- | --- | --- |
| 从终端运行 Flutter Demo | 右键工程内含 main 的单个 `.dart`，向上定位最近 Flutter 工程，运行时把所选文件作为 `-t` 传入。工程目录入口沿用工程默认入口。 | macOS 按工程、设备和 Dart 入口连接会话。Windows 按工程与 Dart 入口查找现有会话，每次新启动保存所选设备。运行时可用 `s` 停止会话。 | [macOS 运行器](<../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】RunFlutterProject.zsh/【MacOS】RunFlutterProject.zsh>) · [Windows 聚合运行器](../WindowsOS@Extension/【WindowsOS】JobsFlutterTools/Scripts/Actions/run/Scripts/Action.psm1) · [Windows 独立运行器](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/Scripts/Action.psm1) |
| 设备选择 | 真机和模拟器详情即使为空也显示「刷新设备」，重新扫描后留在当前列表。「新建模拟器…」保留在相应列表的末项。子菜单用 `←` 返回上一层，`Esc`／`Ctrl+C` 取消。 | 选择仅用于本轮。列表用可读名称显示，以本轮扫描返回的设备标识绑定目标。macOS 支持 iOS、Android、Harmony 虚拟设备，Windows 支持 Android、Harmony。 | [macOS 用法](../MacOS@Extension/【MacOS】JobsFlutterRunner/README.md#use) · [Windows 用法](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/README.md) |
| 终端运行项目标题 | 两端的独立及聚合运行入口都在工具说明和运行日志前醒目显示项目目录名，单独运行 Dart Demo 时额外显示入口文件名。 | 项目名按本轮解析结果生成。新建会话的日志以本轮项目为首行，旧会话保留原日志。 | [macOS 独立运行器](<../MacOS@Extension/【MacOS】JobsFlutterRunner/Scripts/【MacOS】RunFlutterProject.zsh/【MacOS】RunFlutterProject.zsh>) · [macOS 聚合运行器](<../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】RunFlutterProject.zsh/【MacOS】RunFlutterProject.zsh>) · [Windows 独立运行器](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/Scripts/Action.psm1) · [Windows 聚合运行器](../WindowsOS@Extension/【WindowsOS】JobsFlutterTools/Scripts/Actions/run/Scripts/Action.psm1) |
| 从运行菜单新建虚拟设备 | macOS 新建 iOS 模拟器时，最终 fzf 上方显示绿色机型和系统，默认停在「返回上一层」，按 `Esc` 或 `Ctrl+C` 取消，选择创建才新增实例。新实例就绪且所选平台复检通过后运行原工程和所选 Dart 入口。 | 虚拟设备留在平台管理器。Windows 的 Android 回执包含 AVD 名称及 serial，交接前复查 AVD 配置身份及 ADB 的实例名称。Harmony 使用本轮回执的 HDC ID。 | [macOS 随包创建器](../MacOS@Extension/【MacOS】JobsFlutterRunner/Scripts/SimulatorCreators/) · [Windows 随包创建器](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/Scripts/SimulatorCreators/) |
| 运行前体检 | 两端 fzf 均使用已校验的绝对路径。选择器依赖准备期间的 PATH 调整在完成后恢复。设备选定后复核所选平台。 | macOS 保留本轮 SDK 和工程指纹。Windows 在设备选择及必要依赖准备后重新体检。新建设备完成必需检查后直达运行，已有目标仍可选其它平台后台准备。 | [macOS 体检门禁](<../MacOS@Extension/【MacOS】JobsFlutterRunner/Scripts/【MacOS】Flutter运行前体检.zsh/【MacOS】Flutter运行前体检.zsh>) · [Windows 体检门禁](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/Scripts/RunPreflight.ps1/RunPreflight.ps1) |

## <span id="jobs-toc-heading-3" data-jobs-toc="v2">二、验证状态</span><!-- jobs-toc:heading-end -->

- 2026-11-30 macOS 独立及聚合运行器的定向回归通过 9 例、56 项断言，联合 App 内聚合运行器的工程及 Dart Demo 标题另通过 15 项断言。包含 Flutter、RN 及各随包副本的 iOS 确认通过真实 fzf 隔离测试，共 20 个场景，创建命令用夹具代替。旧模拟器测试对照基线的失败名单一致。Windows 两套 Flutter 夹具通过 340 项断言，另检查了两个入口的标题顺序及三个后台宿主源文件。Windows Explorer 仍待实机点击验收。
- 本机当前启用的 macOS 聚合 Flutter 宿主已定向更换两份脚本资源，逐字节核对、联合 App 深度签名和精确路径连续 60 秒登记均通过。独立宿主通过源码定向回归。
- macOS 复现了选择器修改 `PATH` 后触发的错误。独立与聚合入口修正后均通过体检回归，真实工程声明改动仍会被拦截。体检套件共 39 例、306 个断言。独立与聚合各通过 18 例菜单／创建回执和完整 13 例 Android 回归，另通过 24 例模拟器启动环境及 13 例 Flutter／模拟器安装编排回归。
- macOS 独立与聚合 App 均完成 Xcode 构建和严格签名验证，运行器及创建器资源与源码逐字节核对。当前 Finder 使用联合 App 内的 JobsFlutterTools，已定向更新 `run` 并核对实际登记路径、资源和签名。Flutter 功能配置摘要前后一致。
- 实测使用已安装包内的运行脚本，从终端实际按键选中新建 iPhone 18 Pro（iOS 27.2）。选完系统即创建并启动，Flutter 识别同一 UDID 后通过运行前体检，以 `-t` 启动原 `lib/demos/表格弹出菜单/弹出框@表格.dart`。Xcode 构建完成并收到 `app.started`，停止测试会话后收到 `app.stop`，退出码为 0。模拟器实例已保留。
- Windows 五套 PowerShell 定向测试共 556 个断言通过。包含独立与聚合 release 隔离复制、真实子 PowerShell 参数与回执，以及两份运行器分别验证新建 Android／Harmony 后将同一 Dart 文件交给精确设备、跳过其它平台的可选提示和 Android 端口复用拦截。补验 8 项真实 fzf 终端按键。Windows Explorer、Win32 后台宿主及真实 Android／Harmony 模拟器待 Windows 实机验证。
- 全量安装测试仍报告与 Flutter 无关的执行权限菜单名称和快捷入口管理器模板断言差异。macOS 和 Windows 部分旧模拟器测试在干净基线上也复现失败；以上数字为本轮通过的定向验证。
- 真机与模拟器详情的刷新通过 macOS、Windows 夹具。回归覆盖已显示设备后重新扫描、去除失效条目、添加新候选，以及把创建入口留在末行。macOS Finder 菜单标题与私有参数通道测试通过，联合 App 中的运行器、配置助手和 Android 设备列表资源已更新并核对。Windows Explorer 点击及真实设备刷新待实机验证。

## <span id="jobs-toc-heading-4" data-jobs-toc="v2">Windows 运行终端的 URL 样式</span><!-- jobs-toc:heading-end -->

Windows 独立运行器和聚合动作的终端展示器使用相同实现。链接保持 IPv6 方括号、查询串和成对括号，链接结束后恢复该行原有 ANSI 样式。空值 `NO_COLOR`、Sourcetree 与重定向输出使用纯文本，SDK 原始数据和日志保持原来路径。PowerShell 隔离回归共 142 条断言通过，Windows 原生 Explorer 点击和控制台表现待验。[展示入口与测试说明](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/Scripts/RunPreflight.ps1/RunDisplay.ps1/README.md)

<a id="🔚" href="#前言">返回首页</a>
