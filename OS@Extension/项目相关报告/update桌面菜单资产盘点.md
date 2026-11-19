# update 桌面菜单资产盘点

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、入口、默认值与生命周期](#assets)
- [二、空白窗口控制流与修复](#window-order)
- [三、源码、成品与验证状态](#verification)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

按 2026-11-18 当前源码及现场核验记录。用户反馈更新环境会额外打开空白终端；本表区分源码控制流、已有终端下的原生验证和未执行的冷启动／真实升级。

## 一、<span id="assets">入口、默认值与生命周期</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 项目 | 当前实现 |
| --- | --- |
| 功能与范围 | [JobsEnvironmentUpdater](../MacOS@Extension/JobsEnvironmentUpdater/README.md)，ID `environment-update`；仅系统桌面空白菜单。当前 [**WindowsOS**](https://www.microsoft.com/windows) 清单没有同款 update 功能，既有本项范围为用户指定的 [**MacOS**](https://www.apple.com/macos/)。因此 Windows 不存在对应双窗口链路，本任务不新增 Windows 更新功能。 |
| 点击链路 | 背景菜单 principal → 固定顺序协调器 → 精确宿主的 `jobsenvironmentupdater://update?id=UUID` → `AppDelegate.swift` → [EnvironmentUpdateTerminalLauncher.swift](../MacOS@Extension/JobsEnvironmentUpdater/JobsEnvironmentUpdater/EnvironmentUpdateTerminalLauncher.swift)。 |
| 默认执行 | 无参数执行随包完整 update，展示自述后自动维护；不等开场、逐项或收尾输入，启动时可能一次系统密码，随后 `sudo -n` 并保活。真实升级不属于本次验证。 |
| 请求持久化 | UUID 在宿主本次进程内去重，不写全局设置；空白窗口修复不改变去重、更新范围或维护顺序。 |
| 终端窗口 | 先以 `launch` 启动应用而不发送 `run`／`reopen`，单次 `do script` 创建执行窗口，随后 `activate`；不指定现有 window／tab，不占用用户会话，也不关闭用户窗口。 |
| 快照与退出 | 随包脚本与 `_lib` 复制到权限 0700 私有目录，原 App 更新或卸载不截断已启动载荷；退出按原码汇报并回收快照，业务日志保留。 |
| 关联清理运输 | [DiskCleanupTerminalLauncher.swift](../MacOS@Extension/JobsDiskSpaceInfo/JobsDiskSpaceInfo/DiskCleanupTerminalLauncher.swift) 采用相同启动顺序；清理选择语义和各端实现另见[磁盘资产表](./磁盘空间信息资产盘点.md)。 |

## 二、<span id="window-order">空白窗口控制流与修复</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

原两启动器先 `activate` 再 `do script`。激活 Terminal 的开窗行为与随后不指定目标的 `do script` 分成两个步骤，存在先生成空白窗口、再生成执行窗口的条件。本次以显式 `launch` 启动应用而不发送 `run`／`reopen` 开窗事件，再按本地脚本范本先提交 `do script` 后激活，使应用显示时已有本次执行窗口。

该修复依据源码控制流与既有范本；本机 Terminal 当时有用户窗口，未为复现冷启动退出应用或关闭用户窗口，因此不把冷启动双窗口根因及修复效果写为已原生证实。

## 三、<span id="verification">源码、成品与验证状态</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

下表的文件差异与登记观察记录本轮update／clean定向发布阶段；同任务随后“发送到”的最终联合App核对另见[发送到资产盘点](./发送到设备资产盘点.md#current-destination-reconnect)。各阶段回执分别保留，不能将前一阶段的差异数量解释为后续全部模块更新后的总数。

| 验证 | 状态与依据 |
| --- | --- |
| update 运输回归 | 33 项断言通过：请求白名单、私有快照、退出码、链接拒绝、实际 AppleScript 编译、仅一次执行、不引用用户 window／tab、显式 launch、先命令后激活。 |
| clean 运输回归 | 生产运输及宿主去重夹具通过；只执行 `fixture-only; exit 7` 假载荷。 |
| 原生已有窗口 | 各生产启动器的方法生成一次仅打印唯一标识的命令，update／clean 各轮都只新增一个窗口；核对标识及空闲后只关闭本轮测试窗口，原窗口 ID 集合保全。[原生回执](../MacOS@Extension/work/TerminalSingleWindow-20261118/native-window-receipt.json)。 |
| 双架构成品 | 两宿主及 FinderSync 的 arm64／x86_64 构建、严格 deep 验签通过。update [成品](../MacOS@Extension/JobsEnvironmentUpdater/work/TerminalSingleWindow-20261118/Build/Products/Debug/JobsEnvironmentUpdater.app)、clean [成品](../MacOS@Extension/JobsDiskSpaceInfo/work/TerminalSingleWindow-20261118/Build/Products/Debug/JobsDiskSpaceInfo.app)。 |
| 开发登记清理 | 仅撤销本次两个 `TerminalSingleWindow-20261118` 构建路径的临时 FinderSync／LaunchServices 登记，现场已安装路径保留。 |
| 现场发布 | 联合 App 完整备份后仅定向替换两宿主可执行与本轮 clean 脚本／README并重签相关层级，严格 deep 验证通过。368 项文件中仅 7 项目标代码／资源／签名变化，另 361 项及全部模式／归属／链接保全；Finder 插件和现场既有 Info.plist 保留。实际指令与双架构成品一致，仅在比较副本中剥离签名核对；原权限保留。发布时无两宿主进程，下一次 URL 将载入新指令，用户已有快照与会话不动。[发布回执](../MacOS@Extension/work/TerminalSingleWindow-20261118/deployment-verification.json)。 |
| 发布后登记 | 16 项原安装登记的精确路径与启用状态在 31 次／64.162 秒观察中逐字一致；本次两构建路径不在登记中。[稳定性回执](../MacOS@Extension/work/TerminalSingleWindow-20261118/registration-stability.json)。 |
| 待核项 | Terminal 冷启动／运行但无窗口的原生测试、真实桌面点按和真实 update 升级未执行；没有为验证运行升级、真实清理或修改终端全局偏好。 |

备份目录由工作区[备份指针](../MacOS@Extension/work/TerminalSingleWindow-20261118/backup-path.txt)记录；发布核对包含逐文件哈希和模式／归属，不把签名或编译成功视为真实菜单验收。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
