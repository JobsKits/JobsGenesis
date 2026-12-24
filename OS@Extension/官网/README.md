# OS@Extension · 官网

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、从源码到网站](#publish)
- [二、在本机预览](#preview)
- [三、官网功能与安装入口](#%E5%AE%98%E7%BD%91%E5%8A%9F%E8%83%BD%E4%B8%8E%E5%AE%89%E8%A3%85%E5%85%A5%E5%8F%A3)
- [四、管理面板截图与操作](#%E7%AE%A1%E7%90%86%E9%9D%A2%E6%9D%BF%E6%88%AA%E5%9B%BE%E4%B8%8E%E6%93%8D%E4%BD%9C)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：37（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

[访问官网](https://jobskits.github.io/JobsGenesis/) · [产品说明](../README.md) · [查看发布进度](https://github.com/JobsKits/JobsGenesis/actions/workflows/website-pages.yml)

在 Finder 和 Windows 资源管理器里选中文件或目录，就能找到适合当前对象的快捷操作。

## 一、<span id="publish">从源码到网站</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

1. 在仓库 Settings → Pages 选择 GitHub Actions。本目录由 JobsGenesis 父仓管理，官网发布到它的 Pages 根。子项目代码有独立 Git 仓库时，单独推送子仓不会触发父仓工作流。
2. 在 `OS@Extension/官网/` 更新正文和目录链接。页面使用相对资源路径。添加静态文件时同时登记[属性](../../.gitattributes)中的 `jobs-pages` 和[导出清单](../../.github/Pages/Build.mjs)。更新截图时，按平台把 `管理面板/Screenshots/` 内的原图分别放入 `Screenshots/macOS/` 和 `Screenshots/Windows/`，同步 `manager.png` 和 `edit.png`，保留文件名并核对页面中的图片尺寸。Markdown 自述沿用仓库的 `jobs-markdown-toc` 过滤器，整文件暂存时处理目录，正文与清单不进入站点。
3. 推送 `main` 后，[工作流](../../.github/workflows/website-pages.yml)从该次提交读取已登记的普通文件。先验收再发布，文件缺失、为空、仍是 LFS 指针或变为链接时构建失败。仅部署步骤有 Pages 写入权限。也可以在 Actions 选 `main` 手动运行。
4. 打开部署记录的站点地址，核对首页、搜索、版本或工具入口。项目有子仓时，更新导航内容后再推送本仓。站点不读取本机工具配置。

## 二、<span id="preview">在本机预览</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

双击 [index.html](./index.html) 即可离线操作。项目和源码链接在新标签页打开对应平台的 GitHub 仓库，需要联网访问。当前页面保留筛选条件和阅读位置。也可在 Git 仓库根执行以下命令，再打开 [本机预览](http://127.0.0.1:8765/)。按 `Ctrl+C` 停止。

```shell
python3 -m http.server 8765 --bind 127.0.0.1 --directory "OS@Extension/官网"
```

安装说明沿用现有排版和主题配色，按 `impeccable` 的文案与窄屏检查方法，将可执行程序单列，长文件名分行。用 Chrome 检查十种语言的目录搜索、排序说明和安装指引，核对桌面与手机宽度下的换行。

使用 [**Three.js**](https://threejs.org/) 0.180.0，模块和圆角几何体随站点本地提供，保留 [MIT 许可](./Vendor/LICENSE)。[页面交互](./app.js)与[三维场景](./Scene.js)分离。预览图取自本场景。修改场景后，在本目录执行以下命令并将 [离线脚本](./Scene.runtime.js) 一起提交。浏览器直接加载同一份普通脚本。

```shell
npm exec --yes --package=esbuild@0.28.2 -- esbuild Scene.js --bundle --alias:three=./Vendor/three.module.min.js --format=iife --target=es2020 --minify --legal-comments=inline --outfile=Scene.runtime.js
```

## 三、<span id="官网功能与安装入口">官网功能与安装入口</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

在[首页](./index.html)选择分类、输入关键词或按 `/` 搜索。17 张功能卡按操作归类，每张卡内有两个平台入口。卡片用彩色图标区分功能。MacOS 和 WindowsOS 按钮默认显示底色，[苹果标志](https://thesvg.org/icon/apple)以内联 SVG 保存，离线可见。已发布的功能直达对应平台仓库。创建空仓库、建仓同步、过滤器配置和四项暂存及提交操作提供站内说明，从本地源码打开时还可查阅对应 README。[安装说明](./index.html#packages)列出两个平台仓库、面板程序和工程入口。顶栏主题默认跟随系统，也可固定为白天或黑夜。浏览器保存主题和语言偏好，无法识别的旧主题按跟随系统处理。

滚轮固定在左右键中间。橙色键沿后缘下压，松手后回弹。点击有线鼠标的橙色右键，或聚焦模型后按回车、空格，可依次切换四个分类并回到全部。也可以直接点击立体菜单的一行。模型光标、当前分类与目录计数同步变化。拖动或按左右键旋转，Home 复位，拖动松手不会选中分类。设备无法使用 WebGL 2 时显示静态预览。

[顶部导航](./navigation.js)按正文顺序列出 11 个入口。文件操作、Git 仓库、移动开发直达对应分类。[编程语言开发辅助工具](./index.html#languages)会同时选中编程语言分类，标题与正文一致。[让菜单出现在正确的位置](./index.html#guide)直达安装指南。窄屏点开导航后仍可访问各入口。顶栏始终可见。向下阅读时，当前组名停在顶栏下方，读完该组后随内容移出。右下角的箭头可立即跳到页首或页尾。到达一端时只显示另一个方向，整页可见时隐藏两键。点「脚本工作流」旁的下拉箭头，选择平台下的分组，也可以直接进入[脚本工作流](./index.html#workflows)，按名称、文件或命令搜索。左侧列表用蓝灰底色和粗体标出组名。滚动列表时，当前组名在列表顶端保留至该组结束，筛选到单组后仍显示组名。MacOS 有 18 组 224 项，WindowsOS 有 22 组 197 项，按安装面板的可勾选项分别计数。

在[Git 仓库](./index.html#git)查看四种暂存和提交方式。打开或复制 Git 远程地址时，如果没有配置远端，可在终端粘贴地址，或直接回车、再次确认后创建公开 GitHub 仓库。详见[双端操作](../README.md#仓库初始化与推送)。

选中脚本后，查看执行步骤、条件和分支。滚轮或双指缩放，拖动平移，聚焦图表后可按 `+`、`-`、`0`。右上角可全屏查看，按 Esc 返回。展开 Mermaid 可阅读流程图源码。本机完整检出时可打开实现文件，发布页显示相对路径。页面只展示流程，不调用系统脚本。

[流程数据](./WorkflowData.js)按两端面板的选项 ID 维护。安装项变化时，对照面板清单和对应脚本更新步骤、相对路径及[导出校验](../../.github/Pages/Build.mjs)中的组数和选项数。地址绑定和组合推送可通过 `next` 指定分支。每个步骤对应一项，数字指向从零开始的下一步，下标对依次表示是和否，`true` 表示成功结束，`false` 表示停止。导出时校验下标、可达性和结束状态。图表使用本地 [Mermaid 12.4.1](./Vendor/Mermaid-LICENSE.txt)，进入实拍区附近才加载。[缩放与平移](./diagram-viewport.js)沿用 JobsIM 官网的交互。

在[编程语言](./index.html#languages)查看七种语言的项目识别条件和 52 个动作。可搜 `Cargo.toml`、`go vet`、`C++` 或「创建虚拟环境」。目录计数按语言组统计，每组里的动作可逐项勾选。选择[访达扩展](../MacOS@Extension/【MacOS】编程语言开发辅助工具/README.md)或[资源管理器扩展](../WindowsOS@Extension/【WindowsOS】编程语言开发辅助工具/README.md)查看安装方式。安装后，右键单个项目根目录即可运行工具链体检。

在[安装说明](./index.html#packages)打开对应平台的仓库，选择 `Code → Download ZIP` 并完整解压，保留脚本、清单与功能包。下表列的是本地源码布局。下载版本若缺少 `管理面板/`，请用该版本根目录的兼容入口。

| 平台 | 双击打开 | 工程与界面源码 | 兼容入口 |
| --- | --- | --- | --- |
| [macOS](https://github.com/JobsKits/MacOS_Extension) | `JobsFinderManager.app` | [`JobsFinderManager.xcodeproj`](../MacOS@Extension/管理面板/JobsFinderManager.xcodeproj) · [`SelectFinderExtensionFeatures.swift`](../MacOS@Extension/管理面板/SelectFinderExtensionFeatures.swift) | 根目录的 [`.app`](../MacOS@Extension/【MacOS】🧩管理Finder扩展.app) 或 [`.command`](../MacOS@Extension/【MacOS】🧩管理Finder扩展.command) |
| [Windows](https://github.com/JobsKits/WindowsOS_Extension) | `JobsExplorerManager.exe` | [`JobsExplorerManager.csproj`](../WindowsOS@Extension/管理面板/JobsExplorerManager.csproj) · [`Scripts/Installer.psm1`](../WindowsOS@Extension/管理面板/Scripts/Installer.psm1) | 根目录的 [`.cmd`](../WindowsOS@Extension/【Windows】🧩管理资源管理器扩展.cmd) |

Windows 程序依赖 `.NET Framework 4.8`、`Windows PowerShell 5.1` 及上述完整目录。若下载的版本没有预编译程序，可从根目录的兼容入口启动。

## 四、<span id="管理面板截图与操作">管理面板截图与操作</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

在[面板截图](./index.html#screenshots)按「勾选功能」和「调整顺序」对照两个平台。每张图旁都标明系统、文件管理器和操作。截图每 6 秒切换一次。可用缩略图、左右箭头、键盘方向键或横滑切换，点击图片查看原图。手动切换后暂停轮播，点击播放可继续。系统开启「减少动态效果」时默认暂停。网站使用 [Screenshots](./Screenshots/) 内的副本，支持离线查看。

Windows 截图来自新版管理面板。Windows PowerShell 5.1 预览已加载 41 个包，197 项功能均显示图标。图中的「返回选择」只返回勾选结果。

| macOS · Finder | Windows · Explorer |
| --- | --- |
| **macOS · Finder · 勾选功能**<br>[![macOS · Finder · 勾选功能](./Screenshots/macOS/manager.png)](./Screenshots/macOS/manager.png) | **Windows · Explorer · 勾选功能**<br>[![Windows · Explorer · 勾选功能](./Screenshots/Windows/manager.png)](./Screenshots/Windows/manager.png) |
| **macOS · Finder · 调整顺序**<br>[![macOS · Finder · 调整顺序](./Screenshots/macOS/edit.png)](./Screenshots/macOS/edit.png) | **Windows · Explorer · 调整顺序**<br>[![Windows · Explorer · 调整顺序](./Screenshots/Windows/edit.png)](./Screenshots/Windows/edit.png) |

在[管理面板说明](./index.html#manager)查看排序与清理规则。点组头「✍️ 编辑」，用浅绿 ↑ 或浅黄 ↓ 逐行移动，或拖到组内任意位置，点「✅ 完成」。仅首行不能上移、末行不能下移。Windows 面板顶部可直接切换安装和卸载，拉宽窗口可以并排查看两列功能。每个组都能排序，顺序保存在本机。Flutter 和前端菜单仅调整同一层级内的顺序。不同扩展的一级菜单位置由资源管理器决定。macOS 的 18 组共 224 项，默认一级顺序为新建、打开、修复、其余工具、清理或删除。同组动作可以跨默认类别移动。更新联合 App 后，重新右键即可看到保存的顺序，部分动作隐藏时其余项的相对位置不变。使用安装位置路线时，卸载中可提交清理，清理中也可提交卸载。macOS 分开显示两项任务，Windows 在上一项成功后自动执行已排队的另一项。安装和更新须等待任务全部结束。

Windows 的 [Flutter 工具](../WindowsOS@Extension/【WindowsOS】Flutter开发相关辅助工具/README.md)可分别勾选修复 Dart 导入、打包 Android（APK / AAB）、升级 Linux 依赖和 `flutter clean`。[清理 Android / OpenHarmony 构建产物](../WindowsOS@Extension/【WindowsOS】清理构建产物/README.md)只处理所选工程的这两个平台，保留其他平台产物和共享缓存。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
