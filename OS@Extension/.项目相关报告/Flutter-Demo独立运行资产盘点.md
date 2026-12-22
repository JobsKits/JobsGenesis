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

> 当前总行数：84（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

适用范围为 macOS Finder 与 Windows 文件资源管理器的 Flutter 项目一键配置、工程运行及单个 Dart Demo 运行入口。一键配置窗口于 2026-12-20 核对，模拟器命名与确认于 2026-12-20 核对，历史运行验证沿用下方各条目的日期。

## <span id="jobs-toc-heading-2" data-jobs-toc="v2">一、入口、交互与生命周期</span><!-- jobs-toc:heading-end -->

| 资产 | 当前行为 | 默认值、持久化与生命周期 | 源码位置 |
| --- | --- | --- | --- |
| Jobs 双 SDK 工程 | 只在主工程名称、专版清单和入口脚本同时匹配时分流，兼容两个自建包独立示例。以官方 stable 发现设备，选择鸿蒙后从专版目录按相同相对路径启动，脚本失败不改选设备。普通工程保留既有行为 | 鸿蒙副本按工作树和提交隔离，原工程继续使用官方 SDK。设备、SDK 和插件均按实际目录复检。独立示例从所选 Dart 文件启动 | [项目选版说明](<../../../JobsBaseConfig/JobsBaseConfig@JobsFlutterBaseConfigDemo/README.md#flutter-sdk-routing>)、[终端入口](<../../JobsConfigOS/【MacOS】🌍JobsMacEnvVarConfigs/scripts/【MacOS】frun.command/README.md>) |
| 从终端运行 Flutter Demo | 右键工程内含 main 的单个 `.dart`，向上定位最近 Flutter 工程，运行时把所选文件作为 `-t` 传入。工程目录入口沿用工程默认入口。 | macOS 按工程、设备和 Dart 入口连接会话。Windows 按工程与 Dart 入口查找现有会话，每次新启动保存所选设备。运行时可用 `s` 停止会话。 | [macOS 运行器](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】RunFlutterProject.zsh/【MacOS】RunFlutterProject.zsh>) · [Windows 聚合运行器](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/Actions/run/Scripts/Action.psm1) · [Windows 独立运行器](<../WindowsOS@Extension/【WindowsOS】从终端运行 Flutter 项目/Scripts/Action.psm1>) |
| 设备选择 | 真机和模拟器详情即使为空也显示「刷新设备」，重新扫描后留在当前列表。「新建模拟器…」保留在相应列表的末项。子菜单用 `←` 返回上一层，`Esc`／`Ctrl+C` 取消。 | 选择仅用于本轮。列表用可读名称显示，以本轮扫描返回的设备标识绑定目标。macOS 支持 iOS、Android、Harmony 虚拟设备，Windows 支持 Android、Harmony。 | [macOS 用法](<../MacOS@Extension/【MacOS】从终端运行 Flutter 项目/README.md#use>) · [Windows 用法](<../WindowsOS@Extension/【WindowsOS】从终端运行 Flutter 项目/README.md>) |
| 终端运行项目标题 | 两端的独立及聚合运行入口都在工具说明和运行日志前醒目显示项目目录名，单独运行 Dart Demo 时额外显示入口文件名。 | 项目名按本轮解析结果生成。新建会话的日志以本轮项目为首行，旧会话保留原日志。 | [macOS 独立运行器](<../MacOS@Extension/【MacOS】从终端运行 Flutter 项目/Scripts/【MacOS】RunFlutterProject.zsh/【MacOS】RunFlutterProject.zsh>) · [macOS 聚合运行器](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】RunFlutterProject.zsh/【MacOS】RunFlutterProject.zsh>) · [Windows 独立运行器](<../WindowsOS@Extension/【WindowsOS】从终端运行 Flutter 项目/Scripts/Action.psm1>) · [Windows 聚合运行器](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/Actions/run/Scripts/Action.psm1) |
| <span id="flutter-project-setup">一键配置与平台选择</span> | 在工程文件夹右键的 Flutter 开发相关辅助工具中选择「一键配置 Flutter 项目」，或在 Sourcetree 仓库右键的自定义操作中选择同名入口。两者共用窗口。纵向多选，macOS 开放 Android、iOS、macOS、Web、HarmonyOS、WindowsOS，Windows 开放 Android、Web、WindowsOS、HarmonyOS。只配置 SDK、平台工具链、资源和工程依赖。启动前勾选即预览，取消勾选即移除对应行。预览不启动配置或计时。双端按执行顺序每个平台各占一行，首个节点靠近平台名，同序号节点上下对齐，连线在本行末项结束。高度不足时上下滚动。macOS 将公共 Flutter SDK 放在首个常规平台行的开头，只显示一次。HarmonyOS 单独显示适配 SDK。iOS 单选显示 Flutter SDK、Xcode 与 iOS SDK、Flutter Pub、Swift Package Manager，有 `ios/Podfile` 时另列 CocoaPods。Java 和 Gradle 只在 Android 配置时单列。Windows 用紧凑行显示公共 SDK，各平台分别显示环境、平台工具链、依赖和配置检查四列。移除设备、启动项和运行验证，不编译、签名、安装或启动应用。Web 不探测浏览器。 | 新窗口按工程目录预选可用平台。macOS 默认勾选 Android、iOS、MacOS、Web，Windows 默认勾选 Android 和 Web。HarmonyOS 和 WindowsOS 需手动勾选。可以清空后启动。全程空选只配置公共 Flutter SDK 并保存工程环境，不跑 `pub get`。普通平台依赖现有工程目录，HarmonyOS 可以补建。WindowsOS 在 Mac 检查 CMake 工程、解析 Pub 并提示待处理。在 Windows 上可为应用补齐缺失的桌面目录，检查同一 Visual Studio 实例的 C++ 工具链和 Windows SDK，再准备引擎和 Pub 依赖。目标只限本轮。主题可选跟随系统、白天、黑夜、液态玻璃。两端语言菜单使用「🇨🇳 繁體中文」，沿用 `zh-Hant`。macOS 简繁中文均显示「白天」「黑夜」，沿用原有 `light`、`dark` 偏好值。首次沿用原偏好，此后单存本窗口的主题。Windows 单存液态玻璃开关，常规主题与语言沿用原偏好。玻璃随系统明暗，依平台及辅助功能设置回退到毛玻璃或实色。 | [Sourcetree 入口](<../../JobsCommand@SourceTree/SourceTree@MacOS/【MacOS@SourceTree】🚀一键配置Flutter项目.command/README.md>) · [macOS 配置窗口](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/SetupProjectWindow.swift>) · [Windows 仪表盘](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectSetupDashboard.ps1/ProjectSetupDashboard.ps1) |
| 运行中调整平台 | 自述等回车、准备公共 SDK、手动暂停或配置其他平台时，都可勾选或去掉未开始的平台。勾选和取消时立即更新进度线，保留已执行阶段、耗时和各列滚动位置。开始键不会锁住整个菜单。后加的目标排到队尾，每个目标进入专属配置时才锁定，即使已完成也不能在本轮再次执行。 | 本轮会话逐项读取当前勾选。常规平台复用本轮 Flutter SDK，HarmonyOS 独立准备。公共配置失败后停止，不启动后续平台。重新打开窗口重置选择和锁定状态。 | [macOS 任务分派](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】SetupFlutterProject.zsh/【MacOS】SetupFlutterProject.zsh>) · [Windows 任务分派](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectSetup.psm1) |
| 窗口布局与项目路径 | 标题只显示「Flutter 项目配置」。左侧平台列表始终显示勾选、进度和用时。「选择需要配置的平台（多选）」按钮无箭头。空选或部分选中时点击全选，已全选时点击清空。批量操作只改变可勾选项，已锁定项保持勾选。标题后的数字实时统计全部已选平台。默认项齐全时 macOS 显示 4，Windows 显示 2，清空后显示 0。蓝色项目名与列表、右侧圆键同排居中。单击切换绝对路径，再次单击切回。悬停可读完整路径。 | 默认项目名，切换只对本窗口有效。主题和语言选择框固定在右上方。启动、暂停、继续共用同一位置，切换选择不改变圆键尺寸或位置。macOS 六行平台区高 147 pt，圆键直径 128 pt。两选择框各 144 × 26 pt。Windows 圆键 156 × 156 px。 | [macOS 窗口](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/SetupProjectWindow.swift>) · [Windows 窗口](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectSetupDashboard.ps1/ProjectSetupDashboard.ps1) |
| 配置窗口内的 fzf 导航 | 首行是「返回上一层」且未筛选时，光标指向第二行，按回车才确认。按 ← 或选中返回项逐层返回。退到终端时显示重进提示，回车打开当前步骤的菜单。 | 同一会话内等待输入，保留已完成的阶段。Esc 或 Ctrl+C 仍可取消。独立的 SDK 选择页与配置入口采用相同的初始位置。安装或切换 SDK 时按空格确认，回车不会写入。 | [macOS 菜单](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】ProjectEnvironment.zsh/【MacOS】ProjectEnvironment.zsh>) · [版本确认](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】ManageFlutterVersion.zsh/【MacOS】ManageFlutterVersion.zsh>) · [平台准备](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】SetupFlutterRun.zsh/【MacOS】SetupFlutterRun.zsh>) · [Windows 菜单](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectSetup.psm1) |
| 任务控制与关闭 | 配置时蓝色彗星沿圆键外侧顺时针旋转，等待终端输入时保持旋转。未启动、手动暂停、任务结束或减少动态效果时静止。圆键中央显示整轮配置总耗时。未满一分钟只显示秒，满一分钟显示分、秒，满一小时再显示小时，如 `9`、`1:05`、`30:29`、`1:02:03`。跨平台累计，等待输入与手动暂停不计时。点击数字暂停，圆键改为继续图标，再点恢复计时。结束后圆键保留总耗时，下面显示「全部完成」「部分完成」「未完成」或「已取消」。全部目标成功且正常退出才算全部完成。空选时按公共 SDK 判定。结果仅保留在本窗口。关闭时显示带图标的对话框。上方蓝底白字「最小化到任务栏并后台任务」恢复手动暂停并最小化。下方红底白字「完全关闭界面并结束任务」结束本轮任务并关闭。 | macOS 选择后台继续、点击黄色最小化按钮或按 ⌘M 后，顶部菜单栏显示文件夹齿轮图标。任务完成仍保留入口，单击可恢复窗口。恢复或退出后移除图标。未启动或已完成可直接关窗。手动暂停与等待输入共用扣时区间。macOS 控制本轮 PTY 进程组，等待输入时暂停输入，保护 zsh 命令替换返回码。Windows 仅控制本轮作业，冻结接口不可用时提示并保留原状态。 | [Windows 工作进程](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectSetupWorker.ps1/ProjectSetupWorker.ps1) |
| 配置进度与终端 | 行首平台名加大加粗（macOS 17 pt、Windows 12 pt），默认沿用主题文字色，仅平台整体成功后变绿。下方总耗时与左侧列表共用平台计时，未启动显示「耗时：—」，开始后按时、分、秒显示，结束时固定。公共 SDK 单独计时。各阶段标题对准本列节点，未开始灰色、进行中绿色、完成蓝色、失败红色、待处理橙色。每段连线对应右侧节点。该步骤尚未开始时显示灰色虚线，进入该步骤后改为实线，失败或待处理也保留实线。隐藏未开始的等待行与上方重复步骤摘要。线下各列独立滚动，耗时和每条子步骤连同图标在对应圆点下方居中，常驻滚动条出现时补偿占宽。正常阶段首行只显示「耗时：分:秒」，实测版本显示在子项，如 `Dart/Flutter SDK@3.50.3`、`Java SDK@21.0.13.1`。红底白色问号可查看原因、下一步和日志。底栏保留输入、异常和结束提示。「打开日志」左侧的「隐藏终端」收起整个终端和分隔条，再点「显示终端」恢复。Windows 位于「打开完整日志」左侧。 | 新窗口默认显示终端，显隐不跨窗口保存。隐藏时保留原会话，持续接收输出并写入日志。收到脚本的等待输入事件时，进度区以黄字提示。点击提示可恢复终端并输入。展开可查看期间输出，继续输入，保留手动分隔位置并能上下拖动。Windows 外置控制台回退时只切换内嵌日志区。计时随事件更新，等待输入或手动暂停时停表，结束后固定。自动高度按整行分配。Sourcetree 的纯文本输出只用于菜单回执。独立配置终端用绿色显示说明和成功信息，红色粗体提示确认。macOS 还按行首标记区分黄色警告、红色错误和紫色说明。Gradle 与 Flutter 版本详情标绿，URL 优先用蓝色下划线。保留 fzf、许可、复制、中断和末行留白。原始日志按会话保留。Windows 控制台不支持样式时回退纯文本。 | [macOS 终端](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/SetupGUIAssets/terminal.html>) · [macOS 一键配置](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】SetupFlutterProject.zsh/【MacOS】SetupFlutterProject.zsh>) · [Windows 一键配置](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectSetup.psm1) |
| Android 构建插件下载 | 一键配置和独立 Gradle 下载入口用工程固定版本执行 `help`。自动模式仅大陆出口优先选临时阿里云镜像，对已声明的 Google Maven、Maven Central 与 Gradle 插件门户按工具链坐标过滤。公共请求短暂断连时只重试插件解析，保留 Pub 结果。证书、鉴权、私库和配置错误直接返回。 | 默认按出口选路，允许镜像时交替使用镜像及工程原线路。退避间隔默认从 2 秒增加至 30 秒，取消即停。临时源仅作用于本轮 Gradle 进程，后续依赖解析再次核对出口。macOS 手选镜像时优先使用镜像，Windows 手选镜像回退时先用原线路。 | [macOS 插件](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】DownloadProjectGradle.zsh/【MacOS】DownloadProjectGradle.zsh>) · [macOS 依赖](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】ProjectDependencies.zsh/【MacOS】ProjectDependencies.zsh>) · [Windows 插件](<../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectSetup.psm1>) · [Windows 依赖](<../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectDependencies.ps1/ProjectDependencies.ps1>) |
| 配置依赖与独立构建 | Android 仅解析非测试编译和运行类路径中的外部 Maven 制品，排除本地工程输出，保留缺包错误。Apple 识别 `--[no-]config-only`，仅更新工程配置。使用 workspace 解析 Swift 包时明确传递 scheme，无法唯一确定时提示处理。 | 优先沿用工程锁定版本，依赖失败保留退出码。多平台按顺序处理，单平台失败记入结果，取消可中止后续目标。实际构建和启动仍由各自独立入口负责。 | [macOS 依赖处理](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】ProjectDependencies.zsh/【MacOS】ProjectDependencies.zsh>) · [Windows 依赖处理](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectDependencies.ps1/ProjectDependencies.ps1) |
| Android 模拟器组件 | 选择 Android 后，按 Flutter 的 SDK 搜索规则定位 avdmanager，复检 Emulator、Pixel 设备定义和符合宿主架构的 Google Play 整数 API 镜像。 | 复用完整镜像，缺项才安装至本机 Android SDK。此阶段准备组件，AVD 实例由 VS Code 或后续设备菜单创建。Windows ARM64 继续真机工具准备。 | [macOS 平台准备](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】SetupFlutterPlatform.zsh/【MacOS】SetupFlutterPlatform.zsh>) · [Windows 平台准备](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectSetupRun.ps1/ProjectSetupRun.ps1) |
| HarmonyOS 工程及工具 | 即使工程尚无 `ohos/` 也可选择。使用独立适配 SDK 与 DevEco／CLT，缺少时只生成鸿蒙平台目录，已有平台核对工程声明。 | 按用户及项目分别记录已验证的鸿蒙 SDK／工具路径。主线 FVM 可与鸿蒙 SDK 并存。macOS 使用候选 Dart 自带的离线求解器比较候选与工程要求。缺少 HAP 能力时，红字说明原因、绿字提示回车查询。工程要求取自根目录 `pubspec.yaml` 的 `environment.flutter` 和 `environment.sdk`。适配版本不符时，在当前终端按回车查询，fzf 按项目的 Flutter 和 Dart 范围筛选正式标签。用户选定后优先通过 FVM 安装，必要时回退到用户级全局鸿蒙 SDK。安装后重新核验 SDK 与 HAP 能力再继续配置。已确认无匹配时，终端展示工程约束、最新正式适配标签及可核实的 Dart 版本，首项推荐独立安装最高鸿蒙正式版，另可重新查询。复检版本仍有差距时显示 SDK 已就绪、工程待适配，保留主线绑定和工程约束，跳过鸿蒙构建并继续其他平台。设备连接、签名与实际业务运行按对应步骤确认。 | [macOS 鸿蒙准备](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】SetupFlutterRun.zsh/【MacOS】SetupFlutterRun.zsh>) · [Windows 鸿蒙准备](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/ProjectSetupToolchains.ps1/ProjectSetupToolchains.ps1) |
| <span id="sdk-network">Flutter 版本与下载源</span> | 终端显示项目声明、实际 SDK 和上游 stable。SDK 下载上下文用绿色说明、蓝色链接，落盘日志无颜色控制码。macOS、Windows 都能在主查询失败后改查另一官方地址或 CFUG 镜像，标明来源。macOS 对实际制品抽样，只有大陆出口加入 CFUG 和上海交大镜像。境外和地区未知时只在官方路线间选择，重试前复核地区。 | 查询只供当次运行参考。按项目已选 SDK 获取制品，显式来源、空值和私有 fork 沿用原配置。macOS 选路隔离测试通过，未执行真实 SDK 安装。 | [macOS 选路](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】FlutterSDK网络选路.zsh/【MacOS】FlutterSDK网络选路.zsh>) · [Windows 运行器](<../WindowsOS@Extension/【WindowsOS】从终端运行 Flutter 项目/Scripts/Action.psm1>) |
| macOS 公共依赖下载 | FVM 首次安装可从清华 Flutter Git 镜像取得已核对正式提交的源码。Homebrew 安装器、公式和 bottle 各有备选。CocoaPods CLI 可走 Brew 或 RubyGems，Bundler 可从清华取得公开 gem；公共 trunk 缺少的索引或 podspec 可按错误中给出的对象回补。 | 换源只对本次获取生效。保留已选 SDK、私有源和工程锁文件。缓存可供后续运行复用；取消后结束当前流程。 | [FVM 路由](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】FlutterSDK网络选路.zsh/【MacOS】FlutterSDK网络选路.zsh>) · [Homebrew](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】SetupHomebrew.zsh/【MacOS】SetupHomebrew.zsh>) · [CocoaPods 工具准备](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】SetupFlutterRun.zsh/【MacOS】SetupFlutterRun.zsh>) |
| 从运行菜单新建虚拟设备 | 新建 iOS、Android 或鸿蒙模拟器时，选好机型和系统镜像后输入名称，直接回车采用提示中的默认名。核对绿色清单中的机型、系统和模拟器名，阅读黄色提示后按回车确认创建并启动。名称无效或已占用时重新输入，已有实例保持原名。Windows 只提供 Android、鸿蒙。新实例就绪且所选平台复检通过后运行原工程和所选 Dart 入口。 | 虚拟设备留在平台管理器。Windows 的 Android 回执包含 AVD 名称及 serial，交接前复查 AVD 配置身份及 ADB 的实例名称。Harmony 使用本轮回执的 HDC ID。 | [macOS 随包创建器](<../MacOS@Extension/【MacOS】从终端运行 Flutter 项目/Scripts/SimulatorCreators/>) · [Windows 随包创建器](<../WindowsOS@Extension/【WindowsOS】从终端运行 Flutter 项目/Scripts/SimulatorCreators/>) |
| 运行前体检 | 两端 fzf 均使用已校验的绝对路径。选择器依赖准备期间的 PATH 调整在完成后恢复。设备选定后复核所选平台。 | macOS 保留本轮 SDK 和工程指纹。Windows 在设备选择及必要依赖准备后重新体检。新建设备完成必需检查后直达运行，已有目标仍可选其它平台后台准备。 | [macOS 体检门禁](<../MacOS@Extension/【MacOS】从终端运行 Flutter 项目/Scripts/【MacOS】Flutter运行前体检.zsh/【MacOS】Flutter运行前体检.zsh>) · [Windows 体检门禁](<../WindowsOS@Extension/【WindowsOS】从终端运行 Flutter 项目/Scripts/RunPreflight.ps1/RunPreflight.ps1>) |

## 二、<span id="validation">验证状态</span>

- 2026-12-20，macOS 已安装的联合 App 原用 12 月 18 日的空选窗口。用当前 Swift 源码重建后，窗口摘要与 12 月 19 日 Release 一致（SHA-256 前缀 `82735ee1ca7041c7`）。核验本机 Sourcetree 动作指向运行库，以菜单环境调用该脚本，并实点 Finder 文件夹右键。临时工程两次均预选 Android、iOS、MacOS、Web，计数 4，显示四行预览，其余两项未选。点击开始后在回车确认前结束测试，两次首屏 14 行相同。未执行 SDK 或依赖安装。联合 App 和 Flutter 宿主严格验签通过，正式扩展路径在 60 秒内 31 次检查均唯一启用。[终端着色与 Windows 验证范围](./右键脚本终端输出资产盘点.md#terminal-verification)

- 2026-12-19，macOS 配置窗口、启动器和任务分派通过 9 例、99 条断言。覆盖四项预选、缺少平台目录、清空后仅配置公共 SDK、运行中增减、锁定及 RN 默认空选。Release 版 `1.2.1 / 2026.12.13.1` 含 arm64 和 x86_64，严格深度验签通过。通过随包启动器从工程外打开临时工程，实屏确认初始计数 4，预览为 Android、iOS、MacOS、Web，HarmonyOS 和 WindowsOS 未选。未启动真实工程配置。窗口 SHA-256 前缀为 `82735ee1ca7041c7`。已归档构建包并移除构建目录的临时登记，连续 60 秒检查 31 次，仅原安装路径已启用。
- 2026-12-19，Windows 仪表盘、项目配置、版本、日志与工具包 5 组回归在 macOS PowerShell 7.7.1 上通过 1,074 条断言。覆盖 Android 和 Web 目录的四种组合、初始计数、预览及手动改选。临时发布包内脚本与源码一致。Windows 原生窗口和资源管理器菜单待实机验证。

- 2026-12-18，双端平台选择已改为全选／清空，保留锁定项。macOS 实点验证手动勾选、标题补齐和清空时数量为 `1 → 6 → 0`，六行始终显示，标题无箭头。窗口、启动与派发回归 9 项、99 条断言通过，覆盖运行锁、主题、语言与 RN 共享窗口。两端配置工具版本保持 `1.2.1 / 2026.12.13.1`。macOS Release 产物含 arm64 和 x86_64，严格深度验签通过。实点窗口与构建包内窗口的 SHA-256 前缀均为 `e89acd913d05cfe3`。归档解包后核对窗口和脚本，未替换本机安装，Finder 仅保留原安装的登记。
- 2026-12-18，macOS 环境和依赖回归 92 项、764 条断言通过。菜单取消用例曾超时，单测与全套复跑均通过。Windows 面板、配置和依赖在 macOS PowerShell 7.7.1 上通过 805 条断言，另 4 套相关回归通过 428 条。Windows 解包资源比对通过，原生窗口、真实下载及安装待 Windows 实机核验。
- 2026-12-18，两端均能识别日志中的两次公共仓库 TLS 断连。4 份失败的 POM 从镜像和官方获取后逐字节一致。Gradle 9.5.0 离线验证私有插件仓库与公共依赖仓库并存时不向私有插件或构建脚本仓库添加镜像。用工程配置副本及 6 个 Android 插件，以 Flutter 3.50.3、JDK 21、Gradle 9.5.0 解析 AGP 9.3.1，`help` 通过。独立验证时人为设置的 250 秒限制中止过一次 Maven 下载。恢复默认 1800 秒后用时 8 分 25 秒，根工程、应用及 6 个插件的 50 项配置全部解析通过，收到 `JOBS_PROJECT_DEPENDENCIES_RESOLVED`。未改动原工程或系统代理，未构建应用。

- 2026-12-17，Mac 已核对六平台预览及 WindowsOS 预检。窗口、启动器、配置派发、环境配置和运行模块回归通过。已更新本机联合 App，严格验签、菜单勾选校验及 60 秒扩展登记核验通过。Windows 侧在 macOS 上通过 10 套 PowerShell 测试共 1425 条断言，使用本地 Flutter 3.50.3 在临时应用生成并复用桌面目录，未覆盖原清单和业务代码。Windows 真机窗口、VS 安装授权和桌面引擎预缓存待核。

- 2026-12-17，macOS 窗口、启动与派发回归共 9 项、97 条断言通过。窗口测试连续通过两轮，覆盖虚实连线、隐藏终端时的输入提示、结束耗时和四种结果。临时工程验证真实开场、点击黄字恢复输入及取消，未安装工程依赖。已安装窗口启动成功，联合 App 严格深度验签通过。Windows Flutter 的 10 组 PowerShell 回归在 macOS 通过 1186 条断言，窗口外观及交互待 Windows 实机验证。

- 2026-12-17，圆键总耗时与节点明细居中。macOS 窗口、启动器和任务分派共 9 例、91 条断言通过，窗口测试连续两轮通过。核对 0 秒、整分、整点、跨平台、暂停与输入等待重叠，以及常驻滚动条下的居中和独立滚动。临时工程模拟计时，实测窗口显示 `9`、`30:29`、`1:02:03`。同为 1,318 pt 宽的五列进度区，首个节点中心距左边界由 249 pt 缩至 202 pt。
- 已备份并更新本机联合 App 中的窗口源码、通用程序与相关签名，程序 SHA-256 为 `a88d58b81ada10979365d3355cc9811c0bdc6d9c8b4779ac6595bdcb32c243f7`。严格验签、宿主权限、菜单配置和 60 秒内 31 次扩展登记核验通过。从安装包入口打开临时工程，五行首列、第二列分别对齐。实点开始、暂停、继续和结束，等待确认时圆键为 `0`。未确认执行 SDK 配置。Windows 在 macOS 上通过 10 组 PowerShell 测试、1,094 条断言，原生界面待 Windows 实机验证。
- 2026-12-17，启动前预览、节点对齐和平台总耗时。通过本机已安装的 OpenSetupWindow 启动临时项目，在点击开始前实测勾选两项、全选五项、显隐终端、移除 Android 后保留 iOS 和公共 SDK。五行前两列标题的中心横坐标逐列一致。窗口测试检查各行标题、节点与明细的实际位置，另核对 800 pt 窄窗口和明暗外观。模拟平台事件验证成功变绿、失败保留原色、暂停停表、结束固定和追加平台时保留末项。未下载安装 SDK 或运行真实工程配置。
- macOS 窗口、启动器、任务分派 9 例共 89 条断言通过。已备份联合 App，只更新窗口源码、通用程序及相关签名共 6 个文件，程序 SHA-256 为 `d35c4dc50ebaf97fa13d1dfaa549eccec8a7372f320dddd63de970e8080316e9`。严格验签、宿主权限、菜单配置及 60 秒内 31 次扩展登记检查通过。Windows 在 macOS 上用 PowerShell 通过 10 组、1,052 条断言，WinForms 和控制台交互待 Windows 实机验证。

- 2026-12-17，按平台分行与终端显隐。macOS 窗口、启动器、任务分派共 9 例、85 条断言通过。临时项目使用 AppKit 和随包自述验证 iOS 单选、增删 Android、五平台分行、窄窗口、显隐和「🇨🇳 繁體中文」。重新展开后在 xterm 缓冲区及 WebKit 快照中确认原回车提示。用测试进程验证收起时持续输出、原始日志写入、暂停、调整窗口、恢复 fzf 输入和拖动分隔条。阶段进展用模拟事件验证，未下载真实 SDK 或依赖。
- 本机联合 App 已备份，更新窗口源码、通用程序及签名共 6 个文件。窗口程序 SHA-256 为 `14c878514ea9a2b1a2c20c4ee4d951c6fa8af4d40d6430129d3d92d6df825758`。严格验签、宿主权限和菜单配置摘要核对通过。60 秒内 31 次检查均只有一个已启用的 Flutter Finder 扩展。锁屏时未能通过系统辅助功能完成安装后点击复测。Windows 在 macOS 上用 PowerShell 通过 10 组、1,320 条断言，待 Windows 桌面实测。

- 2026-12-16，第五轮一键配置。用临时工程从已安装的 macOS 启动器打开配置窗口，在真实自述等待回车时，系统辅助功能依次读到 iOS 单选 4 列、追加 Android 8 列、取消 Android 4 列。该工程无 Podfile。AppKit 截图复核五平台全选 16 列、横向滚动和移除平台后恢复。自述保留启动时输出，后续勾选以实时进度线和队列为准。
- macOS 窗口、启动器、任务分派共 9 例、81 条断言通过。用模拟事件验证暂停改选、平台单独锁定、同名子步骤归属、切换平台后计时与滚动保留、混选鸿蒙时移除队首及异常结束。未执行真实 SDK 安装或项目依赖下载。Windows 在 macOS 上用 PowerShell 通过 10 组、1,288 条断言，未在 Windows 桌面实测。
- 本机联合 App 已备份。更新配置窗口源码、通用程序及相关签名共 6 个文件。窗口程序 SHA-256 为 `6158fc581c0c7ac2a57e5d5ca3f431f12c19136e7492cc14432e897be0b40d7a`。严格验签、宿主权限及菜单配置摘要核对通过。60 秒内 31 次检查均只有一个已启用的 Flutter Finder 扩展。

- 2026-12-16，第四轮一键配置。macOS 窗口、启动器、分派、工程环境、Android 平台、平台依赖与共用运行模块 7 组共 140 例、1,182 条断言通过。用临时工程与真实自述核对了 iOS 单选、白天和黑夜主题、等待回车和暂停时改选，以及从后台恢复。无 Podfile 的 iOS 工程显示四列，自述没有 Java、Gradle 或 Android。用模拟事件验证带 Podfile 时的第五列、动态添加和移除 Android、逐平台锁定、公共阶段用时保留。隔离脚本覆盖空选、公共配置失败和追加平台，未在业务工程安装 SDK 或拉取真实平台依赖。
- 用临时工程把 AppKit 窗口和安装包内的真实 zsh 分派脚本接起来，模拟各平台的安装动作。空选执行公共 SDK 后结束。另一次按公共 SDK → iOS → Android 执行，途中暂停、移除并重新添加 Android，两个流程退出码均为 0。安装后从右键启动器打开独立测试窗口，系统辅助功能确认空选时开始键可用、中文菜单显示「黑夜」，点击菜单栏中带项目名的「恢复窗口」可还原窗口，随后图标移除。
- 本机联合 App 已备份，更新 Flutter 窗口、三份脚本和对应签名，共 9 个文件。macOS 12 起通用窗口支持 arm64 和 x86_64，SHA-256 为 `e52a96f31315907acf9276e5e35002a612e4f42a343541ec546fbf73b946f743`。严格验签、菜单配置摘要和宿主权限比对通过。60 秒内 31 次检查均只有一个启用的 Flutter Finder 扩展。
- Windows 在 macOS 的 PowerShell 上通过 10 组测试、1,282 条断言，另用两个进程验证公共配置 → Web → Android → 结束。未在 Windows 实机验证 WinForms、控制台嵌入和安装。

- 2026-12-16，第三轮一键配置。macOS 的窗口、启动器、工程环境、分派、Android 平台、平台依赖与共用运行模块共 7 组 134 例、1,086 条断言通过。AppKit 配合模拟事件验证五列滚动、按钮动画、暂停和主题。1040 × 780 pt 窗口内将平台工具链滚到底，五列偏移量依次为 0、0、124、0、0 pt，末行完整，标题、进度线和终端不动。WKWebView 已检查 URL 和版本着色、换行、滚动及备用屏幕。
- Gradle 9.5.0 临时离线工程复现 `:app:debugAndroidTestCompileClasspath` 多变体冲突。修改后解析通过，故意缺少主依赖时仍失败。只读核对业务工程的共享 `Runner` scheme 和所给 Flutter 帮助文本。已安装包对临时工程的 `--check` 通过，使用本机 Flutter 3.50.3 离线验证 Android 和 Xcode 工具链通过。另用全新临时 iOS 工程执行已装脚本，Flutter `--config-only --no-codesign` 与 Xcode `-resolvePackageDependencies -workspace … -scheme Runner` 通过，解析了两个本地 Swift 包，未生成 `.app`。未在业务工程执行整套配置，未实际安装 Pods 或验证远程包下载。
- 已备份本机联合 App，以安装时最新版本保留其它扩展。更新 Flutter 窗口、终端、三份脚本和相关签名，共 10 个文件逐项校验通过。macOS 12 起的 arm64 和 x86_64 窗口 SHA-256 为 `57d5a697286615356043957f1018116bc3bacfc37c06726a7a8dd17fc20f7fa2`。严格验签、宿主权限与菜单配置检查通过。FinderSync 60 秒内 31 次均为原路径唯一启用。已装启动器实测临时工程开窗、菜单开合、圆键位置、项目路径切换及关窗。未点击真实 Finder 右键菜单，已打开窗口须重开。
- Windows 在 macOS PowerShell 下通过 10 组隔离测试，共 1,264 条断言。原生桌面、控制台嵌入与实际安装待 Windows 实机验证。

- 2026-12-16，第二轮窗口和菜单验收。macOS 窗口与启动器 4 例 55 条断言通过，覆盖四种主题、十语及跟随系统、800 pt 窄窗、项目名与路径、菜单开合及阶段颜色。未开始的明细列测得高度为 0，阶段区仅占 64 pt。实际输入等待、暂停与继续、关闭及终端末行回归通过。
- macOS 脚本定向回归 14 例 123 条断言通过。对待装脚本另用真实 fzf、PTY 验证 4 例 25 条断言。在 AppKit 和 WKWebView 中用临时工程走通 Flutter → Java → 返回 → 退到终端 → 回车重进 → 下载线路，确认重新打开时仍停在第二项，未启动 SDK 安装。
- 本机联合 App 已备份，按原路径更新窗口源码、通用可执行文件及四份 zsh 的菜单差异。保留安装包原有下载线路，未同步工作区中的其它下载、代理或工具链修改。沿用 1.2.1（2026.12.13.1），以 BuildSetupWindow.zsh 构建 macOS 12 起的 arm64 和 x86_64 窗口，SHA-256 为 `fd00bc526299f1efd61c5543d66ae4faa4ac076ed96bf09fd597a8d86b00ac84`。六份资源及四个签名相关文件摘要一致，宿主权限与菜单配置不变，窗口、宿主及联合 App 严格验签通过。FinderSync 在 60 秒内 31 次均为原路径唯一启用。从已装启动器打开临时工程，实测菜单开合、圆键位置、项目名及路径切换与关窗。未点击真实 Finder 菜单，未修改业务工程。旧窗口继续使用启动时的程序。
- Windows 在 macOS 的 PowerShell 下通过配置、版本及打包共六套隔离回归，834 条断言通过。另以真实 fzf 检查默认焦点、返回、重进和取消。Windows 原生窗口、作业冻结、终端末行、资源管理器和部署待 Windows 实机验收。

- 2026-12-16，第一轮 macOS 一键配置。窗口与启动器回归共 4 例 53 条断言。真实 WKWebView 另测明暗外观、滚动和窗口尺寸共 16 组，最后一行下方至少保留 8 px。用真实 PTY、fzf 和临时脚本验证开合、切换、计时、命令替换返回码、暂停、继续、两条关窗路径和忽略中断时的退出兜底。
- 2026-12-16，第一轮本机联合 App 备份与定向更新。用 BuildSetupWindow.zsh 从同包 Swift 源码构建 macOS 12 起的 arm64 和 x86_64 窗口。版本沿用 1.2.1（2026.12.13.1），本次窗口 SHA-256 为 `a0237729dace1f4e544ea73131840d2237b8fb433cc73449ddf8aacd912952c4`。三份资源及签名相关文件核对一致，宿主权限与菜单配置未变，联合 App、宿主、窗口均通过严格签名验证。FinderSync 连续 60 秒共 31 次均在原路径唯一启用。用已安装的启动入口打开临时项目，验证名称和绝对路径切换及正常关闭。用同一二进制的隔离副本和模拟任务实点蓝、红按钮，确认最小化后仍有输出、结束后窗口和子进程退出。既有会话不热更新。未点击 Finder 右键实单，未运行真实工程配置。
- 2026-12-16，第一轮 Windows 在 macOS 上用 PowerShell 运行四套隔离回归，共 503 项通过，内嵌 C# 编译通过。Windows 原生 WinForms、作业冻结与恢复、控制台末行、资源管理器入口及部署待验。

- 2026-12-15，MacOS 独立、聚合与本机已安装版分别通过 21 项 Shell、3 项 JXA 检查。三处资源与聚合源码逐字节一致，签名、授权、扩展登记通过，保留其它功能。Windows 脚本 1,062 条断言通过，未部署到 Windows。实际宿主主入口和三个示例源码已核对。两套 SDK 下的主工程和两个独立示例依赖索引均有效。鸿蒙两个示例通过插件检查，主工程仍因[13 个第三方插件](<../../../JobsBaseConfig/JobsBaseConfig@JobsFlutterBaseConfigDemo/.项目相关报告/Flutter-App骨架资产盘点.md#ohos-plugin-check>)停止，保留逐项检查。未做 Finder 鼠标点按、签名真机或 Windows 原生验收。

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
- 实测使用已安装包内的运行脚本，从终端实际按键选中新建 iPhone 18 Pro（iOS 27.2）。当时选完系统即创建并启动，Flutter 识别同一 UDID 后通过运行前体检，以 `-t` 启动原 `lib/demos/表格弹出菜单/弹出框@表格.dart`。Xcode 构建完成并收到 `app.started`，停止测试会话后收到 `app.stop`，退出码为 0。模拟器实例已保留。
- Windows 五套 PowerShell 定向测试共 556 个断言通过。包含独立与聚合 release 隔离复制、真实子 PowerShell 参数与回执，以及两份运行器分别验证新建 Android／Harmony 后将同一 Dart 文件交给精确设备、跳过其它平台的可选提示和 Android 端口复用拦截。补验 8 项真实 fzf 终端按键。Windows Explorer、Win32 后台宿主及真实 Android／Harmony 模拟器待 Windows 实机验证。
- 全量安装测试仍报告与 Flutter 无关的执行权限菜单名称和快捷入口管理器模板断言差异。macOS 和 Windows 部分旧模拟器测试在干净基线上也复现失败；以上数字为本轮通过的定向验证。
- 真机与模拟器详情的刷新通过 macOS、Windows 夹具。回归覆盖已显示设备后重新扫描、去除失效条目、添加新候选，以及把创建入口留在末行。macOS Finder 菜单标题与私有参数通道测试通过，联合 App 中的运行器、配置助手和 Android 设备列表资源已更新并核对。Windows Explorer 点击及真实设备刷新待实机验证。

## <span id="jobs-toc-heading-4" data-jobs-toc="v2">Windows 运行终端的 URL 样式</span><!-- jobs-toc:heading-end -->

Windows 独立运行器和聚合动作的终端展示器使用相同实现。链接保持 IPv6 方括号、查询串和成对括号，链接结束后恢复该行原有 ANSI 样式。空值 `NO_COLOR`、Sourcetree 与重定向输出使用纯文本，SDK 原始数据和日志保持原来路径。PowerShell 隔离回归共 142 条断言通过，Windows 原生 Explorer 点击和控制台表现待验。[展示入口与测试说明](<../WindowsOS@Extension/【WindowsOS】从终端运行 Flutter 项目/Scripts/RunPreflight.ps1/RunDisplay.ps1/README.md>)

<a id="🔚" href="#前言">返回首页</a>
