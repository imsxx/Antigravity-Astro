---
title: "系统排障实战（二）：交叉验证驱动冲突与硬件稳定性的最小闭环"
summary: "承接上一篇的转储分析，介绍如何用控制变量法隔离第三方过滤驱动、验证内存与核心电压稳定性，建立可复现的排障闭环。"
date: 2026-12-17
category: "故障排查"
tags: ["Windows 11", "蓝屏", "硬件排障"]
series: "系统排障实战"
series_order: 2
---

拿到多份 Minidump 的横向统计后，最忌讳一次性同时更新 BIOS、重装系统、换内存条又删驱动——就算暂时不蓝屏了，你也永远不知道真正修好的是哪一环。

## 建立控制变量清单

每次只改动一个变量，并记录观察窗口（建议至少覆盖 48 小时常规负载 + 1 次专项压力测试）：

1. **网络过滤层隔离**：检查是否存在多个 WFP / NDIS / TDI 驱动叠加（例如代理客户端、广告拦截驱动与游戏反作弊内核模块）。
2. **内存与总线基线**：先记录当前 XMP/EXPO 频率与时序，必要时用 `TestMem5` 跑一轮完整校验排除内存位翻转。
3. **CPU 单核低载验证**：很多缩缸或负压过激问题不会在满载烤机时触发，而是在轻载切换 C-State 时蓝屏，建议配合 `CoreCycler` 按核心轮询验证。

## 常用排查命令速查

以管理员身份打开 PowerShell，快速导出已加载的第三方内核驱动清单：

```powershell
Get-CimInstance Win32_SystemDriver |
  Where-Object { $_.State -eq 'Running' -and $_.PathName -notlike '*\Windows\System32\drivers\*' } |
  Select-Object Name, DisplayName, StartMode, PathName |
  Format-Table -AutoSize
```

## 收尾与归档

确认根因并稳定运行 7 天以上后，把本次生效的 BIOS 参数、驱动版本与验证命令整理成排障文档（就像本文这样归入系列），下次重装系统或升级驱动时可以直接按清单复查。
