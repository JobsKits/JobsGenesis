# Flutter Demo 独立运行资产盘点

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、入口、交互与生命周期](#jobs-toc-heading-2)
- [二、验证状态](#validation)
- [Windows 运行终端的 URL 样式](#jobs-toc-heading-4)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

适用范围为 macOS Finder 与 Windows 文件资源管理器的 Flutter 项目一键配置、工程运行及单个 Dart Demo 运行入口。一键配置及模拟器命名于 2026-12-13 核对，历史运行验证沿用下方各条目的日期。

## <span id="jobs-toc-heading-2" data-jobs-toc="v2">一、入口、交互与生命周期</span><!-- jobs-toc:heading-end -->

| 资产 | 当前行为 | 默认值、持久化与生命周期 | 源码位置 |
| --- | --- | --- | --- |
| 从终端运行 Flutter Demo | 右键工程内含 main 的单个 `.dart`，向上定位最近 Flutter 工程，运行时把所选文件作为 `-t` 传入。工程目录入口沿用工程默认入口。 | macOS 按工程、设备和 Dart 入口连接会话。Windows 按工程与 Dart 入口查找现有会话，每次新启动保存所选设备。运行时可用 `s` 停止会话。 | [macOS 运行器](<../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】RunFlutterProject.zsh/【MacOS】RunFlutterProject.zsh>) · [Windows 聚合运行器](../WindowsOS@Extension/【WindowsOS】JobsFlutterTools/Scripts/Actions/run/Scripts/Action.psm1) · [Windows 独立运行器](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/Scripts/Action.psm1) |
| 设备选择 | 真机和模拟器详情即使为空也显示「刷新设备」，重新扫描后留在当前列表。「新建模拟器…」保留在相应列表的末项。子菜单用 `←` 返回上一层，`Esc`／`Ctrl+C` 取消。 | 选择仅用于本轮。列表用可读名称显示，以本轮扫描返回的设备标识绑定目标。macOS 支持 iOS、Android、Harmony 虚拟设备，Windows 支持 Android、Harmony。 | [macOS 用法](../MacOS@Extension/【MacOS】JobsFlutterRunner/README.md#use) · [Windows 用法](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/README.md) |
| 终端运行项目标题 | 两端的独立及聚合运行入口都在工具说明和运行日志前醒目显示项目目录名，单独运行 Dart Demo 时额外显示入口文件名。 | 项目名按本轮解析结果生成。新建会话的日志以本轮项目为首行，旧会话保留原日志。 | [macOS 独立运行器](<../MacOS@Extension/【MacOS】JobsFlutterRunner/Scripts/【MacOS】RunFlutterProject.zsh/【MacOS】RunFlutterProject.zsh>) · [macOS 聚合运行器](<../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】RunFlutterProject.zsh/【MacOS】RunFlutterProject.zsh>) · [Windows 独立运行器](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/Scripts/Action.psm1) · [Windows 聚合运行器](../WindowsOS@Extension/【WindowsOS】JobsFlutterTools/Scripts/Actions/run/Scripts/Action.psm1) |
| <span id="flutter-project-setup">一键配置与平台选择</span> | 工程文件夹右键 → Flutter 开发相关辅助工具 → 一键配置 Flutter 项目。纵向多选，MacOS 开放 Android、iOS、MacOS、Web、HarmonyOS，Windows 开放 Android、Web、Windows、HarmonyOS。 | 打开时空选，至少选一项才能开始。普通平台依赖现有工程目录，HarmonyOS 可以补建。目标只限本轮。主题可选跟随系统、白天、黑夜、液态玻璃。MacOS 首次沿用原偏好，此后单存本窗口的主题。Windows 单存液态玻璃开关，常规主题与语言沿用原偏好。玻璃随系统明暗，依平台及辅助功能设置回退到毛玻璃或实色。 | [macOS 配置窗口](../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/SetupProjectWindow.swift) · [Windows 仪表盘](../WindowsOS@Extension/【WindowsOS】JobsFlutterTools/Scripts/ProjectSetupDashboard.ps1/ProjectSetupDashboard.ps1) |
| 配置进度与终端 | 系统标题栏只显示「Flutter 项目配置」，目标项目名紧跟面板标题。展开「平台」可勾选目标。右侧圆形电源键启动配置，运行中再次点击取消。右下角只保留日志入口。等待用户选择或输入时，当前阶段显示「等待中」，平台与阶段计时同步暂停。程序继续后恢复计时，动态省略号单独绘制，数字位置固定。MacOS 终端用 `⌘A` 全选、`⌘C` 复制选区、`Ctrl+C` 中断。单平台时，放大的平台名、状态圆点和用时同排居中。多选平台时，MacOS 分站展示各平台用时，Windows 按事件切换当前平台。每个阶段在线下用一行显示状态与耗时，子步骤用一行显示名称、状态和可用版本。运行站点向外扩散同心圆，上层绿线的波峰向右移向当前站。系统启用减少动态效果时，路线静止。上方平台路线仅供查看。点击阶段或子步骤「待处理」左侧的红底白色问号，弹窗指向图标，显示原因、下一步和日志入口。下方真实终端用于 fzf、许可、参数和运行确认。 | 以收到的运行事件计时，完成／失败后固定用时。逐平台执行，单平台失败记入结果，取消可停止余下目标。终端高度可拖动，完整事件与日志按会话保存。 | [macOS 一键配置](../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】SetupFlutterProject.zsh/【MacOS】SetupFlutterProject.zsh) · [Windows 一键配置](../WindowsOS@Extension/【WindowsOS】JobsFlutterTools/Scripts/ProjectSetup.psm1) |
| Android 模拟器组件 | 选择 Android 后，按 Flutter 的 SDK 搜索规则定位 avdmanager，复检 Emulator、Pixel 设备定义和符合宿主架构的 Google Play 整数 API 镜像。 | 复用完整镜像，缺项才安装至本机 Android SDK。此阶段准备组件，AVD 实例由 VS Code 或后续设备菜单创建。Windows ARM64 继续真机工具准备。 | [macOS 平台准备](../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】SetupFlutterPlatform.zsh/【MacOS】SetupFlutterPlatform.zsh) · [Windows 平台准备](../WindowsOS@Extension/【WindowsOS】JobsFlutterTools/Scripts/ProjectSetupRun.ps1/ProjectSetupRun.ps1) |
| HarmonyOS 工程及工具 | 即使工程尚无 `ohos/` 也可选择。使用独立适配 SDK 与 DevEco／CLT，缺少时只生成鸿蒙平台目录，已有平台核对工程声明。 | 按用户及项目分别记录已验证的鸿蒙 SDK／工具路径。主线 FVM 可与鸿蒙 SDK 并存。macOS 使用候选 Dart 自带的离线求解器比较候选与工程要求。缺少 HAP 能力时，红字说明原因、绿字提示回车查询。工程要求取自根目录 `pubspec.yaml` 的 `environment.flutter` 和 `environment.sdk`。适配版本不符时，在当前终端按回车查询，fzf 按项目的 Flutter 和 Dart 范围筛选正式标签。用户选定后优先通过 FVM 安装，必要时回退到用户级全局鸿蒙 SDK。安装后重新核验 SDK 与 HAP 能力再继续配置。已确认无匹配时，终端展示工程约束、最新正式适配标签及可核实的 Dart 版本，首项推荐独立安装最高鸿蒙正式版，另可重新查询。复检版本仍有差距时显示 SDK 已就绪、工程待适配，保留主线绑定和工程约束，跳过鸿蒙构建并继续其他平台。设备连接、签名与实际业务运行按对应步骤确认。 | [macOS 鸿蒙准备](../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】SetupFlutterRun.zsh/【MacOS】SetupFlutterRun.zsh) · [Windows 鸿蒙准备](../WindowsOS@Extension/【WindowsOS】JobsFlutterTools/Scripts/ProjectSetupToolchains.ps1/ProjectSetupToolchains.ps1) |
| <span id="sdk-network">Flutter 版本与下载源</span> | 终端显示项目声明、实际 SDK 和上游 stable。SDK 下载上下文用绿色说明、蓝色链接，落盘日志无颜色控制码。macOS、Windows 都能在主查询失败后改查另一官方地址或 CFUG 镜像，标明来源。macOS 对官方、CFUG、上海交大的精确制品抽样选路。 | 查询只供当次运行参考。按项目已选 SDK 获取制品，显式来源和私有 fork 沿用原配置。 | [macOS 选路](<../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】FlutterSDK网络选路.zsh/【MacOS】FlutterSDK网络选路.zsh>) · [Windows 运行器](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/Scripts/Action.psm1) |
| macOS 公共依赖下载 | FVM 首次安装可从清华 Flutter Git 镜像取得已核对正式提交的源码。Homebrew 安装器、公式和 bottle 各有备选。CocoaPods CLI 可走 Brew 或 RubyGems，Bundler 可从清华取得公开 gem；公共 trunk 缺少的索引或 podspec 可按错误中给出的对象回补。 | 换源只对本次获取生效。保留已选 SDK、私有源和工程锁文件。缓存可供后续运行复用；取消后结束当前流程。 | [FVM 路由](<../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】FlutterSDK网络选路.zsh/【MacOS】FlutterSDK网络选路.zsh>) · [Homebrew](<../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】SetupHomebrew.zsh/【MacOS】SetupHomebrew.zsh>) · [CocoaPods 工具准备](<../MacOS@Extension/【MacOS】JobsFlutterTools/Scripts/Tools/【MacOS】SetupFlutterRun.zsh/【MacOS】SetupFlutterRun.zsh>) |
| 从运行菜单新建虚拟设备 | 新建 iOS、Android 或鸿蒙模拟器时，选好机型和系统镜像后输入名称，直接回车采用提示中的默认名。名称有效即创建并启动，无需再确认。名称无效或已占用时重新输入，已有实例保持原名。Windows 只提供 Android、鸿蒙。新实例就绪且所选平台复检通过后运行原工程和所选 Dart 入口。 | 虚拟设备留在平台管理器。Windows 的 Android 回执包含 AVD 名称及 serial，交接前复查 AVD 配置身份及 ADB 的实例名称。Harmony 使用本轮回执的 HDC ID。 | [macOS 随包创建器](../MacOS@Extension/【MacOS】JobsFlutterRunner/Scripts/SimulatorCreators/) · [Windows 随包创建器](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/Scripts/SimulatorCreators/) |
| 运行前体检 | 两端 fzf 均使用已校验的绝对路径。选择器依赖准备期间的 PATH 调整在完成后恢复。设备选定后复核所选平台。 | macOS 保留本轮 SDK 和工程指纹。Windows 在设备选择及必要依赖准备后重新体检。新建设备完成必需检查后直达运行，已有目标仍可选其它平台后台准备。 | [macOS 体检门禁](<../MacOS@Extension/【MacOS】JobsFlutterRunner/Scripts/【MacOS】Flutter运行前体检.zsh/【MacOS】Flutter运行前体检.zsh>) · [Windows 体检门禁](../WindowsOS@Extension/【WindowsOS】JobsFlutterRunner/Scripts/RunPreflight.ps1/RunPreflight.ps1) |

## 二、<span id="validation">验证状态</span>

- 2026-12-13，一键配置 1.2.1（2026.12.13.1）。MacOS 联合应用内的 15 个资源与构建产物逐项校验通过，父包、Flutter 宿主与配置窗口均通过严格签名验证。FinderSync 在安装位置连续 60 秒共 31 次查询均为唯一启用状态，用临时项目直接启动已安装配置窗口，核对标题、项目名、平台清单和圆形开关后正常退出，未自动点击 Finder 菜单。原生窗口、WKWebView、PTY、fzf 及私有剪贴板测试通过 20 条断言，覆盖电源键、等待恢复、计时位置和复制。启动及分发合计 45 条断言，配置运行 31 例 324 条断言，原生 SDK 切回测试类 32 例 230 条断言。工程配置副本与本机鸿蒙 SDK 离线复检返回 65，实测 Flutter 3.44.9、Dart 3.12.2 均低于样例声明。未修改工程，未构建业务 HAP。
- 2026-12-13，MacOS 独立和聚合运行入口的模拟器选择与命名各通过 15 例 272 条断言。Windows 配置、运行与模拟器 13 套隔离测试通过 1,685 条断言。模拟设备、SDK 和外部命令用于隔离回归，真实 Windows 桌面与新建实例待验。

- 2026-12-12，最高正式版推荐取代下述「结束本平台」。macOS 已安装入口通过真实终端回车选择、在线查标签、复用隔离 FVM 缓存及工程复检。实测 3.44.9+ohos-1.0.0 配套 Dart 3.12.2，工程待适配，跳过鸿蒙构建，整轮返回 0。源码另验重新查询和用户级缓存回退。主工程约束、锁文件与 FVM 配置哈希一致。脚本和面板测试共 442 条断言通过，严格签名及 60 秒登记检查通过。Windows PowerShell 隔离测试 526 条断言通过。冷机下载、Finder 鼠标点按和 Windows 原生桌面待实测。

- 2026-12-12，在已安装的 Finder 入口用当前工程约束的临时副本和官方 stable SDK 复现了空列表。真实终端选「重新查询正式版」发起了第二次上游查询，再选「结束本平台」后返回 65，平台和兼容性步骤都显示待处理。终端与会话回执列出项目要求 Flutter ≥ 3.50.0、Dart ≥ 3.14.0 且 < 4.0.0，以及最新鸿蒙正式版 3.44.9+ohos-1.0.0、Dart 3.12.2。项目绑定与输入文件校验一致。macOS 面板回归通过 18 条断言，安装包通过严格签名和 60 秒扩展登记核验。Windows 隔离发布包通过 363 条断言，原生 Windows 桌面待实测。

- 2026-12-12，Finder 已安装本轮鸿蒙版本选择流程。随包 5 项源码资源已逐项核对 SHA-256，配置面板已重新编译，严格签名与 60 秒唯一扩展登记通过。通过已安装入口，用保留当前工程要求的临时副本和官方 stable SDK 执行。按回车后查询真实标签，无兼容正式版时结束本轮，兼容性步骤和平台都显示「待处理」，退出码 65；未下载不匹配的 SDK。

- 2026-12-12，macOS 在临时工程的真实终端中从不匹配的 SDK 回车进入 fzf，得到 7 个满足范围的正式标签。选中 3.35.8-ohos-1.0.3 后，用真实 SDK 缓存分别验证了 FVM 4.3.2 绑定及 FVM 不可用时的用户级全局回退。两次复检均读到 Dart 3.9.2，并找到 HAP 构建命令。本次未构建业务 HAP。原工程的 pubspec、锁文件和 stable 绑定已核对。
- 鸿蒙版本管理器 29 例 271 条断言、macOS 配置运行 28 例 220 条断言、原生配置窗口 18 条断言通过。Windows 隔离发布包通过 68 条工具链、251 条仪表盘和 35 条版本断言。Windows 原生终端交互与 SDK 安装待实机验证。

- 2026-12-12，当前工程、Google 官方 macOS 发布清单与 CFUG 镜像均指向 Flutter 3.50.3 / Dart 3.14.3。官方与交大镜像的同一个 arm64 Dart 制品返回相同的总长、ETag 和抽样内容。Mac 版 stable 对照测试通过 17 例 223 个断言，SDK 选路测试通过 37 例 197 个断言，含 Git 来源回退。
- 2026-12-12，Finder 已安装的 Flutter 工具和环境更新器共 18 个资源通过 SHA-256 核对，宿主和扩展通过严格签名检查，两项登记分别稳定保持 60 秒。用户选择让本示例工程跟随 stable，共享 SDK 快进到 3.50.3 并保留原有锁文件改动。项目 FVM 与 VS Code 指向同一 stable SDK，工程的 pubspec 和业务依赖锁经逐字节核对。
- macOS 已安装配置入口在空 Pub 缓存下验出鸿蒙正式 SDK 的 Flutter 3.44.9 / Dart 3.12.2 低于工程声明，返回 65 并展示版本差异。兼容工程对照返回 0。鸿蒙业务 HAP 构建待适配 SDK 满足工程要求后验证。

- macOS 实际使用 FVM 4.3.2 在隔离空缓存中完成 Git 备用路径安装，并在线核对清华正式标签与官方发布提交。GitHub 与两个 Google 清单都不可达时，另用 CFUG 或交大清单比对清华 Git 的完整提交，隔离回归通过 21 个断言，使用真实 FVM 的隔离安装通过 23 个断言。Homebrew 从清华取得测试包的 bottle，CocoaPods 在临时 trunk 回补的 AFNetworking 4.0.1 podspec 与锁定摘要一致；CocoaPods 配置回归通过 25 例 185 个断言。系统 Flutter cask 的下载先按当前 Homebrew 配方核对 ZIP 路径和 SHA-256。本机 cask 元数据与 CFUG 发布清单的路径和摘要一致，隔离夹具验证了缓存复用、安装次数与取消处理。Homebrew 隔离套件通过 9 例 74 个断言。原有 SourceTree 路径、日志样式和无 TTY 的 fzf 夹具共四项失败已在改前复现。

- 2026-12-12，macOS 实际 AppKit 窗口及 PTY 回归通过（1 组、18 条断言）。核对了单平台标题与圆点同排、问号紧邻状态、指引左右边距及「下一步」首屏可见。液态玻璃的原生视图、独立持久化、减少透明度实色回退和持续可交互的终端均通过窗口测试。Finder 使用的新版已安装，宿主与扩展通过严格签名校验，60 秒内登记保持唯一。Windows 隔离发布包通过 251 项仪表盘断言与 35 项版本断言，已编译 DWM 接口并核对资源。Windows 原生材质、缩放及辅助设置仍待实机验收。

- 2026-12-12，平台绿线在 macOS 浅色和深色两种外观下均做了原生绘图像素对照。两次采样中波峰向右移动，待执行区段逐像素一致。真实 AppKit 窗口在 800 和 1440 点宽度下核对了单行排版，行高 22 点；窗口和终端回归通过 18 条断言，鸿蒙工具事件定向测试通过 32 条断言。Windows 单行短版本、指引和动效的仪表盘与版本回归共通过 248 条断言，隔离发布包内 6 个资源与源文件哈希一致。Windows 原生桌面显示待实机验收。

- 2026-12-12，macOS 窗口在 800 和 1440 点宽度下逐列核对了六个站点、标题、状态、耗时、版本和多层子步骤。各项中心与绘图中心的误差均在 1 点以内。Windows 的五列使用相同的列内对齐规则，已在五种列宽下验证几何计算，面板回归通过 172 条断言。

- 2026-12-12，macOS 一键配置面板 v1.2.0（2026.12.12.1）已装入联合 App。父包和 Flutter 宿主签名通过，Finder 扩展在安装路径连续 60 秒登记正常。实际项目的 DevEco Studio 工具链、JDK 17、Node、OHPM、Hvigor 和 HDC 已核对版本。项目要求 Flutter ≥3.50.0、Dart ≥3.14.0，本机已缓存的两个 HAP SDK 低于该要求，该工程的业务 HAP 构建待兼容 SDK 与插件就绪后验证。

- 2026-12-12 一键配置窗口版本 `1.2.0 / 2026.12.12.1`。macOS 用真实窗口、WKWebView、PTY 和 fzf 跑过 1 组 16 条断言，并以模拟任务事件检查空选、平台选择、运行中的路线、计时与明暗外观。Android 平台准备隔离回归通过 14 组 57 条断言，菜单分发通过 5 组 14 条断言。另外验证了多选、取消及鸿蒙独立 SDK 分支（3 例、14 条断言），以及鸿蒙重复配置后复用工具链记录（1 例、7 条断言）。Windows 配置流程的 6 套 PowerShell 回归通过 382 条断言，隔离发布包已核对面板资源和版号。这些回归使用夹具控制 SDK 目录和下载结果。Windows Explorer、WinForms 和 conhost 的实际显示、真实远程工具下载，以及完整用户工程的多平台构建与运行仍需对应环境实测。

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
