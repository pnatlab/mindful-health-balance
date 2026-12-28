# Mindful Health Balance by MSxAI 使用指南

## 1. 这款应用是什么

Mindful Health Balance by MSxAI 是一款轻量、本地优先的日常自我照顾与反思应用，以简单易用的方式分享 MindfulSystem × AI 的部分经验与理念。应用重视日常觉察、由用户主动记录和掌握个人数据，核心功能无需 AI 服务、账号或集中式健康数据后端。MHB 分享了 NuTuenSai 的部分沟通风格，反思反馈及支持的个性化措辞基于记录的信息，通过预先设计的规则和语言模板生成，后台没有实时运行的大语言模型（LLM）。可在关于页面查看**关于 NuTuenSai 的反思反馈**。

应用会把一天中真实记录的信号保存为结构化的本地数据，例如：

- Hydration / 饮水
- Caffeine & Sugary Drinks / 咖啡因与含糖饮料
- Load & Recovery / 负荷与恢复
- Mind State / 当天整体心境与压力
- 观照练习情境（Practice Context）、Mind Note 与 Reflection

它不是医疗诊断工具，也不能代替医生、专业照护或既定的医疗随访。

本指南说明 **v2.5 — Back to Balance**（P1.5 Living Balance）。当前暂停餐食记录。此前保存的餐食仍独立于 `Daily_Log`，可按原有契约导出到 `Meal_Log`；应用不会自动迁移历史数据或修改受保护的 Master 工作簿。

应用的价值不在于成为生产级 SaaS，而在于提供一个由用户拥有、可以导出、可以检查，并能由用户主动交给 AI 协助反思的个人数据层。数据的最终意义仍由用户决定。

### 隐私、存储与数据延续

当前表单草稿、Daily Log、个人资料、语言和主题保存在此设备的浏览器存储中。MHB 无需账户，没有集中式健康记录数据库，也不会自动跨设备同步。MHB 不会加密浏览器存储，它也不是永久备份。当前 GitHub Pages 地址与同一 origin 下的其他页面共享 `pnatlab.github.io`；项目路径和 MHB 前缀 key 不是安全边界。GitHub 表示，GitHub Pages 会记录并保存访问者 IP 地址以维护服务安全。

在线打开页面时，浏览器会从 `cdn.sheetjs.com` 请求用于 Excel 的 SheetJS。该脚本在同一页面环境中运行，应用代码不会把工作簿附加到脚本请求中。应用 shell 缓存完成后，日常记录和本地规则 Reflection 可离线使用；请不要依赖离线 Excel。详情请查看 关于 → **隐私与数据归属**。

导出的 Excel 可能包含 Daily Log 行、Reflection 文字、摘要与说明工作表、历史 `Meal_Log` 和已保存的 `User_Intention_Profile`，其中可能有 Mind Note 等个人内容。导入会先显示预览，并在确认后替换目标设备的整份 Daily Log，不会合并或同步；个人资料另行确认。Meal history、草稿、语言和主题不会恢复。导入前请先导出目标设备已有记录。

## 2. 什么时候使用

可以在一天中的三个自然时点轻量使用：

- 早晨 / 一天开始时：选择 Energy 与 Mind，并填写 Sleep Hours，或选择大致的 Sleep 类别
- 白天：记录饮水、饮料，以及当天主要活动
- 一天结束时：点击 `今日回顾` 生成 Reflection，再点击 `保存今日 Reflection`

不需要整天开着应用。把它当作一天开始、进行中与结束前的一面温和镜子即可。

不必填满每个字段。真实、持续的数据比勉强补全更有价值。留空表示没有记录或尚不确定，不代表失分或做错了什么。

## 2.1 切换语言

可以在欢迎页或关于页面切换语言：

```text
TH | EN | 中文
```

默认语言为泰语。选择语言后，应用会把设置保存在当前浏览器的 localStorage key `mindfulHealthLanguage` 中。

切换语言会改变界面文字和之后生成的 Reflection 语言，并把语言偏好保存在当前浏览器。语言控件不会传输健康记录。页面另行请求 SheetJS 的情况请查看“隐私与数据归属”。

## 2.2 欢迎镜面

每天第一次打开应用的 session 中，会先看到 带有 MHB 标志的欢迎页面，再进入 dashboard。

这一页是开始记录前让注意轻轻安住的空间，不是测验，不是健康评估，也不判断今天“好”或“不好”。

点击 `开始今天` 进入 dashboard。同一天、同一个 session 内刷新页面时，欢迎页不会每次重复出现。

如想再次查看欢迎文字，可以在关于页面点击 `Open Welcome`。

## 2.3 浅色 / 深色模式

欢迎页和关于页面都有 `自动`、`浅色` 和 `深色` 按钮。

应用会把所选主题保存在当前浏览器的 localStorage key `mindfulHealthTheme` 中。主题只改变外观，不会删除 Daily Log，也不会影响 Import / Export。

