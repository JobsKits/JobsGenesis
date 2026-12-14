# Flutter 多平台体检资产盘点

2026-12-12。Finder 和 Explorer 的「Flutter 项目体检」保留版本查询与原生 Flutter 体检，另提供七个按目标平台命名的入口。每次检查一个项目、一个平台。

| 入口 | 检查与补齐范围 | 宿主或项目条件 |
| --- | --- | --- |
| 共用基础检查 | 核对 FVM 声明、链接指向的实际 Flutter、同源 Dart 和 Flutter doctor 的基础与网络结果。补齐可调用 SDK 管理器，公共缓存按需预热。下载源不可达时重测并保留失败结果。 | SDK 选择可能更新项目绑定和用户工具缓存。已存在的 Dart 可直接承载体检。 |
| Android | Android SDK、项目声明的编译平台与构建工具、Java、许可证、Flutter 引擎缓存 | 显示项目平台结构。需要接受的许可证交由工具本身询问。 |
| iOS | Xcode、首次启动状态、iOS SDK、项目所需 CocoaPods 与引擎缓存 | 需要 macOS 和完整 Xcode，安装及许可可能需要系统交互。 |
| Web | 浏览器可执行文件与 Web SDK 缓存 | 支持配置的 Chrome／Chromium，检查实际执行结果。 |
| macOS | Xcode、macOS SDK、项目所需 CocoaPods 与引擎缓存 | 需要 macOS。 |
| Windows | 架构匹配的 Visual Studio C++ 工具链、Windows SDK、CMake 和引擎缓存 | 需要 Windows。 |
| Linux | Clang、CMake、Ninja、pkg-config、GTK 3 开发包与引擎缓存 | 需要 Linux。在 Linux 上可从共享源码目录执行 `dart FlutterProjectTools.dart linux-doctor <项目目录>`。 |
| OpenHarmony | DevEco／CLT 选择、SDK 组件、Node、OHPM、Hvigor、HDC、Java、项目 FVM 的 HAP 构建能力、ohos 工程骨架与插件依赖清单 | 多套工具供本次选择。补齐保留已有平台文件；第三方原生插件缺少适配单列为项目待办。 |

### 交互与持久化

检查结果汇总后，脚本列出能补齐的失败项及其影响。回车开始补齐，其它输入或 EOF 跳过。补齐后重新读取工程 SDK 绑定并再次实际执行检查。仅有项目代码问题或宿主不适用时无安装提示。新发现的可补齐项可以单独确认，同一项在本次体检中最多尝试一次。

工具安装、SDK 缓存、经确认生成的平台目录和依赖文件按相应工具的规则持久化。对 Flutter 明确标记为 app、目标平台目录尚不存在的工程，通过项目 SDK 在临时目录生成模板，只发布所选平台的子目录。现有但不完整的平台目录保留并报告具体缺项。

已有项目专属鸿蒙工具链记录时，补齐并更新这份记录，保留主项目 FVM 绑定。普通修复的工具选择和用于复检的环境变量限于本次任务。首次升级只为此前启用原生体检的配置补入六个新入口，迁移后各项可独立开关。

### 验证记录

- macOS Release 构建通过。已部署到本机联合 App，深度严格签名校验和安装前后资源比对通过。运行中的 FinderSync 已加载新版，发布事务提交前后连续两次各 60 秒核对均注册到已安装路径。原有 57 个菜单选择按原顺序保留，新增 6 个。
- 共享体检及维护回归 18 项通过，涵盖回车补齐、跳过、输入结束、命令成功但复检仍失败、插件待办、缺失平台模板、鸿蒙独立 SDK 记录，以及 SDK 输出着色。使用实际安装包的 Dart 引擎另跑 6 项通过，安装包分派器已验证全部平台入口。
- macOS 管理面板相关新增测试通过 548 项断言，Windows 管理选择在 PowerShell 7 通过 175 项断言。Windows Explorer、Linux 原生工具包安装以及设备构建仍待对应宿主验收。
- macOS 完整安装测试另有三项既有失败，涉及快捷入口私有函数名、授权操作中文名称及旧面板的私库／升级入口差异。

### 源码入口

- [Finder 菜单](../MacOS@Extension/【MacOS】JobsFlutterTools/JobsFlutterToolsShared/FlutterToolsRequest/FlutterToolsRequest.swift) · [Explorer 菜单](../WindowsOS@Extension/【WindowsOS】JobsFlutterTools/Scripts/FlutterToolsMenu.h)
- [体检与复检](../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/FlutterProjectTools.dart) · [平台检查与修复](../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/PlatformDoctor.dart)
- [macOS 鸿蒙修复入口](../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】RunFlutterProject.zsh/【MacOS】RunFlutterProject.zsh) · [Windows 鸿蒙修复入口](../WindowsOS@Extension/【WindowsOS】JobsFlutterTools/Scripts/RepairHarmonyDoctor.ps1/RepairHarmonyDoctor.ps1)
