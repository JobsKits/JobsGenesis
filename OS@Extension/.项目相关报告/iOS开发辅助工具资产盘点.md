# 原生 iOS 开发辅助工具资产盘点

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、入口、行为与状态](#actions)
- [二、源码与运行链路](#code)
- [三、验证状态](#verification)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：44（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

覆盖 MacOS [**Finder**](https://support.apple.com/zh-cn/102339) 的原生 iOS 项目工具，支持 <u>[**Swift**](https://www.swift.org/)</u>、[**Objective-C**](https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/Introduction/Introduction.html) 和 [**SwiftUI**](https://developer.apple.com/xcode/swiftui/) 工程。该 [**Xcode**](https://developer.apple.com/xcode/) 菜单仅在 MacOS 发布。

## 一、<span id="actions">入口、行为与状态</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

在 Finder 对工程文件夹右键，或对文件夹内部空白处、对应的侧边栏收藏右键。入口为「iOS 开发辅助工具」。菜单与实际执行前复核目标；清理、PIF 解锁、新建模拟器、运行与打包要求同层 `.xcodeproj` 中声明 iPhone SDK。运行和打包可使用对应的 `.xcworkspace`。

| 菜单 | 执行行为 | 默认与影响 |
| --- | --- | --- |
| Pod Install | 将工作目录切到所选工程，向 [**Terminal**](https://support.apple.com/guide/terminal/welcome/mac) 交互 Shell 发送 `pod install`。 | 直接使用同层 `Podfile` 与工程配置，保留依赖工具原有交互。 |
| Pod Update | [更新脚本](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/Scripts/Tools/【MacOS】⬆️Pod_Update.command/README.md>)在所选工程直连终端。确认一次用途，Apple Silicon 通过 Rosetta 执行，Intel 另选是否执行。 | 可更新依赖和锁文件，成功后可创建桌面工作空间链接。每次执行独立传递并清理跳过标记，保留纯文本日志与命令退出码。检查网络适配时兼容同名目录与平铺脚本，实际选路由目标 Podfile 控制。 |
| 清理 iOS/Xcode 构建产物 | 预览本工程的 `build/`、`DerivedData/` 和归属明确的默认 DerivedData `Build/` 候选。精确输入 `CLEAN` 才执行。 | 默认保留。项目源码、Pods、锁文件、其它工程的产物均在保护范围内。 |
| 🔓 PIF解锁 | Terminal 校验所选 Xcode、当前用户及唯一 GUI 构建服务，列出路径、PID 和影响范围。直接按回车后重新核对身份，向该服务发送 `SIGTERM` 并核对退出。Xcode 按需启动构建服务，用户随后重试原操作。 | 输入任意字符（包括空格）再回车、遇到 EOF 或按 `Ctrl+C` 均取消。影响范围为匹配的 Xcode 进程内共享该服务的工作区。独立命令行构建、项目文件、缓存及配置保留，确认后单独保存日志。只在 macOS 提供。 |
| 新建 iOS 模拟器 | 选择兼容机型和本地运行时，在终端确认后创建并启动。原生 iOS 的直接新建、运行及打包流程均从 fzf 候选省去「取消本轮」。 | 按 Esc 或 Ctrl+C 取消，子层按左方向键返回。输入名称或回车采用默认名。清单用绿色显示机型、系统和模拟器名，黄色显示提示。默认高亮返回行下方的创建项，可按左键回到命名。新模拟器由本机 Xcode 管理，保留供后续使用。 |
| 从终端运行 iOS 项目 | [**fzf**](https://github.com/junegunn/fzf) 只列主工程可运行的 iOS App Scheme，过滤 Pods、测试和扩展。选择一台真机、已有模拟器或新建模拟器后，用已选 Xcode 容器构建、安装、启动。 | 保留手动选择和取消。没有可运行 App Scheme 时提示并结束。项目和设备选择仅本轮有效，模拟器和已安装应用留在所选设备上。 |
| 打包 iOS 项目 | 与运行入口共用主工程 App Scheme 筛选。通过健康体检后的 fzf 选择具体设备。真机导出签名 `.ipa`，模拟器生成 `.app.zip`。 | 默认真机，无可用真机时选模拟器。输入或拖入输出目录，直接回车选择系统桌面。本次结果独立保存，后续操作重新选择。 |

十五项 JobsIOSTools 功能均可在总管理面板独立勾选。安装后启用状态保存在当前用户应用支持目录的 `JobsIOSTools/EnabledFeatures.txt`。安装或卸载只调整菜单，移除本包最后一项才移除共享宿主。真机证书、工程签名配置与应用删除由原生工具及设备管理。

## 二、<span id="code">源码与运行链路</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 层 | 源码与职责 |
| --- | --- |
| 管理面板 | [选择器](../MacOS@Extension/管理面板/SelectFinderExtensionFeatures.swift)列出功能标识。[总管理器](../MacOS@Extension/Scripts/【MacOS】ManageFinderExtensions.zsh/【MacOS】ManageFinderExtensions.zsh)将同包勾选合成一次构建和登记。 |
| Finder 菜单 | [FinderSync.swift](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/JobsIOSToolsFinderSync/FinderSync.swift>)、[工程资格检查](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/JobsIOSToolsShared/IOSProjectValidator/IOSProjectValidator.swift>)与[动作标识](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/JobsIOSToolsShared/IOSToolsRequest/IOSToolsRequest.swift>)。 |
| 宿主与 Terminal | [启动器](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/JobsIOSTools/IOSToolsLauncher/IOSToolsLauncher.swift>)以安全引用传递目标。[分发器](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/Scripts/Tools/【MacOS】DispatchIOSTools.zsh/【MacOS】DispatchIOSTools.zsh>)校验动作、目录和随包资源。 |
| 原生工程工具 | [工程选择与 App 定位](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/Scripts/Tools/JobsIOSProject.zsh/README.md>)、[设备与运行](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/Scripts/Tools/JobsIOSDevices.zsh/README.md>)、[导出打包](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/Scripts/Tools/JobsIOSPackaging.zsh/README.md>)和[模拟器创建](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/Scripts/Tools/【MacOS】CreateIOSSimulator.zsh/README.md>)。 |
| PIF 解锁 | [构建服务识别、确认及退出回执](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/Scripts/Tools/【MacOS】UnlockXcodePIF.zsh/README.md>)。 |

[Xcode 工程及安装入口](<../MacOS@Extension/【MacOS】iOS 开发辅助工具/README.md>)负责构建宿主 App、扩展与随包资源。终端从已安装资源派发，后续设备与签名准备由 Xcode 工具链处理。

## 三、<span id="verification">验证状态</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

- 2026-12-17，源码的 Pod Update 和更新本地仓库入口已识别同名脚本包。项目的 `jobs_pod_output.rb` 在普通行、警告、进度及失败行中单独为 URL 加绿色下划线。已安装的原分发器和包装器副本配合新项目模块完成伪终端验证，旧包装器仍可能提示「未确认目标 Podfile 已接入」，不阻止工程加载模块。未重签或重新安装 Finder 扩展。Swift UIKit 基座的 FVM 路径及 iOS 缓存只读核验通过。实测 Flutter 的 stable 引用首轮 3 条路线均超时，第二轮限时由 6 秒放宽至 12 秒，HTTP 与 SOCKS 路线均在约 6.6 秒返回有效结果。两次在独立临时工程中模拟首次克隆空响应，真实 `pod update --no-repo-update` 均换路下载 Cache 7.4.0 成功，两份锁文件一致。真实 Finder 点击和基座全量更新未测。
- 2026-12-16，Pod Update 通过分发器和伪终端验证成功、用户跳过、部分步骤跳过、失败及纯文本五种情形。Pod Install 仍由启动器直达终端。已安装的更新脚本及清单与源码一致，联合 App 严格深度验签通过，iOS 扩展保持启用。使用已安装工具副本、项目输出模块及替身命令，另验提示先于输入、单行克隆进度、终端颜色、结论去重和退出码，共 64 条断言通过。真实 Finder 点击与依赖更新待验。
- 2026-12-04，PIF 解锁改为空回车确认。源码通过 `zsh -n`，源码与已安装脚本分别通过 7 组、95 条伪终端和信号替身断言。iOS 工具回归通过 12 组、154 条断言。
- 本机联合 App 已定向更新 PIF 随包脚本和内外签名，宿主与扩展 inode 保留，更新过程未重启 Finder。严格深度验签、源码与随包脚本逐字节比对、已安装分发器 `--plan`、LaunchServices 唯一 URL 路由，以及 iOS 工具和固定菜单扩展的启用登记及现有进程路径均通过。真实 Finder 菜单点击尚待复测，本轮 PIF 回归使用替身信号。
- 2026-12-04 首版，PIF 解锁的伪终端和进程替身回归通过 7 项、89 条断言，覆盖当前用户、现代与兼容构建服务、GUI／命令行归属、忙碌、取消、PID 复用和停止超时。iOS 工具回归通过 12 项、154 条断言。Objective-C、Swift UIKit 和 SwiftUI 项目均通过只读分发检查。
- iOS 宿主、FinderSync 和固定菜单扩展通过 arm64／x86_64 构建及严格验签，固定菜单含新功能标识，随包脚本与源码一致。本机用新版只读识别到当前 GUI Xcode 的构建服务，无交互输入时按设计取消。没有向真实 Xcode 进程发送信号，未复现用户报告的 PIF 故障。
- 本机总管理器单项安装 `ios-pif-unlock` 成功，原来启用的十四项均保留。刷新后 iOS 工具及固定菜单的精确登记连续稳定 60 秒。已安装联合 App 严格验签通过，两个受影响子 App 以外的子 App 文件与备份一致。Finder 实屏读取未取得窗口，菜单点击仍待核验。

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
- 2026-12-11 核对 CocoaPods 及项目构建产物清理的终端脚本。确认提示按终端能力整段红色加粗，实际清理完成行用绿色加粗。zsh 语法及构建产物清理隔离回归通过。对应 Finder 模块本轮按源码交付。[双端终端输出盘点](./右键脚本终端输出资产盘点.md)

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