## 2.4 根据本地时间自动切换主题

选择 `自动` 时，应用会依据设备本地时间选择主题：

- 07:00–18:59 使用浅色模式
- 19:00–06:59 使用深色模式

如果手动选择 `浅色` 或 `深色`，应用会保持该设置，直到再次选择 `自动`。

## 2.5 主要页面结构

通过欢迎页后，应用分为 5 个主要 view：

- `今天`：分两步填写当天信息。`今日信号 1/2` 包含 Energy、Mind、Sleep Hours/Sleep、饮水、Drink Profile、Load & Recovery；`Mind Note 2/2` 包含观照练习情境、Mind Note 与前往 Reflection/NuTuenSai 的入口
- `反思`：通过圆形按钮生成 Reflection，使用紧凑的重点选择器，只读查看并自行决定是否保存
- 保存有变化的今日信号或心情记录后，刚生成的回顾会收起，显示**今日回顾**圆形按钮。再次点击才会根据新信息生成回顾。重复保存相同内容会保留当前回顾。保存今日数据会保留你在旧版本中编辑的文字和 Daily Log 中已保存的回顾。重新打开应用后，仍会按这些规则处理。来源不明的旧草稿会保留。若想重新开始，请先点击**清除回顾**，再点击**今日回顾**。
- 打开**概览**，选择最近 7、14、30 条已保存记录或全部可用记录。页面会显示实际日期范围和记录天数。选择主题后，点击**回顾一下**。自动模式优先查看可用记录天数较多的主题。展开**这段回顾依据了什么？**即可查看依据和限制。选择或已保存数据变化后，可再次生成回顾。
- 圆球的颜色随所选主题变化。点击**收起回顾**可折叠依据并返回圆球。若数据和选择未变，再点**回顾一下**即可继续阅读原来的内容。展开**这段回顾依据了什么？**，在末尾点击**进一步查看数据**，进入本地回顾、引导式数据房间和 Signal Engine。**记录与 Excel**仍在概览中。
- `个人设置`：可选名字、称呼、泰语反思结束语风格和前一天的关注设置
- `关于`：Record、Reflect、Understand 的介绍、系统说明、语言、主题和欢迎页

Living Balance 显示所选日期的当前表单：饮水、饮品、睡眠、活动、精力、心境与观照练习。每项已填写的信号有独立图层和文字值，空白代表未填写。Daily Log 状态单独显示该日期已保存的各部分。Mind Note 保留您的原文、显示保存状态，并可打开原有编辑器；准备好后再明确保存。记录、反思与了解全貌可以独立使用。

切换 view 不会清除当前表单，也不会删除已有 Daily Log。

### 个人设置（Intention Profile）

可选择名字、泰语称呼方式（`senior_name`、`polite_name`、`name_only`）和结束语风格。问候预览会使用所选名字和称呼。切换到泰语后，保存前即可查看每日反思和生活概览各自的结束语。默认不添加结束语。“简洁”只添加一句简短的结束语，不会缩短正文。保存后，新生成的泰语反思会使用所选风格。英语和中文反思仍使用原有表述。

此前保存的出生日期/年份、情境及边界备注仍保存在浏览器中，可能包含在 Excel 导出的 `User_Intention_Profile` 中。当前表单不再收集这些资料，应用也不会据此进行解读。保存或清除名字、称呼和语气时保留旧资料。确认删除全部个人资料可以删除整个本地 profile，已保存的 Daily Log、餐食、反思文本及已导出的文件仍保留。用户可以自行选择向外部 AI 分享工作簿。

### 轻轻回看前一天

在 **个人设置 → 前一天的关注设置** 中，选择想在每日反思前留意的内容。默认状态为 **关闭**。欢迎页上的 **知道了** 和 **关闭通知** 只会关闭更新通知。你可以在 **关于 → 轻轻回看前一天** 再次阅读。

- **自动** 同时使用两项 MHB 规则。饮水记录大于 0 且不超过 1,500 毫升，或活动负荷达到 6 分或以上时，会显示相应记录。
- **自定义** 可选择饮水记录、活动负荷或两者。饮水可使用 MHB 规则，也可选择 **使用我的目标**。只有大于 0 且低于目标的记录才会显示。例如目标为 2,000 毫升时，1,800 毫升会显示，2,000 毫升不会。目标范围为 500 至 4,000 毫升，每次调整 250 毫升。活动负荷规则保持不变。
- 点击 **保存关注设置** 确认。保存前仍以 **当前生效** 显示的模式为准。选择 **放弃更改** 可恢复已保存的设置。展开 **这些参考规则来自哪里？** 查看规则和资料来源。

打开 **反思**。每日反思标题上方会显示所选日期前一个日历日已保存且符合条件的 Daily Log 记录。例如选择 1 月 1 日时，应用只查看 12 月 31 日。如果前一天没有记录，应用不会改用更早的记录。展开 **为什么显示这些内容？** 查看来源日期、记录值及比较规则。此区域独立于圆球生成的反思，也不会写入已保存的反思文本。

