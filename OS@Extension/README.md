# `OS@Extension`

![Integration Finder](https://img.shields.io/badge/integration-Finder-077e80) ![Integration Explorer](https://img.shields.io/badge/integration-Explorer-077e80)

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、平台与能力](#jobs-toc-heading-2)
- [二、目录与运行入口](#jobs-toc-heading-3)
- [三、使用边界](#jobs-toc-heading-4)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

**交互脚本**　先用绿色简述用途、影响和风险，按空回车继续。输入文字或空格会重新等待，`Ctrl+C` 或输入结束时停止。首屏不代替后续的范围选择、覆盖或删除确认。禁色和重定向输出使用纯文本。

**📖 打开 README.md**　在 [macOS Finder](<./MacOS@Extension/【MacOS】打开 README.md/README.md>) 或 [Windows 资源管理器](<./WindowsOS@Extension/【WindowsOS】打开 README.md/README.md>) 中右键单个文件夹或文件夹内的空白处，用系统默认应用打开本层的 `README.md`。如果只有子目录里有这份文件，菜单就不显示。可在本端管理面板单独勾选「打开 README.md」安装或卸载。[支持范围和验证记录](./项目相关报告/右键真实目标资产盘点.md#open-readme)

**🧜 导出 Mermaid 图**　[MacOS Finder](<./MacOS@Extension/【MacOS】导出 Mermaid 图/README.md>) 和 [WindowsOS Explorer](<./WindowsOS@Extension/【WindowsOS】导出 Mermaid 图/README.md>) 支持从系统桌面空白处或 `.md` 文件的右键菜单启动。选中文档时直接读取，桌面入口可输入或拖入文件或目录。来源留空或路径无效会反复询问。输出目录回车默认系统桌面。一个文件直接保存，多个文件统一放进新建的 `Mermaid 导出` 子文件夹，重名自动编号。两端随包的 `export.cjs` 负责校验路径、提取 Mermaid 代码块，并在本机渲染为 SVG、高清 PNG 或单页 PDF，详见[双端资产盘点](./项目相关报告/Mermaid导出资产盘点.md)。

**替身与快捷方式**　对 macOS Finder 替身或 Windows `.lnk` 快捷方式使用 Jobs 自定义右键菜单时，按实际文件或文件夹匹配功能。复制路径、查看文件、打开工程和修改属性等操作使用解析后的目标。永久删除确认窗口显示将要删除的真实路径，请核对之后再确认。双端入口、边界和验证记录见[右键真实目标资产盘点](./项目相关报告/右键真实目标资产盘点.md)。

**永久删除所选项目**：两端独立功能 `JobsPermanentDeleter`（`permanent-delete`）提供“永久删除”菜单。确认窗口列出完整目标与风险，隐藏语言、主题选择及标题栏系统按钮。左侧红底白字“确认”，右侧蓝底白字“取消”，默认取消，回车或 Esc 可取消。确认后直接删除所选文件或文件夹，文件夹包含其内部内容，无法通过回收站恢复。实现、成品与验证状态见[永久删除资产盘点](../项目相关报告/永久删除资产盘点.md)。

**桌面更新开发环境（update）**　[Windows 资源管理器](./WindowsOS@Extension/【WindowsOS】更新开发环境（update）/README.md) 和 [macOS Finder](./MacOS@Extension/【MacOS】更新开发环境（update）/README.md) 均在桌面空白处提供此菜单，安装菜单不会执行升级。Windows 更新已安装且符合清单的 WinGet 开发工具和全局 npm 工具，保留锁定版本。两端右键与 Mac 终端 `update` 都在一行内刷新下载量和可信百分比，行尾指示符持续旋转，警告和错误另行显示。

**MacOS**　独立 [JobsEnvironmentUpdater](./MacOS@Extension/【MacOS】更新开发环境（update）/README.md) 在系统桌面空白处提供“🔄 更新开发环境（update）”。总管理面板“文件与通用工具”可单独安装／更新或卸载；每次点击先启动 Terminal、只新建一个执行窗口，再激活该窗口，既有工作窗口保留；会话执行随包完整更新脚本，与终端直接输入 `update` 一样默认低打扰，不再使用 `-t`。绿色自述后按空回车开始维护，非空输入重新等待。启动时可能需要管理员密码，Homebrew 必要时可再次请求；FVM／全局 Flutter 更新前可选修复 Dart Pub 缓存，直接回车保留缓存并更新，输入任意字符后回车先修复再更新。其余项目自动执行，不弹出手动下载页，收尾直接汇总未完成项并退出，需要再试时重新执行 `update`。安装菜单不会运行升级；终端短命令与菜单副本各自独立，遵循同一默认交互约定。源码、依赖、成品对应及验证状态见[资产盘点](./项目相关报告/右键菜单顺序资产盘点.md#environment-update)。

**Flutter 项目体检**提供七个平台的独立入口。选中平台后先检查项目 SDK 和目标工具链；有基础环境缺项时汇总列出，回车补齐并复检。第三方原生插件适配保留为代码侧待办。[平台、补齐范围与验证记录](./项目相关报告/Flutter多平台体检资产盘点.md)

**Flutter 独立 Demo：** 单个含 `main()` 的 `.dart` 文件支持“从终端运行 Flutter Demo”，自动向上定位最近的 Flutter 工程，所选源码贯穿终端、设备选择与后台运行；同一工程不同 Demo 使用独立会话，辅助文件不作为入口。工程目录继续使用“从终端运行 Flutter 项目”。双端实现复用现有 Flutter 运行功能，不新增重复开关；[macOS 工具说明](<./MacOS@Extension/【MacOS】Flutter 工具/README.md>)与[Windows 工具说明](./WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/README.md)提供用法，更新本端 Flutter 运行功能后菜单生效。源码、测试及已安装状态见[独立运行资产盘点](./项目相关报告/Flutter-Demo独立运行资产盘点.md)。需要直接在新终端等待拖入文件时，使用 [终端环境](<../JobsConfigOS/【MacOS】🌍JobsMacEnvVarConfigs/README.md>) 的 `frun`。

**大前端开发辅助工具**　双端安装／卸载管理器分别列出 RN、Android、鸿蒙、Web、uni-app 五个功能组。可按管理面板的开关勾选动作，组内全选／全不选只影响本组。安装或更新后，在 Finder 或文件资源管理器中右键单个工程根目录，按项目类型进入对应子菜单。MacOS 上选「▶️ 从终端运行项目」，可在终端选择 iOS 或 Android。Windows 上选「▶️ 从终端运行 RN（Android）」。Expo 工程由本地 Expo 编译、安装并启动。入口、依赖快照、打包和验证范围见[大前端右键工具资产盘点](./项目相关报告/大前端右键工具资产盘点.md)。

**RN 一键配置**　右键 RN 或 Expo 工程，选择「一键配置 RN 项目」。macOS 在 RN 组勾选「配置开发环境」即可启用，可选 Android、iOS、macOS、Web、HarmonyOS 和 WindowsOS。Windows 单独勾选此入口，可选 Android、WindowsOS、Web 和 HarmonyOS。鸿蒙选择工程兼容的最高稳定版。WindowsOS 在 Mac 上做工程预检，在 Windows 主机上还原原生依赖。两端均保留原有分项入口。见[配置范围与验证状态](./项目相关报告/大前端右键工具资产盘点.md#rn-setup)。

**终端选择**　两端 [**fzf**](https://github.com/junegunn/fzf) 候选只显示业务选项和真实的返回、刷新、跳过阶段等操作。按 `Esc` 或 `Ctrl+C` 取消，子层按 `←` 返回。会写入状态的操作仍需按面板提示明确确认。[终端选择器资产盘点](./项目相关报告/终端选择器资产盘点.md)

**脚本统一整改：** 当前阶段的覆盖清单、已修内容、验证边界与待迁移项见[脚本统一审查](./项目相关报告/脚本统一审查.md)。整体整改仍在继续，语法或提示专项通过不等于所有历史入口均已统一。

**macOS 侧边栏：** 收藏夹中的真实文件夹也支持现有文件夹菜单，沿用目录类型与功能开关筛选；操作针对右键点中的文件夹。最近使用、标签、隔空投送等虚拟位置不提供路径操作。详见 [macOS 菜单说明](./MacOS@Extension/README.md#sidebar-folder-menu)。

**最低支持系统：Windows 10 64 位（x64）。** 这是当前最低支持目标；具体最低 build 尚未锁定，完整实机兼容性仍待验证。最低基线不等于所有功能已经实测通过。

面向开发工作的桌面右键扩展分类目录；本目录没有独立 Git，各平台源码由各自仓库管理。

**MacOS 发送到设备：** 独立 [JobsSendTo](./MacOS@Extension/【MacOS】发送到外部磁盘或网络卷/README.md)（`send-to`）为选中文件／文件夹提供“📨 发送到”子菜单，列出已挂载的U盘、移动硬盘及时间胶囊共享卷。点击设备先进入GUI，预选该卷；可选择卷内目标文件夹并核对完整路径，再点击复制，源保留、同名自动编号、不覆盖已有内容。首次使用先由系统挂载共享卷；已开始的网络传输中断后，窗口显示重连状态并有界尝试连接原共享，重新验证卷、目标目录及断点后继续，需要登录／权限处理时保留断点并提供显式连接入口。关闭或异常退出保留任务；重启后再次发送相同源项目时，可在提示中核对原完整目标，选择继续上次传输、放弃旧断点从头开始或取消，也可打开“未完成任务”手动恢复。旧版无任务记录的中断复制不能自动恢复。MacOS总面板可单独安装／更新“发送到外部磁盘或网络卷”，亦有包内独立管理入口；Windows沿用系统自带“发送到”。当前源码、双架构成品、安装和真实设备验证分别见[发送到设备资产盘点](./项目相关报告/发送到设备资产盘点.md)。

**macOS 桌面快捷方式**　在 Finder 选中文件或文件夹，右键打开「发送到」，点首项「发送到系统桌面快捷方式」。所选项目的 Finder 替身直接写入当前用户的系统桌面，同名自动编号，原件保留。更新既有 `send-to` 功能即可使用。[桌面快捷方式资产盘点](./项目相关报告/发送到系统桌面快捷方式资产盘点.md)

**所选项目隐藏属性：** 两端独立功能 `JobsFileVisibility`（`file-visibility`）提供“🙈 隐藏所选项目”和“👁️ 显示所选项目”，针对选中的普通文件或文件夹。已隐藏只显示恢复动作，可见只显示隐藏动作。多选时按实际右键目标或选区隐藏状态决定可用动作。只修改项目本身的隐藏属性，保留其它属性，不递归、不改名。隐藏属性随文件系统保存；卸载菜单不会恢复已经修改的属性。恢复时先使用已有隐藏文件显示入口，让目标可被选中，再选择“显示所选项目”。MacOS 的点开头名称仍遵守系统隐藏规则，不自动去掉前导点。安装入口、双端差异及当前验证状态见[右键真实目标资产盘点](./项目相关报告/右键真实目标资产盘点.md#file-visibility-menu)。

**菜单固定顺序：** macOS 联合 App 由一个 Finder 扩展按固定顺序输出 Jobs 自定义菜单，覆盖选中文件、文件夹、侧边栏及空白处。每次只显示当前目标适用且已安装的功能。Windows 桌面背景菜单的六个 Jobs 项保持既有固定相对顺序。配置、安装路线和当前验证见[右键菜单资产盘点](./项目相关报告/右键菜单顺序资产盘点.md)。

**磁盘空间与清理。** 双端独立的 `disk-space-info` 功能在文件、文件夹和空白处的右键菜单显示一行 `💽 磁盘剩余：250.00 GB / 1.00 TB（25.00%）`。每次打开菜单时查询系统，汇总本地磁盘余量与容量，百分比保留两位小数。macOS 排除挂载的文件镜像、RAM 盘并支持 Finder 侧边栏。Windows 支持驱动器和桌面背景，Windows 11 从“显示更多选项”进入。

点击容量行会打开独立终端，读取容量失败时也能进入。macOS Finder 与终端 `clean` 使用相同的开发产物、模拟器和常规清理流程，两个入口分别携带完整脚本。回车进入阶段选择，按需扫描，核对准确范围后确认。Xcode 和 iOS 模拟器应用可保持打开，正在运行的模拟器实例保留。在「全选」行按回车或空格，直接提交整组。普通项按回车只勾选或取消，按空格只提交已勾选项。没有勾选时，空格提交当前行。用户缓存首行全选、次行跳过，最终核对页支持左方向键返回。清理流程及各平台适用范围见 [macOS 说明](./MacOS@Extension/【MacOS】磁盘空间总览（附：磁盘清理）/README.md) 和 [Windows 说明](./WindowsOS@Extension/【WindowsOS】磁盘剩余空间/README.md)。

在总面板勾选“磁盘空间总览（附：磁盘清理）”或“磁盘剩余空间”执行安装／更新。功能对照、构建和实际菜单状态见[资产盘点](../项目相关报告/磁盘空间信息资产盘点.md)。

**Android 与鸿蒙模拟器清理**　点击「💽 磁盘剩余」进入磁盘清理，在开发清理阶段选择 Android 模拟器缓存或鸿蒙模拟器日志。Android 处理已关机 AVD 的默认缓存镜像，鸿蒙通过 DevEco Emulator 识别已关机实例的专用日志目录。选中对象后核对完整路径并确认，运行中或无法复核的对象保留。模拟器实例、应用与用户数据、快照和 SDK 镜像均保留。MacOS 终端 `clean` 同步提供这两项。[功能与验收](../项目相关报告/磁盘空间信息资产盘点.md#android-harmony-cleanup)

**macOS 安装位置可选：** 管理面板首次打开默认勾选“使用「应用程序」中的联合 App 安装 / 卸载”，可手动取消；保持勾选时，安装、更新与卸载统一处理 `/Applications/Jobs自定义右键菜单.app` 内的功能模块。共享宿主按叶功能保留，最后一项卸载后移除该模块，最后一个模块卸载后才删除联合 App。应用程序安装模式另默认勾选本轮构建产物清理，可手动取消，成功部署后才清理；切换卸载只隐藏并保留当前选择，返回安装时恢复，构建目录模式才隐藏并清空该选项。联合 App 可脱离仓库构建输出运行；Windows 保持现有部署方式。详见 [macOS 安装说明](./MacOS@Extension/README.md)。

**双端管理一致性：** 两端均提供安装位置与本地构建目录两条路线，只有安装位置路线允许自动或独立清理构建产物，独立按钮统一为红底白字“🧹 清除构建产物”。安装位置选择、显示中的自动清理复选框与红色“🧹 清除构建产物”按钮排在同一行，垂直居中、间隔统一。安装中可请求“停止安装”，完成当前共享 App / 包事务后不再开始下一单元，未执行项不计失败。macOS 面板默认使用应用程序联合 App，可切换至构建目录；Windows 默认沿用当前用户程序安装位置，也可选择本地构建目录。各端系统路径与授权按本端机制处理，不照搬另一平台的目录或程序格式。

**主题与语言：** 双端安装 / 卸载面板右上角均提供“黑夜 / 白天 / 跟随系统 / 液态玻璃”，以及简体中文、繁体中文、藏文、英文、日文、法文、西班牙文、德文、俄罗斯文、韩文与跟随系统，初次使用默认跟随系统。选择即时生效并保存到当前用户偏好，同一端的总面板与随包面板共用设置；切换保留已有勾选、任务进度及日志。界面语言覆盖功能清单、操作、状态与对话框，后台工具原始日志保留原文。各端保存位置与系统跟随方式见 [MacOS 面板说明](./MacOS@Extension/Scripts/README.md)和 [Windows 面板说明](./WindowsOS@Extension/Scripts/README.md)。

“跟随系统”和“液态玻璃”随系统明暗变化，“白天”和“黑夜”固定外观。液态玻璃优先使用系统原生材质。系统限制透明效果或开启高对比度时，面板改用不透明背景。

**任务用时**　右上角以绿色大号数字显示用时，每秒刷新。计时从 `0` 开始，不足一分钟只显示秒，如 `9`。满一分钟显示分秒，如 `1:05`、`31:29`。满一小时显示时分秒，如 `1:00:05`，超过一天仍累计小时，如 `25:01:01`。窄窗自动调整布局。底部显示进度和结果，不重复显示用时。详见[计时与液态玻璃主题的实现及验证](./项目相关报告/管理面板日志资产盘点.md#panel-elapsed-glass)。

**搜索与分组**　打开本端总管理面板，在右上角输入功能名称的一部分。结果列表在搜索框下方留出间距，左右对齐。下拉结果和原列表都用黄色标出命中的文字，点击结果即可滚动到对应功能。点击蓝色分组标题栏可以全选或取消本组。入口和验证状态见[管理面板搜索与分组资产盘点](./项目相关报告/管理面板日志资产盘点.md#panel-feature-search)。

**日志配色与手动浏览：** 双端日志区分别提供白天浅底深字、黑夜深底浅字两套完整配色，已有日志随主题重新着色，并区分成功、警告、错误及提示。手动滚动会暂停追尾，重新勾选“自动滚动”后恢复；日志文件与复制结果保留纯文本。入口、生命周期及各平台验证边界见[管理面板日志资产盘点](./项目相关报告/管理面板日志资产盘点.md)。

**关闭与后台驻留：** 双端管理面板仅在空闲关闭时询问“退到后台／完全退出”；任务进行中关闭不询问，直接隐藏到 macOS Dock（程序坞）及系统状态栏／Windows 系统托盘，继续执行、计时和记录日志，完成后仍驻留。状态项／托盘可恢复原窗口；忙碌时不能通过完全退出绕过任务保护，空闲可真正退出并释放图标。驻留选择不持久化，不新增开机自启动，详见[后台驻留资产盘点](./项目相关报告/管理面板后台驻留资产盘点.md)。

**管理面板单例**　同一登录用户重复启动同一个面板时显示原窗口，后台驻留时也可恢复，保留正在执行的任务、勾选和日志。完全退出后可重新打开。总面板与独立面板按功能身份管理实例。详见[启动与单例资产盘点](./项目相关报告/管理面板日志资产盘点.md#panel-single-instance)。

**整行选择与开发基准：** 双端功能行的复选框、文字、图标、普通状态及行内空白统一可切换选择，单击只切换一次；失败日志等独立动作优先，拖动／滚动／忙碌不误选，键盘和无障碍保持原控件行为。完整需求与平台差异集中到[面板需求资产盘点](./项目相关报告/安装卸载管理面板需求资产盘点.md)，通用规则已蒸馏至运行态脚本 Skill 的《安装卸载管理面板基准》，以后同类面板按该基准开发与验收。

## <span id="jobs-toc-heading-2" data-jobs-toc="v2">一、平台与能力 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

| 平台 | 当前功能覆盖 |
| --- | --- |
| [macOS Finder](./MacOS@Extension/README.md) | IDE 打开、Git 拉取 / 提交回退 / 远端地址、路径复制、新建空文件、同名脚本包快捷入口、单文件 SHA-256、添加执行权限 / 移除执行权限、隐藏／显示所选文件与文件夹、发送到外部磁盘或网络卷、终端 / Pod / CodeGraph / 空白提交、桌面开发环境更新（update）、文件分卷合并与拆分、Flutter 工具组，iOS / Android / Harmony 模拟器创建及 Android / Harmony 模拟器检测与修复。 |
| [Windows 文件资源管理器](./WindowsOS@Extension/README.md) | IDE 打开、Git 提交回退 / 其它 Git 操作、路径 / 终端、文件分卷合并与拆分、同名脚本包快捷入口、单文件 SHA-256、添加执行权限 / 移除执行权限、隐藏文件显示切换、隐藏／显示所选文件与文件夹、Flutter 工具组，Android / Harmony 模拟器创建及检测与修复；没有 iOS 模拟器和 Xcode 构建。 |

**Windows 版本限制：** 资源管理器扩展当前以 Windows 10 / 11 图形桌面及系统 PowerShell 5.1 Desktop 为目标，完整实机验收尚未完成；XP / Vista / Windows 8 不支持当前入口。Windows 7 SP1 / 8.1 补装 WMF 5.1 后仅可探索基础静态菜单，不能视为支持承诺。Windows 11 在“显示更多选项”内使用；x86 / ARM64、原生菜单编译及 SDK / 模拟器业务另有限制，无统一最低 build 保证。测试前阅读 [Windows 版本矩阵与虚拟机边界](./WindowsOS@Extension/README.md#windows-compatibility)。

两端右键菜单统一在名称前加入与功能含义相近的 emoji；不同功能使用不同标识，同一功能的两端与兼容入口保持一致。例如“📋 复制绝对路径”“📦 Flutter打包”“⏪ Git 提交回退”。

两端提供“🔗 创建脚本快捷入口…”。对内含同名脚本的脚本文件夹右键，在文件夹旁生成普通文本转发入口，创建前可改名。macOS 支持 `.command` 包；Windows 支持 `.cmd`、`.bat`、`.ps1` 包，生成入口保留对应扩展名。命名窗口沿用当前用户的面板语言与主题偏好，默认名称为 `原名（快捷入口）.后缀`，避免与同级原文件夹重名。已有文件、目录或链接一律不覆盖。创建不会执行或改写原脚本，入口与包一起移动后仍通过相对路径运行，转发参数并保留退出码。两端各有独立 `JobsCommandShortcutCreator` 包、功能标识 `command-shortcut-create` 及安装 / 卸载选项。取消不创建，多选、普通目录、链接或缺少同名脚本时隐藏菜单。详见 [macOS 脚本快捷入口](./MacOS@Extension/【MacOS】创建脚本快捷入口/README.md)、[Windows 脚本快捷入口](./WindowsOS@Extension/【WindowsOS】创建脚本快捷入口…/README.md)和[双端资产盘点](./项目相关报告/脚本快捷入口资产盘点.md)。

macOS 的“📃 新建文件…”由独立的 [JobsFileCreator](./MacOS@Extension/【MacOS】新建文件/README.md) 提供，可在总管理面板的“文件与通用工具”中单独安装 / 卸载，也可使用包内管理入口。仅在桌面和普通文件夹空白处显示；点击后输入文件名，默认 `未命名.txt`，可自行指定扩展名。确认后创建零字节文件并在 Finder 中选中；取消不创建，已有同名文件、目录或符号链接均拒绝覆盖。Windows 使用系统自带“新建”，不增加对应扩展。

Flutter 工具组以“拉取Flutter项目工程相关依赖”处理联网解析，以“提取Flutter项目工程依赖”读取本机已具备的内容，以“导入Flutter项目工程依赖”恢复快照。“📤 导入 Flutter Pub 依赖”位于导入组，提取组中有对应的 Pub 叶子。选中目标项目后在终端输入或拖入完整依赖快照；先验证清单、包源码、版本和目标声明，通过后输入 `YES` 才复制本地依赖并生成覆盖配置，原配置保留备份。普通目录、不完整快照和覆盖冲突会停止；不自动执行 `pub get`。用法与恢复见 [macOS 说明](<./MacOS@Extension/【MacOS】Flutter 工具/README.md#dependency-import>)及 [Windows 说明](./WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/README.md)。

在 Flutter 工程根目录右键，选择「⬆️ 升级 Flutter 项目依赖」，可升级全部适用依赖或单个分组。Terminal／CMD 在绿色自述后等待空回车，再列出计划，在支持样式的交互终端把整段确认提示加粗标红，确认后逐组显示日志，并将成功完成行加粗标绿。[双端能力与验收](./项目相关报告/Flutter依赖升级资产盘点.md) · [右键脚本终端输出盘点](./项目相关报告/右键脚本终端输出资产盘点.md)

提取 / 导入组首项分别提供“🧳 一键提取 Flutter 依赖”和“📥 一键导入 Flutter 依赖”。提取默认只收集私库候选，输入任意非空字符才全提取；提取后回车默认 ZIP，ZIP 成功后回车默认保留原目录，非空才删除。导入既接受完整迁移快照，也按内容识别改名的 `.gradle`、`.pub-cache` 或包含它们的父目录，预检并精确输入 `YES` 后才融合当前缓存及工程依赖，冲突不覆盖。SDK / JDK、凭据和未识别私库另行准备，工程加两个缓存目录不代表完整底稿。范围、限制与底稿清单见 [MacOS 一键迁移](<./MacOS@Extension/【MacOS】Flutter 工具/README.md#one-click-migration>)及 [Windows 工具说明](./WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/README.md)。

专用“🔐 提取Flutter项目工程私库依赖”和“📥 导入Flutter项目工程私库依赖”继续承接 Git、path、自建 hosted Pub 源码及其间接依赖；普通 Pub 导入可识别私库快照。导出保留文件级 SHA-256；导入核对类型、包名、版本和声明，精确输入 `YES` 才写当前项目并备份原配置，不自动运行 `pub get`。来源不能判断访问权限时明确按候选处理，原生制品按一键迁移或各平台专用入口的实际范围收集。 本轮 Pub／私库提取入口和验证见[资产盘点](./项目相关报告/Flutter-Pub依赖提取资产盘点.md)。

在 MacOS 的原生 iOS 工程文件夹右键，打开「iOS 开发辅助工具」，可安装或更新 Pod 依赖、清理当前工程的构建产物、执行 PIF 解锁、新建模拟器、从终端安装并运行工程，或打包真机 `.ipa` 与模拟器 `.app.zip`。PIF 解锁在终端列出影响范围，直接按回车确认。打包默认选真机，无可用真机时选模拟器，再用 `fzf` 选择具体设备。输出目录可输入或从 Finder 拖入，直接回车使用系统桌面。接入 Jobs 输出模块的工程会在交互终端用绿色下划线标出 Pod 日志中的仓库和代理地址，纯文本日志保留原文。该菜单由 MacOS Finder 提供。见[操作说明](<./MacOS@Extension/【MacOS】iOS 开发辅助工具/README.md>)和[资产盘点](./项目相关报告/iOS开发辅助工具资产盘点.md)。

IDE 项目入口先排除空目录；仅有 `.DS_Store`、`Thumbs.db`、`desktop.ini` 也视为空。Android Studio 仅对 Android 原生、Flutter 官方或 Flutter 鸿蒙项目根目录显示；VSCode 对非 iOS 的非空普通目录显示；Xcode 仅在 macOS 对明确的 iOS 工程目录或有效工程包显示。Flutter 根目录包含 `ios/` 子工程时仍优先按 Flutter 处理；纯 macOS 工程和单独的 `Package.swift` 不自动判为 iOS。菜单生成和点击打开前均复核，具体识别依据见 [macOS IDE 说明](<./MacOS@Extension/【MacOS】IDE 项目工具 ／ Git操作/README.md>)及 [Windows Android Studio 说明](<./WindowsOS@Extension/【WindowsOS】用 Android Studio 打开项目/README.md>)、[Windows VSCode 说明](<./WindowsOS@Extension/【WindowsOS】用 VSCode 打开项目/README.md>)。

在双端管理器的「鸿蒙」组中勾选「🛠️ 用 DevEco-Studio 打开」并安装或更新。右键单个原生鸿蒙工程根目录即可用本机 [**DevEco Studio**](https://developer.huawei.com/consumer/cn/deveco-studio/) 打开。ArkTS 与仓颉工程使用同一识别规则，根目录须同时包含 `oh-package.json5` 和 `build-profile.json5`。已启用的「鸿蒙开发相关辅助工具」子菜单排在该入口之后。Windows 11 可从「显示更多选项」进入。详见[大前端右键工具资产盘点](./项目相关报告/大前端右键工具资产盘点.md#harmony-open-deveco)。

两端单文件右键提供“🔎 查看文件指纹 Hash（SHA-256）”：在新终端显示所选路径与 SHA-256，并把纯摘要复制到系统剪贴板，读取失败时保留原剪贴板。独立安装包分别见 [MacOS 文件指纹](<./MacOS@Extension/【MacOS】查看文件指纹 Hash（SHA-256）/README.md>)与 [Windows 文件指纹](<./WindowsOS@Extension/【WindowsOS】查看文件指纹 Hash（SHA-256）/README.md>)。仅单个普通文件可用，目录、符号链接、多选与空白隐藏。

单个普通文件按当前状态显示一项权限操作。没有执行权限时显示“➕ 添加执行权限”，有执行权限时显示“➖ 移除执行权限”。MacOS 按 POSIX 执行位判断，终端确认后执行 `chmod +x` / `chmod -x`，范围受当前 `umask` 影响。Windows 使用当前用户的 NTFS 执行 ACL。两项分别安装 / 卸载，不运行文件或递归目录，不移除隔离属性。详见 [MacOS 添加执行权限](<./MacOS@Extension/【MacOS】授予执行权限（chmod +x）/README.md>)、[MacOS 移除执行权限](<./MacOS@Extension/【MacOS】移除执行权限（chmod -x）/README.md>)及 [Windows 权限说明](./WindowsOS@Extension/【WindowsOS】授予执行权限/README.md)。

两端单文件右键提供“📄 用终端查看文件内容”：macOS 在 Terminal 查看，Windows 在独立 PowerShell 控制台流式查看（等效 CMD 的 `type` / PowerShell 的 `Get-Content`）。只接受一个普通文件；默认超过 1 MiB（1,048,576 字节）时先显示大小与阈值，精确输入 `YES` 才继续，回车或输入结束取消，`Ctrl+C` 中止。`JOBS_FILE_VIEWER_MAX_BYTES` 可配置阈值，非法值停止；二进制或未知文本另需确认。安装入口、编码与显示边界见 [macOS 功能说明](./MacOS@Extension/【MacOS】用终端打开/README.md)及 [Windows 功能说明](./WindowsOS@Extension/【WindowsOS】用终端查看文件内容/README.md)。

两端文件右键提供“🧩 合并分卷”和“✂️ 拆分文件”。合并只在选中同目录、同原文件名的一整组 `原文件名@卷号of总数` 普通分卷时显示；至少两卷，按数字卷号排序，缺卷、重复卷号、混合文件或目录均不显示。拆分只在选中一个普通文件时显示，分卷上限提供 50 / 100 / 1900 MiB 和自定义值。业务在独立终端中先说明并确认，只处理所选文件，始终保留源件；已有结果拒绝覆盖，失败保留临时结果。拆分目录为 `完整文件名.chunks`，合并结果位于分卷所在目录；兼容已有脚本的分卷文件格式。安装与运行说明见 [macOS 文件工具](./MacOS@Extension/【MacOS】用终端打开/README.md)和 [Windows 文件工具](<./WindowsOS@Extension/【WindowsOS】文件分卷合并 ／ 拆分/README.md>)。

Flutter 鸿蒙工程提供“📦 打包鸿蒙（HAP + APP）”，使用工程已绑定的鸿蒙 FVM SDK，固定 release 依次构建两种包；只有两步及两类非空产物均通过才整体成功。普通 Flutter 工程不显示该快捷入口，已有签名由工程管理。菜单启用与工具链要求见 [macOS Flutter 工具](<./MacOS@Extension/【MacOS】Flutter 工具/README.md>)和 [Windows Flutter 工具](./WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/README.md)。安装 / 更新后生效，真实编译与设备安装另验。

Flutter 项目右键的「从终端运行」会同时展示工程锁定的 SDK 和最新 stable 的查询来源。SDK 下载上下文的说明为绿色，链接为蓝色。新建 iOS、Android 或鸿蒙模拟器时，选好机型和系统镜像后输入名称，直接回车采用提示中的默认名。名称有效即创建并启动，无需再确认。名称无效或已占用时重新输入，已有实例保持原名。Windows 支持 Android 和鸿蒙，iOS 仅限 MacOS。只有确认中国大陆出口时才自动使用大陆镜像。境外和地区未知时只测官方源，超时也不切到大陆镜像。鸿蒙 SDK 版本不符时，在配置终端按回车查询适配正式版，用方向键选择并回车安装。优先使用 FVM，必要时回退到用户级全局鸿蒙 SDK，安装后在本轮复检并继续。正式版目录中没有兼容版本时，首项推荐独立安装鸿蒙支持的最高正式版，也可重新查询。若独立 SDK 通过核验但低于工程根目录 `pubspec.yaml` 的 `environment.flutter` 或 `environment.sdk` 要求，会保留工程约束与绑定，跳过鸿蒙构建并继续其余平台。[下载与验收记录](./项目相关报告/Flutter-Demo独立运行资产盘点.md#sdk-network)

两端 Flutter 工具组提供“📚 下载Gradled分发与构建插件”和“🚀 一键配置 Flutter 项目”。一键配置通过 [**fzf**](https://github.com/junegunn/fzf) 选择 [**FVM**](https://fvm.app/)（首选）或系统 [**Flutter**](https://flutter.dev/)，Android 目标另外选择项目 [**jEnv**](https://www.jenv.be/)（首选）或系统 Java；Windows 使用独立的原生 [**JEnv-for-Windows**](https://github.com/FelixSelter/JEnv-for-Windows)。主线 SDK 选择保存在项目 `.jobs/flutter-environment.json`，绝对路径换机后须重新选择。按项目 Wrapper 锁定版本下载 [**Gradle**](https://gradle.org/)，检查 Java 兼容性并校验 SHA-256，再解析 Pub 依赖、预热构建插件；提供有界超时、重试和备用下载来源，不自动升级项目 Gradle / AGP 或改系统代理。两项均可在管理面板独立勾选，依赖和执行边界见各平台 Flutter 工具说明。

“拉取Flutter项目工程相关依赖”只列 Pub、Android 原生、OpenHarmony、Web，macOS 另有 CocoaPods 与 Swift Package；“安装/切换Flutter运行环境”包含“安装/切换Flutter SDK”“安装/切换Flutter@OpenHarmony SDK”“安装/切换Java SDK”；“Flutter 资源与构建依赖”依次包含“下载Gradled分发与构建插件”“下载Flutter平台资源”“准备原生库与构建依赖（组合操作）”。“查看当前Flutter项目工程的SDK版本”位于“Flutter项目体检”。各项可独立勾选、安装与卸载，继续使用现有 Flutter 聚合包。

一键配置只准备工具链、平台资源和依赖。Android 插件解析在自动模式下仅对大陆出口优先使用临时公共镜像。遇到公共仓库短暂断连时，单独重试插件解析，保留已完成的 Pub 步骤。完成 Pub 解析后按目标处理 Android Maven、Apple Pods／SPM、OpenHarmony OHPM／Hvigor 或已有 Web JS 工程。配置期间不探测或选择设备，不选择启动项，也不编译、安装或启动应用。需要触发 FFI、CMake 或插件的延迟下载，可另选「准备原生库与构建依赖（组合操作）」执行实际构建。该操作不会安装或启动应用。SDK / precache 不代替平台系统工具，版本、target、flavor、模式与架构限定成功范围，不承诺任意配置全部离线。

Pub 源码继续使用原提取 / 导入格式；“提取Flutter项目工程依赖”和“导入Flutter项目工程依赖”分别提供对应的平台快照叶子，按宿主、工具版本、组件与工程锁指纹完整校验，冲突不覆盖。Gradle / OHPM / Hvigor 组件分开选择；native 是本机构建缓存，precache 只含 Flutter artifacts、不含 SDK 源码 / Dart；Web 原生扩展要求同宿主与 Node。导入不执行归档脚本，不保证任意跨宿主离线。

资源与组合操作的区别：`flutter precache` 缓存选定 Flutter SDK 的平台制品，组合操作则按一个目标执行 Pub 前置、平台包解析和实际构建；已有缓存会被复用，两者都不代表全部平台已经就绪。具体制品示例及执行链见 [macOS FAQ](<./MacOS@Extension/【MacOS】Flutter 工具/README.md#dependency-faq>)与 [Windows FAQ](./WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/README.md#dependency-faq)。

右键 Flutter 工程文件夹，打开“Flutter 开发相关辅助工具 → 🚀 一键配置 Flutter 项目”。窗口标题只显示「Flutter 项目配置」。macOS 默认勾选 Android、iOS、MacOS、Web，Windows 默认勾选 Android 和 Web。缺少对应工程目录的项不勾选。HarmonyOS 和 WindowsOS 可手动加选。打开窗口即可预览，点击启动才开始配置。蓝色项目名居中显示在左侧平台列表与右侧操作按钮之间。点击可在项目名和绝对路径之间切换，悬停可查看完整路径。点击左上角的「选择需要配置的平台（多选）」可全选当前可选的平台。部分选中时点击补齐全选，全部选中时点击清空。已锁定的平台保持勾选。标题后的数字实时显示已选总数，包含已锁定项。平台列表始终可见，显示各平台的状态和用时。选择仅对本次有效。主题可选跟随系统、白天、黑夜或液态玻璃，语言可跟随系统或手动选择十种界面语言。繁体中文选项显示为「🇨🇳 繁體中文」。切换主题时，语言框的位置和尺寸保持不变。

不勾选平台也能开始。若一直空选，窗口只准备公共 Flutter SDK 并保存必要的工程环境记录，跳过 `pub get` 和平台配置。只选 HarmonyOS 时走独立适配流程。

点击启动后仍能调整待办平台。等待回车、准备公共 SDK、暂停或配置其他平台时，都能勾选或取消尚未开始的平台。每个平台进入专属配置时才锁定，此后不能取消勾选。后加的平台排队处理。

点击右上角的圆形按钮启动配置。运行时，按钮中央显示整轮配置的总耗时，如 `9`、`1:05` 或 `1:02:03`，等待输入和手动暂停的时间不计入。点击数字暂停，再点继续图标恢复。调整平台选择时，圆键的位置和大小保持不变。任务运行时，一颗带拖尾的蓝色彗星沿按钮外缘顺时针旋转。等待终端输入时继续旋转，启动前、手动暂停、任务结束或系统启用「减少动态效果」时保持静止。

任务结束后，圆形按钮保留总耗时，下方显示「全部完成」「部分完成」「未完成」或「已取消」。只统计本轮勾选的平台。未勾选平台时，按公共 SDK 的配置结果判断。

任务运行或暂停时关闭窗口，会弹出带图标的确认框。上方蓝底白字的「最小化到任务栏并后台任务」让任务在后台继续，若已手动暂停则先恢复。下方红底白字的「完全关闭界面并结束任务」会结束本次任务并关闭窗口。

在 MacOS 上，选择后台继续或点击窗口左上角的黄色最小化按钮后，屏幕顶部菜单栏会显示配置图标。单击图标即可恢复窗口。即使后台任务已结束，仍可从这里查看结果和日志。

阶段标题用灰色表示未开始、绿色表示进行中、蓝色表示已完成。失败和待处理分别使用独立的提示色。Flutter 和 RN 的一键配置采用相同的连线规则。每段连线对应右侧节点。该步骤尚未开始时显示灰色虚线，进入该步骤后改为实线，失败或待处理也保留实线。未开始的阶段隐藏进度线下的整行「○ 等待」。阶段标题上方省略重复的进度摘要，关键提示和失败信息移到底栏。正常运行时和完成后，进度线下第一行只显示用时，如「耗时：00:04」。子步骤有版本时按 `名称@版本` 显示，如 `Java SDK@21.0.13.1`。Dart 和 Flutter 的工具项统一标为 `Dart/Flutter SDK`。阶段耗时和子步骤各占一行，每行文字连同图标在对应节点正下方居中。

**勾选平台即可预览配置步骤。** 启动前，勾选或取消勾选会立即显示或移除对应行，预览期间不执行配置、不计时。启动后再调整尚未开始的平台，已开始的步骤保留进度和用时。

**每个已选平台各占一行。** 各行首个节点靠近平台名，同序号的节点上下对齐，进度线只连接本行的阶段。平台较多时可上下滚动查看。行首的平台名比阶段标题大，整个平台配置成功后变绿。平台名下方显示该平台的总耗时，等待输入和手动暂停的时间不计入。

MacOS 窗口把公共 Flutter SDK 放在首个使用它的平台行开头，只显示一次。不勾选平台直接启动时，只显示公共 Flutter SDK。HarmonyOS 行使用独立的适配版 SDK。每行中各阶段的详情可独立上下滚动。只选 iOS 时，窗口显示 Flutter SDK、Xcode 与 iOS SDK、Flutter Pub 和 Swift Package Manager，项目含 `ios/Podfile` 时另有 CocoaPods。只有 Android 进度包含独立的 Java SDK 和 Gradle 分发列。更多示例见[各平台配置阶段](<./MacOS@Extension/【MacOS】Flutter 工具/README.md#project-setup>)。

Windows 窗口将公共 Flutter SDK 单独列为一行，各平台行按环境、平台工具链、依赖和配置检查四列展示进度。

手动暂停时底栏显示「已暂停」。运行中的节点显示波纹，子步骤用循环省略号指示进度，系统启用减少动态效果时保持静止。等待用户选择或输入时，底栏显示「等待中」，平台与阶段计时同步暂停。恢复运行后继续计时，数字位置固定。点击阶段或子步骤「待处理」左侧的红底白色问号，弹窗指向图标，显示原因、下一步和日志入口。

下半区保留可拖动分隔的交互终端，用于 fzf 选择、许可确认和配置参数输入。在 fzf 单选菜单中，未筛选时若首项是返回且有下一项，光标默认停在第二项，按回车才确认。用 `←` 逐层返回，退到最外层后可按提示回车重新进入菜单，已完成的配置不会重跑。按 `Esc` 或 `Ctrl+C` 可取消。

配置终端中的 URL 显示为蓝色并加下划线。Gradle 版本详情的各字段整行标绿，`flutter --version --machine` 输出的版本 JSON 也标绿，其中的 URL 仍为蓝色下划线。配色仅用于显示，原始日志保持不变。

嵌入式终端默认显示。点击底栏「打开日志」左侧的「隐藏终端」，终端和分隔条完全收起，任务继续执行并记录输出。此时若需终端输入，进度区会显示黄色的「等待终端输入」。终端不会自动展开，点击提示即可打开。点击「显示终端」可查看收起期间的输出、继续输入，并可上下拖动分隔条调整高度。

macOS 的 PTY 终端可用 `⌘A` 全选、`⌘C` 复制选区、`Ctrl+C` 中断任务。Windows 优先嵌入经典控制台，无法嵌入时打开独立终端，此时「隐藏终端」只收起配置窗口内的日志区，独立终端仍然可见。完整日志和状态事件按本次会话保存在本机。

macOS 可选 Android、iOS、macOS、Web、HarmonyOS 和 WindowsOS。Windows 可选 Android、Web、WindowsOS 和 HarmonyOS。选择 [**WindowsOS**](https://docs.flutter.dev/platform-integration/windows/setup) 后，Mac 检查已有桌面工程并解析 Pub 依赖，Windows 主机可为应用补齐缺失的 `windows/`、检查原生工具链并缓存桌面引擎。勾选 HarmonyOS 时可单独准备适配版 Flutter、DevEco 工具及缺少的 `ohos/`，主线 FVM 绑定沿用原值。Android 检查工程 SDK、platform-tools、build-tools 和声明的 NDK／CMake。支持模拟器的宿主还会补齐 Flutter 可找到的 `avdmanager`、Emulator 与匹配架构的 Google Play 系统镜像。许可证在终端中确认，设备实例由后续创建或运行入口管理。Apple 目标按需准备 Xcode／Pods／SPM，Windows 桌面检查 Visual Studio C++。Web 仅配置 SDK、平台资源和项目依赖，无需安装浏览器。勾选多个目标时逐个平台执行并记录结果，取消会停止余下目标。配置结果只覆盖所选目标的环境与依赖。设备选择和应用启动验证由独立的「从终端运行 Flutter 项目」入口处理。[配置资产与验证记录](./项目相关报告/Flutter-Demo独立运行资产盘点.md#flutter-project-setup)

两端隐藏文件菜单都表达下一步动作：当前隐藏时为“👁️ 显示文件”，当前显示时为“🙈 隐藏文件”；读取失败时禁用，不猜测状态。macOS 对桌面和文件夹空白处提供入口，Windows 对系统桌面空白处提供入口；均只改变当前用户的显示偏好，不修改文件属性。macOS 的桌面六项由统一菜单按“新建 iOS → 新建 Android → 新建 Harmony → Android 检测修复 → Harmony 检测修复 → 隐藏文件动作”固定排序，未启用的功能直接省略。

两端统一管理面板均可切换“安装 / 更新”与“卸载”，展开可执行的 Flutter 子菜单，支持单项、多项及组内全选 / 全不选。默认空选，同一窗口切换操作保留已勾选功能；取消或空选不执行业务；点击安装 / 更新或卸载按钮后立即执行，不要求终端二次确认。同包只安装一次，安装所选项时保留其它功能，卸载只关闭所选动作，最后一项移除后才卸载该扩展包。2026-11-24 按各端动作清单核对，macOS 提供 57 项 Flutter 叶子功能，Windows 为 45 项；Apple 专属依赖仅 macOS 提供，平台差异见各自说明。

原 `.command` / `.cmd` 管理入口保留，终端 / CMD 只负责唤起 GUI，随后结束启动脚本；本次独立启动的终端页关闭，已有工作 Shell 不受影响。后续安装 / 卸载、逐项状态及实时可复制日志全部在普通、不置顶的 GUI 内完成。单项内部进度无法可靠获取时显示活动状态。总进度按已处理项 / 本次所选项显示计数和百分比；成功与失败计入已处理，等待中和执行中不计入，100% 表示全部处理完毕，结果以成功 / 失败汇总为准。安装 / 更新、卸载和独立清理分别计时，只在当前面板会话内保留。首次执行前隐藏用时。点击执行时只重置当前操作的计时，后台任务全部结束或启动失败时停止计时，显示对应的总用时。安装成功显示绿色“✅ 安装成功”。运行结束保留结果与完整日志。也可直接打开同名 `.app` / `.vbs`。

两端的“Git操作 → Git 提交回退”仅对有效 Git 工作树内的普通文件夹显示，支持独立仓库、嵌套子 Git、子模块和 linked worktree。点击后在终端选择 upstream soft / hard、历史提交 soft / hard、tag hard 或 reflog hard，共六种模式；hard 必须精确输入 `YES`。功能自包含，不要求安装 SourceTree 脚本仓库。安装与运行细节见 [macOS 回退说明](<./MacOS@Extension/【MacOS】Git 提交回退/README.md>)和 [Windows 回退说明](<./WindowsOS@Extension/【WindowsOS】Git 提交回退/README.md>)。


两端桌面空白菜单均提供“Harmony 模拟器检测与修复”，仅操作精确选中的本机实例。

所有右键菜单涉及的 SDK 获取都以环境就绪为先决条件：下载、安装中拉取、远程组件清单及首次启动补齐失败后持续自动重试，直到成功或用户主动停止，无须逐次确认。保留真实进度、追加日志和可安全续传的缓存；许可证、权限等需本人处理的条件仍明确提示，构建与设备业务只在环境就绪后继续。源码更新后，使用对应平台管理面板“安装 / 更新”使已安装菜单采用新脚本；已打开终端中的旧快照需重新启动。

## <span id="jobs-toc-heading-3" data-jobs-toc="v2">二、目录与运行入口 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

- `./MacOS@Extension/`：<u>[**Swift**](https://www.swift.org/)</u> 宿主 App、Finder Sync Extension 与原生 zsh 工具；[【MacOS】🧩管理Finder扩展.command](./MacOS@Extension/【MacOS】🧩管理Finder扩展.command)直接位于该仓根。
- `./WindowsOS@Extension/`：[**PowerShell**](https://learn.microsoft.com/powershell/) 业务、用户级注册表菜单与独立功能包；[【Windows】🧩管理资源管理器扩展.cmd](./WindowsOS@Extension/【Windows】🧩管理资源管理器扩展.cmd)提供组合面板。
- 一级功能目录保留平台前缀，后接本端安装面板的中文功能名，省略前导装饰图标，路径分隔符用全角字符。功能标识、工程名与注册标识保持独立。各包自带管理入口与 README，说明安装 / 更新和卸载、显示条件、业务动作、依赖、确认、输出与风险；管理脚本与功能 README 平级，不额外包装同名目录。原本支持整体复制的独立功能包继续可单独使用。

## <span id="jobs-toc-heading-4" data-jobs-toc="v2">三、使用边界 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

先按平台总览找到所需功能，再阅读包内说明。安装可能编译 / 注册扩展或修改当前用户菜单，业务动作按各功能独立确认；菜单安装不代表已自动执行 Git、项目构建或模拟器维护。各平台的构建、菜单登记、画面与业务验证范围分别记录在对应功能说明中。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
