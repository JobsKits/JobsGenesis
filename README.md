# JobsGenesis 脚本与开发工具

![Collection Developer Tools](https://img.shields.io/badge/collection-Developer%20Tools-0369a1)

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#jobs-toc-heading-1)
- [一、运行与交互约定](#jobs-toc-heading-2)
- [二、功能分类与入口导航](#feature-navigation)
- [三、使用方式](#jobs-toc-heading-4)
- [四、执行范围与结果](#jobs-toc-heading-5)
- [五、环境准备与排查](#jobs-toc-heading-6)
- [六、Git 父／子仓管理面板](#submodule-scripts)
  - [【MacOS】🧩Git仓库管理.command](#jobs-toc-heading-8)
  - [【Windows】🧩Git仓库管理.cmd](#jobs-toc-heading-9)
  - [6.3、文档目录过滤器](#%E6%96%87%E6%A1%A3%E7%9B%AE%E5%BD%95%E8%BF%87%E6%BB%A4%E5%99%A8)
- [七、目录结构](#repository-layout)
- [八、缓存与构建产物清理入口](#cache-cleanup)
- [九、跨平台脚本审计](#script-audit)

</details>
<!-- jobs-toc:end -->

[本次脚本统一审查](./.项目相关报告/脚本统一审查.md)。

## <span id="jobs-toc-heading-1" data-jobs-toc="v2">🔥 <font id=前言>前言</font></span><!-- jobs-toc:heading-end -->

> 当前总行数：126（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

JobsGenesis 是 Jobs 自维护的开发与系统工具集合，覆盖 Git 子模块管理、Flutter / iOS 工程、系统配置、文件与媒体处理、Python 桌面工具和桌面右键扩展。

**最低支持系统：** [**Windows**](https://www.microsoft.com/windows) **10 64 位（x64）**。这是当前最低支持目标；具体最低 build 尚未锁定，完整实机兼容性仍待验证。

## <span id="jobs-toc-heading-2" data-jobs-toc="v2">一、运行与交互约定 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

先按下表选择功能，再阅读对应目录的 README 和脚本运行时自述。

**平台与版本边界：** `WindowsOS/`、[**Windows**](https://www.microsoft.com/windows) 打包入口和 `.exe` 仅表示平台，不代表 XP 至 Windows 11 全版本兼容。[右键扩展](./OS@Extension/WindowsOS@Extension/README.md#windows-compatibility)以 Windows 10 / 11 为目标，要求 [**Windows PowerShell**](https://learn.microsoft.com/powershell/) 5.1 Desktop；[Python 桌面工具](./JobsPythonTools.py/README.md#windows-compatibility)多数采用 [**Qt 6**](https://doc.qt.io/qt-6/)，以 Windows 10 / 11 x64 为目标。旧系统、32 位和 ARM64 的限制分别见对应说明；目标系统及依赖要求不等于已经通过实机验收。

- 本仓 Git 配置统一在[隐藏源码目录中的 Python 管理面板](./.Git仓库管理/README.md)操作；根目录仅保留 MacOS / Windows 相对路径启动入口。
- GUI 启动只读取仓库状态；选择子仓和功能、预览计划，再明确确认才写入。下载可能联网，对齐指针会修改所选 gitlink 的暂存区。
- 日志显示实际执行结果；取消不会撤销已完成步骤。源码与本机产物、另一端待验状态见[资产盘点](./.项目相关报告/Git父子仓管理-界面资产盘点.md)。
- 各子仓原有脚本继续遵循自己的内置自述、确认与依赖规则；本面板不替代其独立功能。

## 二、<span id="feature-navigation">功能分类与入口导航</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 根目录功能 | 具体可以做什么 | 输入与结果 |
| --- | --- | --- |
| [Git 父／子仓管理面板](#submodule-scripts) | 集中下载子模块、对齐父仓提交指针、发现并登记独立子仓 | 进入只扫描；写操作先预览并确认，不自动提交或推送 |
| [缓存与构建产物清理](#cache-cleanup) | 通过现有双端系统扩展使用清理能力 | 已移除本仓重复清理脚本，管理入口见第八章 |
| [跨平台脚本审计](#script-audit) | 对 Shell、Python、JavaScript、PowerShell 做语法检查，标明无法验证的文件 | 默认只输出终端结果；可指定扫描目录、并发数、严格模式及 JSON 报告 |

各工具分类的功能范围与入口见[功能导航](#feature-navigation)，真实目录关系见[目录结构](#repository-layout)。本仓直接维护的脚本由本页说明，子仓独立功能在其就近 README 展开参数、交互、产物和限制。

| 功能目录 | 功能覆盖 | 运行入口 |
| --- | --- | --- |
| [Flutter](./JobsCommand@Flutter/README.md) | SDK / FVM 环境、项目创建与依赖、Android / iOS / 鸿蒙构建、资源与工程辅助 | 按 macOS / Windows 和功能分类选择脚本 |
| [Git 工具](./JobsCommand@Gits/README.md) | 仓库下载、子模块登记与关联、历史与分支操作、远端地址及附件处理 | 对应功能目录内的脚本 |
| [通用工具](./JobsCommand@Others/README.md) | 文件统计、搜索替换、权限与应用运行、时间戳、截图、键盘记录、计划任务 | `Others@MacOS/` 内各独立功能包 |
| [iOS](./JobsCommand@iOS/README.md) | CocoaPods 安装 / 源 / 发布、工程分析、模拟器、图标、打包及重签名 | CocoaPods、配置、其它和打包分类目录 |
| [系统与开发配置](./JobsConfigOS/README.md) | 新系统初始化、终端命令、编辑器、代码片段、快捷键与 AI 工具配置 | 新系统入口或各配置子仓独立入口 |
| [Python 桌面工具](./JobsPythonTools.py/README.md) | 用量 / 流量 / 系统监控、账号工具、Mock、远程主机、局域网文件服务与 IPA 工具 | 各工具运行或平台打包入口 |
| [Shell 工具](./JobsCommand@Sh/README.md) | Shell 环境、开发工具安装及数据库等本机维护操作 | 平台目录内对应功能入口 |
| [macOS Finder 扩展](./OS@Extension/MacOS@Extension/README.md) | 文件与路径操作、编辑器 / 终端启动、Git 与 Flutter 工作流、模拟器与代码地图 | 总安装器或独立功能目录的安装 / 卸载入口 |
| [Windows 右键扩展](./OS@Extension/WindowsOS@Extension/README.md) | 资源管理器右键、项目运行与构建、SDK 管理、编辑器 / 终端和 Git 工具 | 总菜单或独立包的安装 / 卸载入口 |
| [Sourcetree 动作](./JobsCommand@SourceTree/README.md) | 自定义动作菜单、Git 操作、编辑器启动及 Flutter 工程运行 / 构建 | 安装菜单后使用动作，或直接运行对应脚本 |

## <span id="jobs-toc-heading-4" data-jobs-toc="v2">三、使用方式 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

MacOS 双击根目录 [【MacOS】🧩Git仓库管理.command](./【MacOS】🧩Git仓库管理.command)；Windows 双击 [【Windows】🧩Git仓库管理.cmd](./【Windows】🧩Git仓库管理.cmd)。入口由自身位置找到隐藏源码目录 `.Git仓库管理/`，传入当前父仓，不依赖终端所在目录，也不是 Finder 替身或固定路径快捷方式。

首次未有本平台产物时，按[面板说明](./.Git仓库管理/README.md#build)运行该平台构建入口；已有产物通过 `latest-macos.json` / `latest-windows.json` 定位。源码运行、构建依赖、三项操作和错误处理集中在该说明，不再维护三份根脚本的参数表。

## <span id="jobs-toc-heading-5" data-jobs-toc="v2">四、执行范围与结果 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

| 功能 | 联网与写入边界 | 结果如何确认 |
| --- | --- | --- |
| 扫描 / 刷新 / 预览 | 读取目录、`.gitmodules` 与 Git 状态 | 检查子仓、状态和计划；空列表可重新扫描 |
| 下载子模块 | 更新所选已登记子模块，可递归；默认跟随远端分支最新，取消该选项才依据父仓固定提交 | 查看日志和实际提交；脏工作区或冲突停止，不强制舍弃修改 |
| 对齐父子仓引用 | 将所选子仓当前 HEAD 精确登记到父仓 gitlink 索引 | 审阅暂存区差异；保留其它已有暂存内容 |
| 补齐 .gitmodules | 登记发现的独立子仓及必要关联，保留已有配置 | 检查计划、备份与最终 Git 状态 |
| 审计 | 不执行脚本业务；只有 `--json` 写指定报告 | 查看通过 / 失败 / 未验证、退出码及可选报告 |

上述面板操作不自动提交、推送、清理缓存或修改全局 Git 配置。跨平台源码和入口齐备不代表 Windows 已实际构建或运行。

## <span id="jobs-toc-heading-6" data-jobs-toc="v2">五、环境准备与排查 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

Git 管理面板的成品携带 Python 与图形依赖，运行仍需本机健康的 Git；源码和构建环境要求见[面板说明](./.Git仓库管理/README.md#environment)。面板不依赖 fzf、Homebrew 或旧 Shell 脚本。审计器使用本机已有解释器，缺失的检查器记为未验证。

运行失败时先查看终端指出的仓库或文件路径与日志，再处理依赖、权限、分支或未提交状态。语法检查可以使用[跨平台审计器](#script-audit)，开发回归入口及隔离范围见 [Tests/README.md](./Tests/README.md)。语法通过不等于实际安装、构建、网络或 GUI 功能已经验收。

[**Homebrew**](https://brew.sh/) 安装路径由用户选择：已有可运行安装时复用；确实需要安装时先强提示，只有精确输入大写 `YES` 才选择系统标准目录，其它输入或直接回车选择当前用户的 `.local/homebrew`。`YES` 只表示选择路径，权限与密码由官方安装器实际处理；有管理员权限也可以选用户目录。选定路径失败立即停止，不自动切换；`Ctrl+C` / 输入结束取消整个任务。

Homebrew 的发现、健康检查、安装路径选择与复检均封装在每个相关脚本自己的函数中。

负责安装 / 构建的 Python 启动入口在各自文件内封装完整的 Homebrew → Python → 虚拟环境自检流程；独立复制脚本不需要额外的环境支持文件或同步工具。[只读审计入口](#script-audit)直接使用已有 Python，不安装或升级环境。

**隔空投送与跨机分享：** 独立 App 的启动脚本、图标和辅助资源应包含在 App 内；系统可能通过 [App 路径隔离](https://developer.apple.com/forums/thread/724969)从临时位置运行收到的 App，单纯改为相对路径仍不能保证找到 App 旁的外置文件。确需外置工程的 [Finder 管理入口](./OS@Extension/MacOS@Extension/Scripts/README.md#logs-and-troubleshooting)使用运行时包目录，直接打开 App 无法定位时选择同时含同名 App 与 `Scripts` 的原始目录；取消不执行安装或卸载。

分享源码功能包时保留入口、源码、配套脚本和资源的相对结构；构建输入按脚本或配置文件位置解析，用户配置与缓存按目标机器的当前用户目录解析。已有打包产物不会因源码或模板改动自动更新，分享前应由对应打包入口重新生成，并在目标机器检查系统版本、架构及业务依赖。迁移目录、特殊字符和模拟隔离测试只能证明对应路径分支，不能代替真实隔空投送、目标机启动及完整业务验收。

## 六、<span id="submodule-scripts">Git 父／子仓管理面板</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

<strong id="submodule-quick-look">当前子仓配置：跟随父仓所在平台</strong>

本仓通过 [.gitmodules](./.gitmodules) 管理 10 个直接子仓；`OS@Extension/` 是分类目录，其中两个扩展仓仍直接属于本父仓。`path` 是本地目录，`url` 使用真实远端仓名，例如：

```ini
[submodule "SourceTree.command"]
    path = JobsCommand@SourceTree
    url = ../SourceTree.sh.git
    branch = main
```

| 父仓地址 | 该子仓解析地址 |
| --- | --- |
| `https://github.com/JobsKits/JobsGenesis.git` | `https://github.com/JobsKits/SourceTree.sh.git` |
| `https://gitee.com/JobsGo/JobsGenesis.git` | `https://gitee.com/JobsGo/SourceTree.sh.git` |
| `ssh://git@git.example.com:2222/team/JobsGenesis.git` | `ssh://git@git.example.com:2222/team/SourceTree.sh.git` |

前两行对应 [**GitHub**](https://github.com) / [**Gitee**](https://gitee.com)；第三行仅为自建服务的解析示例。目标平台必须已存在对应仓库及父仓引用的提交。新面板保留已有 URL、分支和扩展字段，不自动替换平台、协议或来源；例外见[多平台检查报告](./Git子模块多平台检查报告.md#exceptions)。

### <span id="jobs-toc-heading-8" data-jobs-toc="v2">[【MacOS】🧩Git仓库管理.command](./【MacOS】🧩Git仓库管理.command)</span><!-- jobs-toc:heading-end -->

> **目的：** 打开本仓 Python 管理面板，集中处理子模块下载、父仓引用和 `.gitmodules` 登记。

- 按启动器自身位置解析工程，通过相对清单定位最新 MacOS App，并传入当前仓库。
- 面板默认只扫描；勾选子仓后选择功能，预览计划，再明确确认执行。
- 查看结果与日志，需要提交时自行审阅暂存区；面板不自动提交或推送。

### <span id="jobs-toc-heading-9" data-jobs-toc="v2">[【Windows】🧩Git仓库管理.cmd](./【Windows】🧩Git仓库管理.cmd)</span><!-- jobs-toc:heading-end -->

> **目的：** 在 Windows 使用同一套 Python 功能和安全边界。

- 通过 Windows 原生入口按相对清单定位本平台 EXE，并传入当前仓库。
- 尚无本平台产物时显示构建指引，不借 MacOS 包冒充 Windows 成品。
- 与 MacOS 共用源码、十语言及三种主题；本轮 Windows 实机状态另见[资产盘点](./.项目相关报告/Git父子仓管理-界面资产盘点.md)。

<strong id="readonly-submodule-mode">下载依据与旧入口差异</strong>

默认勾选“跟随远端分支最新提交”和递归；取消前一项时按父仓记录的固定提交下载。新面板不拉取入口父仓、不自动舍弃本地修改、不继承旧脚本自动提交开关；完整功能和当前限制见[面板说明](./.Git仓库管理/README.md#operations)。本仓只保留当前 GUI 作为 Git 管理入口，不保留可运行的旧终端后端。

### 6.3、<span id="文档目录过滤器">文档目录过滤器</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

<strong id="markdown-toc-sync">文档目录过滤器</strong>

本地编辑保留 `[toc]`，现有 [**Git**](https://git-scm.com/) 过滤器按精确清单转换已登记文档。需要配置或修复时使用[独立目录配置工具](./JobsConfigOS/【MacOS】🌍JobsMacEnvVarConfigs/scripts/【MacOS】⚙️配置全局Markdown目录过滤器.command/README.md)。Git 管理面板不安装全局过滤器或其它开发环境。

## 七、<span id="repository-layout">目录结构</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

本仓 Git 配置集中到[隐藏源码目录](./.Git仓库管理/README.md)，根目录只保留两个平台启动入口；各工具子仓的脚本用途和执行流程在各自 README 中说明。`OS@Extension/` 是普通分类目录，没有独立 Git；其中两个扩展仓仍由本仓直接登记和管理。

`JobsCommand@Flutter`、`JobsCommand@Gits`、`JobsCommand@Others`、`JobsCommand@Sh`、`JobsCommand@SourceTree` 分别使用同名前缀的双端目录：`Flutter@MacOS/` / `Flutter@WindowsOS/`、`Gits@MacOS/` / `Gits@WindowsOS/`、`Others@MacOS/` / `Others@WindowsOS/`、`Sh@MacOS/` / `Sh@WindowsOS/`、`SourceTree@MacOS/` / `SourceTree@WindowsOS/`。Windows 使用原生 PowerShell 与可双击 `.cmd`；iOS 模拟器、Xcode 与 Apple 专属工具链入口只保留在 macOS；各子仓 README 列出逐项功能对照、平台排除及验证边界。

| 路径 | 职责 |
| --- | --- |
| [JobsCommand@Flutter/](./JobsCommand@Flutter/README.md) | Flutter 环境、工程、构建与常用工具脚本。 |
| [JobsCommand@Gits/](./JobsCommand@Gits/README.md) | Git 下载、关联、历史、迁移等操作脚本。 |
| [JobsCommand@Others/](./JobsCommand@Others/README.md) | 通用文件处理与终端工具脚本。 |
| [JobsCommand@Sh/](./JobsCommand@Sh/README.md) | Shell 工具与环境安装脚本。 |
| [JobsCommand@iOS/](./JobsCommand@iOS/README.md) | iOS 开发环境、工程维护、安装与构建脚本。 |
| [JobsConfigOS/](./JobsConfigOS/README.md) | 系统、编辑器、代码片段及 Codex 等配置子仓。 |
| [JobsPythonTools.py/](./JobsPythonTools.py/README.md) | Python 工具子仓及跨平台运行、打包入口。 |
| [OS@Extension/MacOS@Extension/](./OS@Extension/MacOS@Extension/README.md) | Finder 扩展工程及打包、安装入口，一级功能目录以 `【MacOS】` 开头。 |
| [JobsCommand@SourceTree/](./JobsCommand@SourceTree/README.md) | Sourcetree 自定义动作、维护脚本及菜单资源。 |
| [OS@Extension/WindowsOS@Extension/](./OS@Extension/WindowsOS@Extension/README.md) | Windows 资源管理器右键扩展及组合安装入口，一级功能目录以 `【WindowsOS】` 开头。远端仓名为 `WindowsOS_Extension`。 |
| [.gitmodules](./.gitmodules) | 子仓路径、克隆地址和跟踪分支登记。 |
| [隐藏源码目录](./.Git仓库管理/README.md) | Python 源码、平台构建入口、本机产物与旧版源码归档；根平台启动器使用相对路径。 |
| [.项目相关报告/](./.项目相关报告/Git父子仓管理-界面资产盘点.md) | GUI 资产盘点、当前验证状态及其它仓库维护报告。 |
| [🔎审计脚本.py](./🔎审计脚本.py) | 独立跨平台审计入口，默认只输出终端结果；参数见[第九章](#script-audit)。 |
| [Tests/](./Tests/README.md) | 隔离回归测试源码及留存报告；审计脚本运行时不依赖此目录，也不自动生成它。 |
| [Git子模块多平台检查报告.md](./Git子模块多平台检查报告.md) | 多平台配置、例外与静态验证记录。 |

## 八、<span id="cache-cleanup">缓存与构建产物清理入口</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

本仓重复的 `【MacOS】🧹清理缓存与构建产物.command` 已按要求移除，Git 面板不提供清理功能。继续使用已有系统扩展：

- MacOS：[【MacOS】🧩管理Finder扩展.app](./OS@Extension/MacOS@Extension/【MacOS】🧩管理Finder扩展.app)，功能与使用边界见[扩展说明](./OS@Extension/MacOS@Extension/README.md)。
- Windows：[【Windows】🧩管理资源管理器扩展.cmd](./OS@Extension/WindowsOS@Extension/【Windows】🧩管理资源管理器扩展.cmd)，功能与使用边界见[扩展说明](./OS@Extension/WindowsOS@Extension/README.md)。

本轮不修改这两套系统扩展，也不执行实际清理。Git 管理面板不重复提供缓存清理能力。

## 九、<span id="script-audit">跨平台脚本审计</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[🔎审计脚本.py](./🔎审计脚本.py)是独立单文件工具，只依赖 [**Python**](https://www.python.org) 标准库。可以单独复制到待检查目录；默认以脚本位置为根递归扫描，与启动时的终端目录无关。不需要配套 `Scripts/` 或 `Tests/`，不安装或升级环境，不执行被审计文件的业务代码。

在本目录运行，macOS / Linux 使用：

```shell
python3 './🔎审计脚本.py'
```

Windows 使用 Python Launcher；没有 `py` 时可改用已经配置好的 `python`：

```powershell
py -3 './🔎审计脚本.py'
```

默认只显示终端汇总和失败明细，不创建产物目录或报告；需要持久化结果时显式指定 `--json`，会创建必要的父目录，并原子替换指定的普通报告文件。报告目标不得为脚本源码、源码的硬链接、符号链接或特殊文件：

```shell
python3 './🔎审计脚本.py' \
  --json './审计结果.json'

python3 './🔎审计脚本.py' \
  --root './待检查目录' \
  --require-all \
  --jobs 4
```

`--root` 指定扫描目录；`--jobs` 为 1–32，默认 4。命令行显式传入的相对路径以当前终端目录解析。`--help` 可查看内置说明。

| 类型 | 检查方式 | 是否执行被检查脚本 |
| --- | --- | --- |
| zsh / Bash / sh | 相应解释器的 `-n`，按 shebang 选择 | 否 |
| Python | `compile`，不导入模块，不生成字节码文件 | 否 |
| JavaScript / Node.js | `node --check` | 否 |
| PowerShell | 优先 `pwsh`，否则尝试 Windows 内置 `powershell`；使用 `-NoProfile` 和 Parser API | 否 |
| Windows `.cmd` / `.bat` | 标为未验证，需 Windows 隔离测试 | 否 |

审计递归覆盖已经下载的子模块、隐藏工具目录和测试；排除 `.git`、`.codegraph`、`node_modules`、`Pods`、`PodsManual`、`ManualBy*Pods@Pods`、`DerivedData`、供应商目录、虚拟环境和构建目录，只读取普通文件，不跟随符号链接，也不自动下载缺失子模块。完整排除目录名和模式见脚本中的 `EXCLUDED`、`EXCLUDED_PATTERNS` 或 JSON 报告。不会加载用户的 Bash / Node 启动注入，缺少检查器时明确记为“未验证”。JSON 逐项记录相对路径、SHA-256、检查器、通过 / 失败 / 未验证及失败原因。

退出码：`0` 表示已执行的语法检查无失败，`1` 表示发现失败，`2` 表示参数、目录扫描或报告写入错误；`--require-all` 还会把任何未验证项计为非零结果。权限错误、空目录、检查超时不能产生虚假的全绿结果。语法通过仅说明解析成功；安装 / 卸载、真实网络、Windows 注册表、GUI、发布和推送等副作用不由审计器运行。

`Tests/` 保存开发时使用的回归测试，审计器运行不依赖此目录。审计器回归仅操作临时夹具：

```shell
python3 -B -m unittest discover \
  -s Tests/test_script_audit.py/test_script_audit.py \
  -p 'test_script_audit.py' \
  -v
```

其它安装回归及目录配置测试的范围见 [Tests/README.md](./Tests/README.md)；已执行范围、修复和未验证项见[脚本审计与升级报告](./脚本审计与升级报告.md)。

Windows 虚拟机可使用 [WindowsRegression.ps1](./Tests/WindowsRegression.ps1/WindowsRegression.ps1) 在系统 PowerShell 5.1 中编排 38 套隔离回归，先做源码 Parser / BOM 与 Git 健康检查，再逐套保存日志、真实退出码和 JSON；环境要求、超时参数与跳过状态见[执行说明](./Tests/README.md#windows-native-regression)。该入口不安装依赖，也不把某一系统或架构的通过结果推广到其它平台。2026-10-26 的实际验证范围、定向重测与跳过项见[Windows 11 ARM 原生报告](./Tests/Reports/windows11-arm64-2026-10-26/summary.json)。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
