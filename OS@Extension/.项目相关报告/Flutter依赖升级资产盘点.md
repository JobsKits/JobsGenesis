# Flutter 项目依赖升级资产盘点

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、入口与执行](#jobs-toc-heading-2)
- [二、依赖分组与升级范围](#jobs-toc-heading-3)
- [三、源码与验证](#jobs-toc-heading-4)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：31（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

适用范围为 macOS Finder、Windows 文件资源管理器和 macOS Sourcetree 的 Flutter 工程右键菜单。Finder 与 Explorer 终端提示及成功输出于 2026-12-11 复核。

## <span id="jobs-toc-heading-2" data-jobs-toc="v2">一、入口与执行</span><!-- jobs-toc:heading-end -->

| 入口 | 行为 | 默认、持久化与生命周期 |
| --- | --- | --- |
| [macOS Finder](<../MacOS@Extension/【MacOS】Flutter 工具/README.md#dependency-upgrade>) | 选中 Flutter 工程根目录 → Flutter开发相关辅助工具 → 升级 Flutter 项目依赖。提供全部和九个单组入口，打开独立 Terminal 会话。 | 复用项目绑定 FVM SDK，未声明 FVM 时使用已记录或当前可用 Flutter。叶子开关随既有扩展管理配置保存。 |
| [Windows 文件资源管理器](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/README.md#dependency-upgrade) | 同一菜单路径，提供全部和七个单组入口，打开独立 CMD。Windows 11 从「显示更多选项」进入。 | 复用项目绑定 FVM SDK，未声明 FVM 时可复用已记录的系统 Flutter。叶子开关随已安装包保存。 |
| [macOS Sourcetree](<../../JobsCommand@SourceTree/SourceTree@MacOS/【MacOS@SourceTree】⬆️升级 Flutter 项目依赖.command/README.md>) | 仓库右键 → 自定义操作 → 升级 Flutter 项目依赖。先验证 `$REPO` 根的 `dependencies.flutter.sdk: flutter`，不向子目录搜索。通过后在 Terminal 打开全部依赖升级计划。 | 通过 Sourcetree 当前用户动作配置持久化。普通 Git、纯 Dart 与坏清单直接跳过。Terminal 复核工程、使用随包升级脚本，显示分组升级计划，提示整段红色加粗，直接回车执行。其它输入或 EOF 取消。 |
| Finder／Explorer 全部或单组升级 | 启动后显示选中工程、依赖计划和跳过原因。支持样式的交互终端整行红色加粗提示精确输入 `YES`，回车、其它输入或 EOF 取消。每组以 `====================` 分隔，子组也有独立标题。 | 带确认的运行在工程 `.dart_tool` 持有互斥锁。命令原始输出实时显示，脚本的 `[完成]` 行与汇总中的已完成数量使用绿色加粗。纯文本模式保留相同文字。全部升级中单组失败后继续其它组，最终退出码为非零。确认只用于本次运行。 |

## <span id="jobs-toc-heading-3" data-jobs-toc="v2">二、依赖分组与升级范围</span><!-- jobs-toc:heading-end -->

| 日志组 | 检测来源 | 实际行为 |
| --- | --- | --- |
| Dart／Flutter Pub | `pubspec.yaml`、`pubspec.lock` | `flutter pub upgrade` 更新声明范围内的直接、开发和间接依赖。改版约束由项目维护。Pub workspace 从根目录执行。 [Dart Pub 文档](https://dart.dev/tools/pub/cmd/pub-upgrade) |
| Android | `android/`、Gradle Wrapper、根及 `app` 的 Gradle 脚本和锁文件 | 用项目现有仓库解析常规直接 Maven 声明的同主版本稳定发布，0.x 限同次版本。验证升级后的依赖图和已启用的锁。解算失败恢复受控的声明和锁文件。严格约束、版本目录、复杂 DSL、Gradle Wrapper、AGP 和 Kotlin 插件由工程维护。 |
| iOS、macOS | `Podfile`、`Package.swift` 或已声明 Swift Package 的 Xcode 工程 | CocoaPods 执行 `pod update`。独立 Swift 包执行 `swift package update`。Xcode 工作区先选择项目共享 Scheme，再将锁文件备份到工程 `.dart_tool` 重新解算，失败时恢复原锁。无法确定 Scheme 时保留原锁并报告候选。使用 macOS 的 Xcode／Swift 工具。 [CocoaPods 文档](https://guides.cocoapods.org/using/pod-install-vs-update.html) · [Xcode 包依赖文档](https://developer.apple.com/documentation/xcode/adding-package-dependencies-to-your-app) |
| OpenHarmony | `ohos/oh-package.json5` | `ohpm update --all-modules` 按清单更新工程和模块。 [OHPM 文档](https://developer.huawei.com/consumer/en/doc/HarmonyOS-Guides/ide-ohpm-update/) |
| Web／JavaScript | 根目录或 `web/` 的 `package.json`、包管理器声明或锁文件 | 选择 npm、pnpm、Yarn 或 Bun，通过各自的升级命令执行。同一清单出现冲突的包管理器时列为跳过。 |
| Linux、Windows、其他项目依赖 | 平台目录、工程根目录及工程内的本地 Pub 包 | 识别 Cargo、vcpkg、Conan 2。识别工程根或平台的 Bundler。Cargo 更新锁文件，vcpkg 更新 registry baseline，Conan 2 重新生成依赖锁。硬编码在 CMake `FetchContent` 或 `ExternalProject` 中的引用列出手工维护提示。Windows 菜单将 Linux 与 Windows 分列，也可从全部升级进入。单独选择 Linux 时只规划该平台的依赖。 |

截图工程只读预检发现 Pub、Android Gradle、Android Bundler、iOS 与 macOS CocoaPods、iOS Xcode Swift Package，以及本地 OCR 插件两处 Cargo 清单。

## <span id="jobs-toc-heading-4" data-jobs-toc="v2">三、源码与验证</span><!-- jobs-toc:heading-end -->

- macOS 使用 [Finder 菜单](<../MacOS@Extension/【MacOS】Flutter 工具/JobsFlutterToolsFinderSync/FinderSync.swift>)、[Terminal 分发器](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/【MacOS】DispatchFlutterTools.zsh/【MacOS】DispatchFlutterTools.zsh>)和[随包 Dart 脚本](<../MacOS@Extension/【MacOS】Flutter 工具/Scripts/Tools/DependencyUpgrade/FlutterDependencyUpgrade.dart>)。隔离 Debug 构建、资源字节核对、宿主与扩展严格签名校验通过。Finder 菜单和宿主运输通过 1,334 条断言，分发器通过 15 条隔离断言。本机 Finder 仍需部署新构建后核验。
- Windows 使用 [Explorer 菜单表](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/FlutterToolsMenu.h)、[CMD 动作模块](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/Action.psm1)和[随包 Dart 脚本](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/Scripts/DependencyUpgrade/FlutterDependencyUpgrade.dart)。C++ 菜单结构检查、PowerShell 选择器 160 条断言、打包与分发 221 条断言通过。7 项动作在隔离路径中复核参数、FVM 优先级和退出码。实际 Windows Explorer、Windows PowerShell 5.1 与 CMD 批处理工具执行待验。
- 两端 Dart 分析通过，随包的两份 Dart 文件逐字节一致。用替身命令验证确认／取消、九组分隔、失败后继续和 Xcode 锁恢复。Android 使用真实 Gradle 9.5.0 与本地 Maven 仓库验证两条版本升级及锁文件更新，约束冲突时逐字节恢复声明和锁文件。截图工程仅做只读预检。
- 2026-12-11 使用临时工程、替身命令及伪终端通过 28 项隔离检查，覆盖 MacOS 分发器和 Windows 随包 Dart 的确认、取消、成功、失败退出码及纯文本降级。Windows PowerShell 包装器通过语法检查、原有打包分发测试和控制台模式替身测试。原生 Explorer／CMD 运行待验。
- 2026-12-11 本机应用程序中的 FlutterTools 已更新。随包脚本与源码逐字节一致，联合 App 签名、唯一启用路径和 57 项菜单配置已核对。直接调用已安装分发器，通过伪终端及替身命令验了绿色完成、失败和禁色取消。实际 Finder 点击未重跑，未执行真实项目依赖升级。
- macOS Sourcetree 已安装并正常重载，升级动作位于重新拉取依赖之后、自动生成代码之前。实点 Flutter Demo 后 Sourcetree 确认已交接 Terminal，实点普通 Git 仓库 `JobsGenesis` 显示跳过。隔离 PTY 使用真实 Dart 验证计划、特殊字符路径和回车取消零写入。运行库与备灾库脚本和资源一致，35 条旧动作的配置及相对顺序核对通过。实际项目依赖保持未执行升级。
- 2026-11-24 修复 Sourcetree 在带 `.java-version` 的工程中退出 127。启动器直接按脚本资源目录加载两个模块，并随包提供 Java 绑定所需的只读项目识别器。Terminal 接收单行命令并保留退出码。截图工程复现旧版失败，已安装修复版用实际 Dart 跑到升级确认，回车取消后退出 0。普通仓库跳过和双份源码一致性复验通过。
- Sourcetree 确认提示改为整段红色加粗，输入前复位。已装入口通过 12 组 PTY 回归与 113 项断言，覆盖空回车触发一次替身升级、非空输入及 EOF 取消、禁色和输出重定向。截图工程复核红字和取消通过，抽查清单与锁文件哈希一致。
- 用户提供的实跑日志显示 iOS Swift Package 工作区漏传 `-scheme`，恢复原锁后汇总为完成 7 组、失败 1 组、跳过 4 组。Sourcetree 已更新运行库与备灾库，扩展源码已同步。隔离工程使用真实 Xcode 将本地 Git 包从 1.0.0 升至 1.1.0，强制失败恢复原锁。两个入口版本各 7 项隔离回归覆盖 Scheme 选择和恢复。截图工程只读确认可选 `Runner`，本次未重跑其依赖升级。
- macOS 扩展全局历史回归仍有旧动作标题、文档和其它独立包快照差异。Windows 的既有鸿蒙配置端到端回归在本机隔离环境的 fzf 步骤以退出码 2 结束。上述结果按实际覆盖记录。

<a id="🔚" href="#前言" style="color:green; font-weight:bold;">点我回到首页</a>