饮水记录可能只涵盖部分时段。活动负荷是 MHB 对已记录活动的评分。这些数据无法判断身体是否获得了足够的水分，也无法判断疲劳程度或恢复需求。个人目标只用于比较记录，不是医疗建议。没有显示提示也不能说明健康状况。

如需暂停，选择 **关闭** 并点击 **保存关注设置**。如需删除已保存的设置和保留的自定义选项，选择 **忘记关注设置** 并确认。名字、称呼和语气的保存与清除操作独立进行。删除全部个人资料也会删除关注设置。设置仅保存在此浏览器中，Excel 无法备份或恢复这些设置。导入记录会改变用于比较的数据，但不会更改你的选择。

从 v1.9.2 的 Today Input Step Flow 起，`清除当前表单` 只出现在 `今日信号 1/2`。`今日信号 1/2` 与 `Mind Note 2/2` 都可以直接点击 `保存到 Daily Log`。前往 Reflection/NuTuenSai 只是导航，不会自动保存。

名为 `恢复今日记录` 的按钮位于清除按钮旁，读取的是所选记录日期的 `Daily_Log`，通常为今天。若该日期没有记录，会先询问是否将最近一行载入所选日期的表单。它不写入主要 Daily Log 行，也不生成 Reflection，但会尝试保留恢复后的草稿。草稿写入无法确认时，表单内容仍显示，并提示失败；请保持页面打开，恢复存储访问后重试。

导入包含今天 Daily Log 的 Excel 文件后，如需继续当天的记录，请返回“今天”并点击“恢复今日记录”。如果当前表单已有信息，MHB 会先询问是否替换。

白天填写或选择信息时，当前表单会作为 draft 自动保存在本地浏览器。刷新后，表单内容仍可恢复。draft 不等于已保存的 Daily Log，直到用户点击保存按钮。

同一天重复保存采用 source-aware safe merge：从 `今日信号 1/2` 保存时只更新今日信号，并保留 Practice Context、Practice Note、Mind Note 与 Reflection；从 `Mind Note 2/2` 保存时更新 Practice/Mind Note 字段，但保留已有 Reflection；Reflection 页面只在用户点击保存时写入当前回顾。

Today 页面顶部有小型 step switcher，可在 `今日信号 1/2` 与 `Mind Note 2/2` 之间切换。页面底部按钮仍是每一步的主要操作。

顶部 Daily Log 状态条显示当天三个层次中哪些已保存：`今日信号`、`Mind Note` 与 `Reflection`。它只用于定位，不是完成度评分。

从 v1.9.3 起，应用加入可选的 `Sleep_Hours` 与 `Run_Detail_JSON`，同时保留原有 `Sleep` 与 `Activities`，兼容旧 Daily Log 与 Excel。

从 v1.9.4 起，Reflection/NuTuenSai 能更具体地读取当天的睡眠小时、跑步细节、跑步类型、轻量 coding / AI-assisted work 与饮水背景，但不会提供训练或医疗建议。

从 v1.9.5 起，Reflection 可把最近 1–3 行 Daily Log 作为很轻的连续背景，例如睡眠不足的延续、持续负荷、跑步后的恢复、饮水变化或认知负荷。当天输入始终优先；这不是 chatbot memory、周期分析、诊断或 coaching。

从 v1.9.6 起，`今日信号 1/2` 使用两个主要 card：`Daily Signal Cockpit` 显示四个信号的状态，`Active Signal Detail` 每次展开一个类别。四个信号是心境、饮水、饮料与工作/活动。

Cockpit 中的 `尚未填写`、`已有一些信息`、`已可轻读` 仅是视觉反馈，不是评分、成功状态或判断。

从 v1.9.7 起，Cockpit 以 signal constellation 呈现，四个 node 围绕中央 `Daily Balance Orb`。Orb 与 signal dots 只帮助观察今天的信息是否开始成形，不是 KPI。

从 v1.9.8 起，Reflection/NuTuenSai 会从当天输入中选择 2–4 个有意义的 anchor，例如饮水、睡眠小时、饮料背景、activity/load、run detail、Mind Note 或轻量 continuity，再形成自然但仍然 rule-based、local-first、non-medical 的 overview。

v1.9.8b 的少量 emoji pause marker（如 🩵 或 💧）只帮助长句呼吸，不是标题、分数、诊断或隐藏类别。

v1.9.8c 会减少重复连接词，并在信息丰富时使用较短段落，但不会增加新的意义。

从 v1.9.9 起，`Mind Note 2/2` 包含可选的观照练习情境 card。MHB 2.1 使用邀请式文字“今天，心可以轻轻安住在哪里？”，通过身体、感受基调、心/念头、可观照的原则四类，以及没有练习/其他，记录可选的 practice root/type、时长与 `Practice_Note`。这些信息只作为 Field Review 与明确选择 `practice_context` root 时的有边界 Reflection 情境，不评分，也不判断练习质量。

