# 原生 iOS 开发辅助工具资产盘点

![Jobs出品，必属精品](https://picsum.photos/1500/400)

[toc]

---

## 🔥 <span id="前言">前言</span>

覆盖 MacOS [**Finder**](https://support.apple.com/zh-cn/102339) 的原生 iOS 项目工具，支持 <u>[**Swift**](https://www.swift.org/)</u>、[**Objective-C**](https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/Introduction/Introduction.html) 和 [**SwiftUI**](https://developer.apple.com/xcode/swiftui/) 工程。该 [**Xcode**](https://developer.apple.com/xcode/) 菜单仅在 MacOS 发布。

## 一、<span id="actions">入口、行为与状态</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

在 Finder 对工程文件夹右键，或对文件夹内部空白处、对应的侧边栏收藏右键。入口为「iOS 开发辅助工具」。菜单与实际执行前复核目标；清理、新建模拟器、运行与打包要求同层 `.xcodeproj` 中声明 iPhone SDK。运行和打包可使用对应的 `.xcworkspace`。

| 菜单 | 执行行为 | 默认与影响 |
| --- | --- | --- |
| Pod Install | 将工作目录切到所选工程，向 [**Terminal**](https://support.apple.com/guide/terminal/welcome/mac) 交互 Shell 发送 `pod install`。 | 直接使用同层 `Podfile` 与工程配置，保留依赖工具原有交互。 |
| Pod Update | 在所选工程执行 [**CocoaPods**](https://cocoapods.org/) 的 `pod update`。 | 可更新工程依赖和锁文件，保留旧脚本的 Rosetta 分支与可选 workspace 桌面快捷方式。 |
| 清理 iOS/Xcode 构建产物 | 预览本工程的 `build/`、`DerivedData/` 和归属明确的默认 DerivedData `Build/` 候选。精确输入 `CLEAN` 才执行。 | 默认保留。项目源码、Pods、锁文件、其它工程的产物均在保护范围内。 |
| 新建 iOS 模拟器 | 选择兼容机型和本地运行时，在终端确认后创建并启动。原生 iOS 的直接新建、运行及打包流程均从 fzf 候选省去「取消本轮」。 | 按 Esc 或 Ctrl+C 取消，子层按左方向键返回。确认页默认选中返回。新模拟器由本机 Xcode 管理，保留供后续使用。 |
| 从终端运行 iOS 项目 | [**fzf**](https://github.com/junegunn/fzf) 只列主工程可运行的 iOS App Scheme，过滤 Pods、测试和扩展。选择一台真机、已有模拟器或新建模拟器后，用已选 Xcode 容器构建、安装、启动。 | 保留手动选择和取消。没有可运行 App Scheme 时提示并结束。项目和设备选择仅本轮有效，模拟器和已安装应用留在所选设备上。 |
| 打包 iOS 项目 | 与运行入口共用主工程 App Scheme 筛选。通过健康体检后的 fzf 选择具体设备。真机导出签名 `.ipa`，模拟器生成 `.app.zip`。 | 默认真机，无可用真机时选模拟器。输入或拖入输出目录，直接回车选择系统桌面。本次结果独立保存，后续操作重新选择。 |

十四项 JobsIOSTools 功能均可在总管理面板独立勾选。安装后启用状态保存在当前用户应用支持目录的 `JobsIOSTools/EnabledFeatures.txt`。安装或卸载只调整菜单，移除本包最后一项才移除共享宿主。真机证书、工程签名配置与应用删除由原生工具及设备管理。

## 二、<span id="code">源码与运行链路</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 层 | 源码与职责 |
| --- | --- |
| 管理面板 | [选择器](../MacOS@Extension/Scripts/SelectFinderExtensionFeatures.swift)列出功能标识。[总管理器](../MacOS@Extension/Scripts/【MacOS】ManageFinderExtensions.zsh/【MacOS】ManageFinderExtensions.zsh)将同包勾选合成一次构建和登记。 |
| Finder 菜单 | [FinderSync.swift](../MacOS@Extension/【MacOS】JobsIOSTools/JobsIOSToolsFinderSync/FinderSync.swift)、[工程资格检查](../MacOS@Extension/【MacOS】JobsIOSTools/JobsIOSToolsShared/IOSProjectValidator/IOSProjectValidator.swift)与[动作标识](../MacOS@Extension/【MacOS】JobsIOSTools/JobsIOSToolsShared/IOSToolsRequest/IOSToolsRequest.swift)。 |
| 宿主与 Terminal | [启动器](../MacOS@Extension/【MacOS】JobsIOSTools/JobsIOSTools/IOSToolsLauncher/IOSToolsLauncher.swift)以安全引用传递目标。[分发器](../MacOS@Extension/【MacOS】JobsIOSTools/Scripts/Tools/【MacOS】DispatchIOSTools.zsh/【MacOS】DispatchIOSTools.zsh)校验动作、目录和随包资源。 |
| 原生工程工具 | [工程选择与 App 定位](../MacOS@Extension/【MacOS】JobsIOSTools/Scripts/Tools/JobsIOSProject.zsh/README.md)、[设备与运行](../MacOS@Extension/【MacOS】JobsIOSTools/Scripts/Tools/JobsIOSDevices.zsh/README.md)、[导出打包](../MacOS@Extension/【MacOS】JobsIOSTools/Scripts/Tools/JobsIOSPackaging.zsh/README.md)和[模拟器创建](../MacOS@Extension/【MacOS】JobsIOSTools/Scripts/Tools/【MacOS】CreateIOSSimulator.zsh/README.md)。 |

[Xcode 工程及安装入口](../MacOS@Extension/【MacOS】JobsIOSTools/README.md)负责构建宿主 App、扩展与随包资源。终端从已安装资源派发，后续设备与签名准备由 Xcode 工具链处理。

## 三、<span id="verification">验证状态</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

- 2026-12-02，已安装脚本使用真实 fzf 验证机型、系统和确认三层，左键返回机型，Esc 和 Ctrl+C 可退出，验证前后实际模拟器标识集合一致。直接新建也通过取消检查。双端约定见[终端选择器资产盘点](./终端选择器资产盘点.md)。
- 2026-12-02，Xcode 27.2 在 Swift UIKit 示例的 Workspace 返回 277 个可见 Scheme。用已安装终端分发器运行，fzf 显示 `1/1`，仅有 `JobsSwiftBaseConfigDemo`，按 Esc 退出码为 130。已比对安装资源与源码，联合 App 严格验签通过，十四项 iOS 功能继续启用，PlugInKit 登记指向已安装扩展。本轮图形自动化无法取得 Finder 窗口，右键点击链路待实屏复核。
- Scheme 回归覆盖别名、同名自动 Scheme、排除 Pods／测试／扩展、选中后保留 Workspace、取消及零候选。JobsIOSTools 整套回归通过 12 项测试。
- 分发器与四个随包脚本通过 zsh 语法检查。三个原生动作在 Jobs 的 Swift UIKit、SwiftUI、Objective-C 基础工程目录分别通过 `--plan`，共九项。Windows 菜单与管理源码中未登记这三个动作。
- 安装映射通过 13 项测试及 48 条断言。总管理面板选择检查通过 8 条断言，内嵌翻译目录通过 8263 条断言。Xcode 27.2 隔离构建与 App 深度严格验签通过。
- 通过正式总管理器把三个动作安装到「应用程序」中的联合 App，原有十一项启用记录合并为十四项。四份新工具资源与源码逐字节一致，内层 JobsIOSTools 和联合 App 深度严格验签通过。Finder 刷新后，JobsIOSTools 与 arm64／x86_64 通用 JobsOrderedFinderMenu 在实际安装路径精确启用，PlugInKit 登记连续稳定 60 秒。
- 已从实际 Finder 打开 Swift UIKit 工程右键，确认六项所需动作。Objective-C 和 SwiftUI 工程已核对分组、运行与打包入口。Flutter 根目录的菜单未出现原生 iOS 入口。
- 在 Xcode 27.2，以临时 Objective-C 工程针对现有 iOS 27.2 模拟器的实际 UUID 构建，生成完整的 `.app.zip`。仅设备选择使用替身。已核对含中文及空格的手输目录、ZIP 内的应用二进制与 `Info.plist`。路径解析另覆盖 Finder 转义格式及无效的多个路径。
- 模拟器运行通过实际 fzf 终端选择 iOS 27.2 的 iPhone 18 Pro。临时 Objective-C 工程完成 Debug 构建、开机、安装与启动，读到实际进程及设备上的应用登记。测试关闭模拟器界面自动前置，完成后移除临时设备。fzf 0.75.0 通过实际体检，并用终端覆盖 Esc、Ctrl+C、左方向键等六项选择场景。
- 空白回车解析到本机系统桌面。真机参数夹具通过指定设备归档、开发导出方式回退、导出选项与拖入路径测试。本机连接真机的只读 Xcode 检查接受准确 ID，构建平台为 `iphoneos`。
- 真机 IPA 的实际签名导出和真机安装运行待验。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