MHB 2.0 建立的 Field Review、Signal Engine 与 User Intention Profile 仍是 MHB 2.1 的稳定基础。`处理数据` 读取 localStorage 中的 `Daily_Log`，没有 free-form ask，也不调用 LLM。

Reflection/NuTuenSai 页面有 `返回 Today 1/2` 与 `返回 Mind Note 2/2` 的次要按钮。它们只导航，不保存、不清除，也不重新生成 Reflection。

Today 中已填写的主要 card 会出现很轻的蓝色层。这只表示当前表单已有信息，不是完成、诊断或评价。

## 3. 各部分使用方法

### 处理数据 / Field Review

从**概览 → 回顾一下 → 这段回顾依据了什么？ → 进一步查看数据**进入本地回顾。这里单独选择本浏览器最近的 7、14、30 条记录（默认 30 条）或全部记录。日期与空白值的处理方式不同，结果可能与阶段回顾有差异。

阶段回顾按可用日期统计，本地回顾逐条统计，包含重复日期。返回概览时，如果回顾条件和数据未变，可继续阅读原来的内容。本地回顾的平均饮水量只用大于零的记录。Signal Engine 按同一条记录中的配对数据统计，部分空白值可能转为零。

Review card 涵盖 hydration、sleep/recovery、load/recovery、drinks/caffeine/sweetness、Mind Note/support need 与缺失/留空数据。每张 card 分为三层：`Daily_Log` 证据、NuTuenSai 的有边界读取，以及下一次可轻轻观察的方向。少于 3 行时，系统会说明数据仍薄，只能看到初步信号。

如果记录日期不连续，请结合实际日期阅读摘要。

页面使用 compact Daily_Log context header，把 `LOCAL FIELD REVIEW`、timeframe、真实数据 overview chips 与边界说明放在一起，不增加图表库，也不离开 `Daily_Log` 证据。

六个房间保留各自的 NuTuenSai 背景图，分别对应饮水、睡眠/恢复、负荷/恢复、饮料、Mind Note 与缺失数据。图片只是 presentation layer，不改变逻辑，也不增加 LLM、free-form 或 correlation。

Field Review 使用统一术语 **引导式数据房间（Guided Field Rooms）**。它是 Guided Reading，不是聊天模拟。用户先选择数据房间，再选择阅读角度：

- 概览
- 数据证据
- 下一次轻轻观察
- 查看全部

每个房间一次只显示一张 reading card，并提供当前角度提示、非评分的 `✓ / ○` progress、轻量 angle chips，以及返回、重新选择角度、到这里就好或阅读下一个角度等导航。阅读状态只存在于当前 session，不写入 Daily Log 或 workbook。

导航语法保持一致：左侧表示返回或回到角度菜单，右侧表示结束或继续。Related-room cards 是前往其他数据房间的路径，不是 AI 建议。

Sidebar 将六个引导式数据房间与英文 `Signal Engine` 分开，明确它是特殊 engine，而不是第七个反思房间。

`关系` / `Signal Engine` 进行保守的关系读取，只计算 `Daily_Log` 中 numeric-to-numeric 的 Pearson relationship，例如 `Water_ml`、`Sleep_Hours`、`Load_Score`、`Caffeine_Score`、`Sugar_Score` 与 `Practice_Minutes`。最多显示 5 个满足数据规则的关系，并按 `|r|` 排序。每行使用易懂的信号名称、pair-specific icon/accent、自然语言说明、`r` 与 配对记录数 的 evidence chips，以及同向/反向/不清晰的简短图例。原始 column pair 仍作为可检查证据；detail panel 也为不熟悉统计的人解释 `r`。

点击关系行会打开由 Meaning Voice Matrix 确定的 `MHB · NuTuenSai` 意义层，并显示“下一次可观察什么”。它把 correlation 转为自我观察 prompt，不是建议，也不宣称因果。系统尚不 map category fields，并始终说明 correlation 不等于 causation。

此页面不是 chatbot，不调用 LLM，不接收 free-form 问题，不诊断，也不提供医疗建议。空白只表示没有记录，不是错误或失分。

如需查看已导出的 workbook，请先在 `Log` 导入 Master Excel，随后 `处理数据` 会读取导入 localStorage 的 Daily Log。

### Today State

按今天真实感受到的情况选择即可，不必追求精确：

- Energy：低 / 中 / 好
- 今天整体心境：很沉重 / 不安 / 有压力 / 一般 / 还可以 / 感觉不错 / 放松
- Sleep Hours：可填写小数，如 6.5
- Sleep：可由 Sleep Hours 推导为少 / 尚可 / 好；未填写小时数时也可直接选择大致类别

整体心境是从沉重到较轻/较好的有序描述，不是分数。`一般` 是中点，只需选择最接近今天真实状态的词。

Sleep Hours 的推导规则是：`< 5` 小时 = 少，`5 至 < 7` = 尚可，`>= 7` = 好。它是用户自报的恢复情境，不是诊断或健康结论。

`今天整体心境` 旁的小蓝心标记当天主要心境观察；Mind Note 中的 `这条记录的感受` 只描述那条 note，不评价整天。

`还可以`、`感觉不错` 与 `放松` 让数据也能记录心是支持力量的日子，而不只记录压力。它们仍不是 performance score，也不能证明整天都很好。

Today State 的小型日光/月光视觉根据浏览器本地时间变化，只帮助感受一天节律，不改变数据或计算。

可选的 `Energy Cause` 可以补充低能量与支持能量的背景，例如睡得少、睡得够、吃得少、饮水少、剧烈运动、deep work、压力、心较轻或尚不确定。

Energy level 与 Energy Cause 有时看似相反，例如能量低但睡够，或能量好但仍有压力。系统不会把它当作错误，而是看作身体、心与恢复可能处于不同层次。

### Hydration

用近似量记录饮水：

- `+250 ml`：小杯或少量补水
- `+500 ml`：一瓶或大杯
- `+半瓶`：约半个大瓶
- `Reset`：重新计算当前表单的饮水量

不需要一次大量饮水。分散在一天中慢慢喝即可。Hydration 关注合适的节律，不是喝得越多越好。

Hydration card 会根据当天情境显示弹性范围，以基础饮水 + load/出汗 + 身体 cue 为原则。例如休息日约 2.0–2.4 L，认知工作约 2.4–2.8 L，easy run 或大量步行约 2.6–3.0 L，short quality run 约 2.8–3.3 L，long run / 大量出汗约 3.2–4.0 L，并强调分散饮用。

这些数字是 self-care guidance，不是必须达成的目标，也不是医疗建议。系统会区分 activity load 与单纯 recovery signal；只有睡少、能量低或心境沉重时，不会自动判断为高负荷日。

### 以前保存的餐食记录

P1.4 暂停新餐食记录、编辑及 Reflection 的餐食提示。过去保存的餐食仍保留在浏览器中。若存在历史餐食，可在 **概览 → 记录与 Excel → 管理以前保存的餐食记录** 查看并确认删除单条记录。每日记录、已保存的反思文本及已导出的文件不受影响。无法安全读取或身份不明确的记录不会被删除。`Meal_Log` 仍可导出，但无法导入恢复完整餐食记录。

### Drinks / Drink Profile

这里记录白水以外的饮料，如咖啡、茶、可可、甜饮、果汁或汽水。白水仍在 Hydration card 记录，避免重复。

每杯饮料可选择：

- Drink Type
- Sweetness
- Caffeine
- Milk
- Amount

点击 `Add Drink` 加入当天 Drink List，或点击 `Clear Drinks` 清空当前饮料表单。

应用计算 Sugar Score、Caffeine Score、Milk Drink Count 与 Support Count，用于轻量观察。简单原则仍是：“甜饮是一份甜食，不等于水。”

`今天的饮料观察` 是描述性 cue，不是评判或医疗建议。糖或咖啡因较高的日子不代表做错了什么，只需看见 pattern，再决定下一杯是否减少甜度、回到饮水或留出休息。

汽水只是 Drink Type，不一定含糖。系统以 Sweetness 字段为主要依据；zero/low sugar 与高甜度会按所选信息读取，不作饮食道德评判。

### Load & Recovery

选择当天主要活动、负荷或恢复节律即可。Load & Recovery 不只指运动，也包括专注工作、站立工作、看盘、户外劳动、身体活动与 recovery mode。

`睡得少` 属于 Today State > Energy Cause，是恢复信号，不是主要 activity chip。若想记录今天有意放轻，请选择 `休息日` 或 `轻量 / 恢复日`。

- 办公 / 会议与文件
- 轻量 coding / AI-assisted work
- 户外工作 / 体力与出汗
- Deep work / 长时间 coding
- 牙医 / 精细临床工作
- 医生 / 值班或照护患者
- 摄影 / 长时间拍摄
- 投资 / 看盘与分析
- 其他对你重要的工作
- 羽毛球
- 高强度乒乓球
- Easy run
- Short quality run
- Long run
- 大量步行
- 其他运动活动
- 休息日
- 轻量 / 恢复日

选择跑步活动后，会出现可选的 `今天的跑步细节` mini panel，可记录距离、小时+分钟与出汗程度。系统把总时间保存为 `Run_Detail_JSON.durationMin`，并可由距离与时间推导 pace。

“其他对你重要的工作”和“其他运动活动”分别使用各自类别中已有分值的算术平均值。这只是按规则估算的数值，不代表您实际感受到的活动强度。

Run Detail 只用于 load / hydration / recovery 情境，不是训练建议、pace 评价或 performance coaching。

应用将 Load 分为三层：

- Light Load：身体仍有恢复空间
- Moderate Load：今天使用了一些能量，恢复窗口值得保留
- High Load：身体或思绪已使用较多，需要给 recovery 更多空间

Recovery 是持续生活的一部分，不是只有努力够多之后才有资格获得的奖励。

Activity Load Roots 只细化 reflection wording。例如临床工作强调精细操作、眼手与持续专注；摄影强调站立、移动、设备与人的节律；看盘强调 attention 与 decision load，而不是金融建议；户外工作强调热、汗、体力与 hydration；运动/跑步强调 physical/sweat load；休息日仍是有效节律，不是等待加入 productivity 的空白。

Activity roots 不改变 Load Score、Daily Log、Excel export/import 或 schema。应用也不会从当天选择的活动推断用户身份或职业。

### Mindful Reminder

这里会根据当天主要信号显示简短 NuTuenSai 提醒，例如饮水少、咖啡因高、睡眠少、load 高或心境有压力。

目标是帮助回到较稳定的节律，不是制造恐惧，也不是要求一天内解决所有事情。

### 基于信号的反思

从 v1.6 起，Reminder 与 Reflection 会读取应用已有信号之间的关系，包括饮水、饮料、恢复、能量、睡眠与 Mind Note。

从 v1.9.8 起，Reflection preview 与详细 Reflection 使用 input-grounded overview，列出少量当天 anchor，让用户看见 NuTuenSai 是从实际输入出发，而不是凭空解释情绪。

系统不会用这些信号诊断或评判健康。数据很少时，只会温和邀请补充少量真实信息，不会过度分析，也不会在用户未选择或写下担忧/压力时自行推断恐惧。

### Mind Note — 留下今天想留住的一件事

Mind Note 是一个安静的空间，可以轻轻放下今天的一件事：喜悦、普通时刻、尚不确定的感受、正在学习的内容，或较沉重的经验。它不会要求用户先找出问题，也不是 therapy tool 或 medical tool。

Mind Note 之前的邀请“今天，心可以轻轻安住在哪里？”用于可选的观照练习情境。这里的“安住”是让注意有一个温和落点，不表示放松成功、修行成就或精神层级。应用保存 `Practice_Root`、`Practice_Type`、`Practice_Minutes`、`Practice_Context_JSON` 与 `Practice_Note`，但不评价练习质量。

`Practice_Note` 可记录练习情境、善意行动或想记住的有益片段，例如喂鱼、帮助别人、忆起一件善行，或选择不立即反应。它是用户自己的 field memory，只能在明确选择 `practice_context` root 时被有边界地读取；它不是功德积分、自我考核或精神进步指标。

可以这样轻量使用：

- 写下今天想留住的内容，例如满足、普通片刻、学习、不确定，或想轻轻放下的事
- 从温柔/支持、中性/观察中、沉重/需要空间三个组中选择这条 note 的感受
- 选择“今天心可能需要什么”，例如先休息、看见 pattern、温和补水、轻轻继续、谢谢自己或回到当下
- 一句话就够了，也可以留空
- 用它观察心境与 hydration、recovery、load、sleep 之间的节律，而不是评价人格

MHB 2.1 只改变了 Mind Note 的措辞、分组与视觉呼吸空间。MHB 2.2 在运行时感知 `Daily_Log` 已保存日期之间的时间，并只用它调整 Reflection 的开场节奏。既有值仍兼容；Excel、Reflection 的解释、Field Review 与 Signal Engine contract 不变。

### Reflection Generator

点击 `今日回顾`，应用会生成 NuTuenSai 风格的当天 Reflection，包括：

- 系统看到的当天概览
- 一个可轻轻调整的方向
- 简短 Tomorrow Focus
- 有数据时的 compact Mind Note

开场会温和区分第一次记录、接着昨天继续，或在一段没有保存记录的时间后再次回来。它默认只提到一次，然后把注意力放回今天记录的内容。没有保存记录的日子不是失败，不需要补写，也不会改变事实或用户选择的 Reflection Root。

Preview 是 synthesis，不会列出系统检查到的所有字段，以免与上方 NuTuenSai note 重复或变成 raw data dump。Recovery Note、Hydration Note、NuTuenSai Reminder、Mind Note 与 Tomorrow Focus 仍会保存在 Daily Log / Reflections / Excel。

每日回顾为只读。如需修改记录，请返回**今日**或**心情记录**，修改并保存后，再点击**今日回顾**生成新的内容。旧版本中编辑过的草稿仍保留原文。`清除回顾` 只清除当前预览，不删除今日信号、Daily Log 或已保存数据。

新生成的 Reflection 结尾会有一个蓝心 `🩵`，作为轻量 NuTuenSai 标记，不是评分。

Reflection Root 由用户选择本次观察轴，例如饮水、休息、活动、饮料、心境或观照练习。非 Auto root 使用对应的简短 deterministic wording；Auto 接近原有 composer。Root 只调整注意力与措辞，不是 AI 替用户决定什么最重要。

保存 Reflection 时，应用会记录 `Reflection_Root`、`Reflection_Root_Label`、`Reflection_Root_Source` 与 `Reflection_Root_Declaration`，让 export/Excel 保留本次阅读意图。这些字段不是分数、诊断或人生意义判断。

## 4. 保存数据

### Save to Daily Log

在 `今日信号 1/2` 点击 `保存到 Daily Log`，可以先保存当天饮水、饮料、睡眠、活动与 load，不必先进入 Reflection。

在 `Mind Note 2/2` 保存时，可以写入 Practice Context 与 Mind Note，同时让 Reflection 保持空白。

在 Reflection/NuTuenSai 页面点击 `保存今日 Reflection`，才会保存完整的回顾文字。预览显示的是简要内容，保存时会保留系统生成的完整原文或旧草稿的原文。

同一天已有数据时，应用会先询问是否更新，并保留不属于当前保存层的既有内容。

### Daily Log Table

Daily Log Table 用于回看多天节律，例如哪些日子 load 较高、睡得少、饮水少，或心境开始有压力。

MHB 2.2 可以在运行时从 `Daily_Log.Date` 推导最近一次较早的记录日期，以及两次记录之间相隔的日历天数。它不会保存新的计数器，不建立 streak，不提供奖励或惩罚，也不会把暂时没有记录理解为失败。

它不是健康评分表，只是一面帮助观察生活节律的镜子。

如果 MHB 无法读取此浏览器中的 Daily Log，系统会显示恢复提示，而不会把它当作 0 条记录。为保留原始本机内容，Save、Import、Clear、Restore 和 Export 会暂停。请先选择 `在本机备份无法读取的数据`，然后在同一 session 中选择可信的 Master Excel 文件进行明确恢复。系统不会上传或静默重置数据。

### Clear Daily Log

点击 `Clear Daily Log` 会清除当前浏览器中的全部历史 log。操作前应确认，因为它会删除该浏览器 localStorage 中的记录。

## 5. Export / Import

### Export Master Excel

点击 `Export Master Excel` 下载：

```text
Mindful_Health_Balance_Master.xlsx
```

Workbook 的主要 sheets 为：

- Daily_Log
- Summary
- Reflections
- Field_Context
- Field_Review
- Column_Guide
- AI_Context
- User_Intention_Profile（可选）
- Meal_Log

`Summary` 是由 JavaScript 计算后写入的静态导出值，不是 Excel formulas，也不是 AI analysis。

`Column_Guide` 解释原有 column 名称、含义、单位、数据类型、允许与禁止的解释、AI reading note、示例与 canonical status，但不改变 `Daily_Log` header。

`AI_Context` 明确说明 workbook 是 self-care reflection workbook，不是财务、支出、会计、交易或消费文件。例如 `Water_ml` 是毫升饮水量，不是金额。

`Field_Context` 说明数据由用户拥有。若用户主动交给 AI/LLM，只应用于 pattern reflection，不用于 diagnosis 或 medical advice。AI 输出仍须由用户检查。

`Field_Review` 是基于已有数据的轻量摘要，不是疾病诊断或健康风险预测。

Summary 的平均饮水量以全部导出行计算，Field_Review 使用所有有日期的行，空白按零计入。High_Load_Days 等字段统计行数，Unique_Days 统计不重复的日期。

只有当前浏览器中存在已保存 profile 时，才会导出 `User_Intention_Profile`。没有 profile 时，不建立空 sheet。该 sheet 保留名字、称呼、语气及此前保存的出生日期/年份、情境和边界备注；它不是 account、身份验证、medical profile 或隐藏 AI 指令。

当前 master data 文件是 `Mindful_Health_Balance_Master.xlsx`。`.xltx` 只是 template/local artifact，不是日常备份的 master data 文件。

有已保存的 Daily Log、餐食或两者时均可导出。只有餐食时，Daily_Log 仅含表头，不会生成每日信号。Meal_Log 每个 Meal_ID 占一行，日期或食物名称可以重复。缺失信息和旧餐食的空白名称均保留为空。Item_Count 只是历史条目数量，不代表份量或营养。不导出食材详情、钠证据、图片或 AI 置信度。

如有无法读取、不支持、格式有误或 ID 重复的餐食，整个导出会暂停，不修改本机数据，也不静默跳过记录。成功提示只表示已开始下载，不保证文件已被保留。

### Import Master Excel

Meal_Log 仅供导出。确认预览会说明是否含此表及其不导入的边界。浏览器中的餐食均不变，此表无法恢复完整餐食记录。只有餐食的工作簿含空白 Daily_Log，不能替换已有记录的本地 Daily Log，也没有绕过此保护的选项。

点击 `Import Master Excel` 把 master 文件载回应用。

应用先读取并验证 `Daily_Log`，再显示本地与文件中的行数，请用户确认是否替换全部 Daily Log，而不是合并。取消此预览不会写入任何主要记录；格式有误的文件不会进入替换步骤。本地和文件均为空时仍为零行，不会补造记录。只有确认持久化成功后，才提示 Daily Log 导入完成。

数字列在确认前接受检查，继续支持数字、现有转换支持的有限数字文本和可选空白单元格。格式错误或非有限值会停止整份导入，并标明工作表、行号与列名，不显示单元格内容。睡眠和练习时长的既有范围与规范化规则不变。预览会显示经过清理的工作簿文件名；新选择会使旧的待完成读取失效，旧结果或错误不能再确认、写入或覆盖当前反馈。取消后续导入不会回滚之前已获授权并完成的导入。

若 workbook 含有效 `User_Intention_Profile`，应用会先显示 preview，再询问是否替换当前本地 profile：

- Cancel：保留原 profile
- Confirm：以 workbook snapshot 替换整份 profile
- v1 不进行 field-by-field merge
- 没有 profile sheet：本地 profile 不变
- 无效 profile candidate：跳过 profile，同时不应让其他 workbook import 失败

Daily Log 与可选 profile 分别报告结果，不是同一个原子事务。profile 写入失败会单独说明，不会回滚已导入的 Daily Log。请保留可信的 Daily Log 工作簿用于恢复；Meal_Log 不是完整餐食备份，跨标签页写入也没有原子锁。

MHB 的主动记录路径读取和写入浏览器/localStorage；应用没有记录上传接口或自动同步。在线时页面仍会通过网络请求应用资源和 SheetJS。外部脚本与托管服务边界请查看 关于 → 隐私与数据归属。

## 6. 如何打开应用

打开目录：

```text
~/Desktop/MindfulSystem_xAi/apps/mindful-health-balance
```

打开支持的启动器：

```text
Start Mindful Health Balance.command
```

使用固定本地地址 `http://127.0.0.1:4173`。启动器通过本机 Python 3 提供静态页面，不需要账号或应用后端。日常记录和反思无需本地 AI 服务。

直接打开 `index.html` 使用单独的、依赖浏览器实现的 file 存储环境。记录不会自动在 file、`localhost`、其他端口和固定地址之间转移。桌面日常使用请优先使用启动器。

Excel 功能仍依赖浏览器在线加载 SheetJS CDN。

在 iPhone 上联网打开 [MHB 网页应用](https://pnatlab.github.io/mindful-health-balance/)，从 Safari 的分享菜单选择添加到主屏幕，并等待应用缓存完成再离线使用。桌面与移动端使用相同的手动记录体验。Safari 与主屏幕应用的本地存储可能不同，请保持使用同一应用和地址。P1.5 请使用模拟数据测试，真实数据迁移须等待 P2 Excel 连续性验证。

### 记录日期与保存反馈

页首的**记录日期**用于 Daily 表单。跨过午夜且没有未保存草稿时，返回页面或使用控件会跟随今天。未保存的 Daily 表单保留所选日期，刻意保留的历史日期不会被自动改写。

使用**此草稿使用今天的日期**可改变选定的 Daily 日期。若目标日期已有不同的 Daily 草稿，取消会保留原日期及两份草稿；确定会将当前草稿保留在原日期，再打开目标草稿供检查，并暂停本次 Daily 保存，检查后须再次点击保存。源草稿无法保留或草稿无法安全读取时，日期变更停止，表单仍在内存中。单独选择日期不写入目标草稿或建立空白草稿，也不自动合并。已有记录日期不会被移动或补填。

Daily 草稿按日期保留；重新加载会打开今天的草稿或已保存记录，不会自动寻找旧日期草稿。每次 Daily Log 保存都会清除旧的成功提示，验证本次写入后才报告成功。空间、权限或读回验证失败时保留页面中的草稿并说明失败；草稿自动保存失败时请保持页面打开，不要刷新，恢复存储访问后重试。格式损坏的 Daily Log 仍须先做本地原始备份，再明确选择可信工作簿恢复，不会自动清空或修复。

## 7. 重要提醒

- 应用帮助观察 pattern，不评判健康
- 不需要把每个字段填得 perfect
- 不要把应用变成给自己施压的工具
- 出现真实异常症状时，应咨询医生或专业人员
- 目标不是让数字快速变好，而是建立能够长期相处的节律
- 数据 local-first、user-owned，没有 auto-upload
- 只有用户主动 share 时，AI 才能读取导出的 workbook
- 应用不是 therapy、diagnosis、financial advice、risk prediction 或 scoring/judgment app
- 正向信号是 support signal，不是 performance score
- 糖与咖啡因是 drink-load signal，不是 moral score

## 8. 系统的核心句子

“Mindful Health Balance by MSxAI 是一面温和的镜子，帮助我们看见饮水、咖啡、甜饮、load、recovery、sleep 与心如何彼此相连，而不必因为某一天的数据急着评判自己。”
