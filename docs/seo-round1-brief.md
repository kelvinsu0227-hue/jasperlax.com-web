# JasperLAX.com SEO 第一轮实施说明（给 Codex）

> 目标：先把已经有搜索展现的现有页面做好，不新增页面。本轮共 6 件事：
> **① 效果统计口径 ② 首页搜索标题 ③ LAX 接机指南 ④ Rancho Cucamonga 路线 ⑤ 中文包车页 ⑥ 全站旧行李说明统一**（第 6 项沿用已确认的容量，不改变容量）
> 儿童座椅、迪士尼对比、新城市页（Ventura/Ojai 等）等第一轮有数据后再定。
> 基于 2026-12-12 线上版本和 Search Console 数据（https://jasperlax.com/ 网址前缀资源）。

---

## 0. 总规则（先读）

1. **以下内容保持不动**：手机首屏布局和底部导航栏、Moovs 预订流程和所有预订链接去向、取消政策、CPUC TCP 47731、5.0★ / 7 条评论、已确认的行李说明（2–3 人 6–8 件；4–6 人 4–6 件）、所有价格数字。
2. **本轮不新增 URL**，不改现有 URL，sitemap 不增减。
3. **不编造事实**。文中标【待老板提供】的内容，没拿到之前不要上线，也不要用占位文字代替。标【需核实】的外部信息（航站楼、LAX-it、Metrolink/FlyAway 票价等）必须以官方页面为准，并在页面上写明核实日期；核实不了就不写。
4. **更新日期**：本轮不加作者署名（老板确认不需要）。攻略页可加 "Updated {日期}"，只有实际复核过内容才改日期。
5. **价格范围要写清楚**：全站 "From $99" 是最低起价（LA 区），各路线页用各自起价（如 Rancho Cucamonga $129）。不要把两者改成同一个数字，在出现 $99 的通用位置注明 "Los Angeles area from $99"。
6. **多语言**：英文改完后，同样的改动同步到 `/zh/`、`/es/`、`/ja/`、`/ko/` 对应页面（按当地语言自然改写）。注意 `/ja/lax-pickup-guide/` 已经有点击，日文版同样认真改。
7. 保持现有 canonical / hreflang / schema 不被破坏；改动后 Lighthouse SEO 分数不得下降。
8. **验证必须实际执行**：GA4 DebugView、Lighthouse、Rich Results Test 等都要真的运行并附截图或报告。条件不具备（例如没有 GA4 权限、无法在真实浏览器同意统计）时，在交付说明里写“未验证”及原因，不能用读代码代替并声称通过。
9. **未确认的服务不能写成承诺**：标【待老板确认】的内容（目前剩：Rancho 车程分钟数）在确认前不得出现在正文、title、meta、FAQ 或 schema 里。已于 2026-12-11 确认的事实见第 4、5 节。

---

## 1. 效果统计口径（P0，先做）

### 1.1 现状（已在线上代码里确认）
- GA4：`G-GWFSCS26X4`；Google Ads：`AW-17289660089`。
- 代码里已有事件：`whatsapp_click`、`line_click`、`phone_click`、`sms_click`、`email_click`、`booking_start`、`booking_click`、`airport_booking_guide`。其中 `whatsapp_click`、`phone_click`、`booking_click` 同时作为 Ads 转化上报。
- 统计需要访客在横幅里同意后才启用。**拒绝或不操作的访客不会被 GA4 记录**，所以 GA4 数字一定偏低，不能当作总量。
- 这些都是"点击"，不是成交。Moovs 里的实际订单目前没有和来源对应起来。

### 1.2 Codex 要做的（代码）
- [ ] 用 GA4 DebugView 实际逐个验证（先在横幅中选择同意）：5 种语言 × 首页 / 路线页 / 攻略页 / 包车页上的 Book、WhatsApp、电话、短信、LINE 按钮都能触发对应事件。列出不触发的按钮并修复。附 DebugView 截图；没有 GA4 权限就标“未验证”，见总规则第 8 条。
- [ ] 给每个事件加参数：`page_path`、`cta_location`（hero / route_card / guide_inline / closing / nav）、`site_language`。参数不得包含姓名、电话、留言等个人信息。
- [ ] **不修改**同意横幅的默认状态和文案。
- [ ] 不改 Moovs 表单本身。

### 1.3 统计口径（老板和运营用，不需要写代码）

| 指标 | 数据来源 | 口径 |
|---|---|---|
| 自然点击 | Search Console，资源 `https://jasperlax.com/` | **固定窗口**：每周一先记录上一个完整周（周一至周日）的初步数，下周一再补齐该周最终数（Search Console 数据有 2–3 天延迟，周一的数字可能偏低，不能据此判断流量下降）。28 天对比写明起止日期。"非品牌点击"＝排除包含 `jasper` 的查询，单独统计。 |
| 预订入口点击 | GA4，按"会话默认渠道组 = Organic Search"过滤 | `booking_start` 和 `booking_click` **分开记录，不相加**（同一次预订可能两个都触发）。只代表同意统计的访客，看趋势，不看绝对量。 |
| 有效询价 | WhatsApp / 电话 / 短信 / LINE 记录表（人工） | 有路线和日期的询问才算。调度在第一条回复里顺口问一句"您是怎么找到我们的？" |
| 实际订单 | Moovs 订单 + 同一张记录表 | 每单分两栏记来源：**客户自述来源**（Google 搜索 / 朋友推荐 / 其他）和**技术识别来源**（能从 GA4、Moovs 或链接参数确认的自然搜索 / 广告 / 直接访问 / 未知）。客户说"Google 搜索"也可能是点了广告，所以两栏不合并、不互相推断。 |

记录表建议列：日期 · 渠道（WhatsApp/电话/短信/LINE/Moovs）· 路线 · 出行日期 · 客户自述来源 · 技术识别来源 · 是否成单 · 订单金额。

### 1.4 基线（固定窗口 2026-11-11 至 2026-12-08，28 天）
- 全站：**53 次点击、4,572 次展现**。
- 英文首页：938 展现 / 25 点击 / 平均排名 37.2
- `/lax-pickup-guide/`：2,039 展现 / 9 点击 / 平均排名 9.2
- `/zh/tour-charter/`：148 展现 / 0 点击 / 平均排名 14.1

---

## 2. 首页搜索标题与简介（P0）

**只改 `<title>`、meta description、og:title / og:description / twitter 标签。页面 H1、首屏布局和文案不动。**

| 项目 | 现在 | 改成 |
|---|---|---|
| title | Private Toyota Sienna Transfers to & from LAX \| JasperLAX.com | **Private LAX Car Service from $99 – No Shared Rides** |
| meta description | Private Toyota Sienna transfers to and from LAX for up to 6 passengers. Serving five Greater Los Angeles counties; parking and tolls included. Get a trip quote. | **Your own Toyota Sienna to or from LAX for up to 6 passengers. One price per vehicle, not per person. Parking & tolls included. Los Angeles area from $99.** |

- title 不加 "| JasperLAX"（会超过 60 字符；站点名由 Google 根据 WebSite schema 单独显示）。
- 中文版 title：**洛杉矶 LAX 机场私人专车接送 $99 起｜整车不拼车**；meta：**整台 Toyota Sienna 只载您的同行人，最多 6 人。按车计价，不按人头，含停车费和过路费。洛杉矶地区 $99 起。**
- es / ja / ko 按同样意思改写。

验收：
- [ ] 5 种语言首页 title ≤ 60 字符（中日韩按 30 个全角字以内），都包含 "$99" 和"不拼车 / no shared rides"含义
- [ ] 页面可见内容与改动前一致（截图对比）

---

## 3. LAX 接机指南 `/lax-pickup-guide/`（P0，本轮最重要）

### 3.1 先认清搜索意图
Search Console 里这个页面的主要查询是"自己去机场接人"，不是"订车"：
`lax passenger pickup`（35 展现，排名 10.3）、`los angeles international airport drop off`（34，8.9）、`lax pickup area`（21，10.1）、`can i go inside lax to pick someone up`（22，9.3）、`where to pick up international arrivals at lax`、`how to get to departures from arrivals at lax`、`lax terminal 1 pick up`、`terminal b lax arrivals pick up` 等。

所以页面要先把"亲友接机"答好，再自然地给出"不想自己开车去？订一台车去接"的选择。**不推翻现有页面**，现有的等待时间、buffer、Meet & Greet、送机部分保留。

### 3.2 改动

| # | 改什么 | 具体要求 |
|---|---|---|
| 1 | title | **LAX Pickup Guide: Where to Pick Up Passengers at LAX**（≤ 60 字符） |
| 2 | meta description | **Picking someone up at LAX? Wait at a free Cell Phone Lot, then meet at the lower-level Arrivals curb. Booked a private car? Here's where to meet your driver.** |
| 3 | 开头答案 | 把现在的第一段拆成两个并列的短答案框：**"Picking up a friend or family member"**（手机等候区 → 下层到达层外侧路边 → 问清航站楼和柱号）和 **"Meeting a car you booked"**（取完行李 → 到达层指定接客路边 → 把航站楼和白色柱号发给司机）。每个 ≤ 50 词。 |
| 4 | 新增"各航站楼接机"表 | 列：航站楼（T1–T8、Tom Bradley International / TBIT）· 主要航空公司 · 到达层接客位置说明。【需核实】以 flylax.com 当前页面为准，表下写 "Checked against flylax.com on {日期}"。核实不了的格子留空，不要猜。 |
| 5 | 扩充"Uber/Lyft 和预订车有什么不同" | 现有页面已经提到"预订车在航站楼接，不用去 LAX-it"。补成一个短小对比：网约车 / 出租车去哪里上车（LAX-it 及去 LAX-it 的方式）· 预订的持牌商务车在哪里接 · 各自适合什么情况。【需核实】LAX-it 现行规则以 flylax.com 为准。 |
| 6 | FAQ 补真实查询 | 在现有 FAQ 里补（已有的同类问题合并，不重复）：Can I go inside LAX to meet someone? · Where is the passenger pickup area at LAX? · Where do I pick up international arrivals? · Can I get from Arrivals to Departures? · Is parking free when picking someone up?（只写经官方核实的答案） |
| 7 | 给亲友订车的入口 | 把现有 "Picking up family or friends at LAX?" 段落做成醒目卡片：标题 **"Don't want to drive to LAX? Book a private pickup for your guest"**，写 "Los Angeles area from $99 per vehicle"，按钮 **[Book Now – From $99]** + **[Get a Quote on WhatsApp]**，下方列 3–5 个热门路线页链接（LA、OC、Rancho Cucamonga、Pasadena、Irvine）。 |
| 8 | 更新信息 | 页面顶部加 "Updated {日期}"（不加署名） |

- 同步 zh / es / ja / ko 版本（日文版已有点击）。
- 不改"等待时间 / buffer / Meet & Greet / 送机"部分的条款内容。

验收：
- [ ] 打开页面第一屏能同时看到两个短答案框
- [ ] 航站楼表每一格都有官方来源或留空，表下有核实日期
- [ ] FAQ 没有重复问题；FAQPage schema 与页面可见 FAQ 一致
- [ ] 5 种语言同步

---

## 4. Rancho Cucamonga 路线（P1，本轮做）

涉及两个现有页面，**先分清分工，避免互相抢排名**：
- `/routes/rancho-cucamonga-lax/`（及 zh/es/ja/ko 版）＝ **订车页**，承接 "car service / shuttle / transportation" 类查询。
- `/guides/rancho-cucamonga-to-lax/`（仅英文）＝ **比较攻略**，承接 "how to get / train / Metrolink" 类查询，并把订车需求导向路线页。

相关查询（近 3 个月，展现 / 平均排名）：`car service lax to rancho cucamonga` 210 / 21.5 · `rancho cucamonga to lax` 72 / 9.7 · `rancho cucamonga to lax shuttle` 30 / 7.9 · `rancho cucamonga to lax car service` 29 / 13.0 · `lax to rancho cucamonga shuttle` 25 / 11.0 · `lax to rancho cucamonga` 16 / 13.1。

### 4.1 路线页 `/routes/rancho-cucamonga-lax/`
- [ ] title、H1、价格不变。
- [ ] 新增 **"Rancho Cucamonga to LAX: distance & when to leave"**：写 **"about 55–65 miles, depending on your address"**（老板 2026-12-11 确认的实际里程）。车程分钟数老板尚未提供，**不写具体分钟数**，只写"allow extra time for weekday rush hour; we'll suggest a pickup time based on your flight"。
- [ ] 新增 **"Door-to-door from your Rancho Cucamonga home"**：老板确认客户基本是居民区、没有酒店客。写住宅区接送要点：门禁社区告诉我们哪个门、车停在哪里、清晨出发司机提前到达等候。可提 Alta Loma、Etiwanda 等住宅区名称，**不写酒店**。现有页面里 "staying near Victoria Gardens, give us the hotel name" 一类以酒店为主的句子改成以住宅为主（路线页和攻略页都改）。
- [ ] 在正文自然回答 "shuttle" 搜索：**"Looking for a Rancho Cucamonga to LAX shuttle? JasperLAX is a private alternative: the whole Sienna is yours, with no shared seats and no extra stops."**
- [ ] 补 4–6 条本路线专属 FAQ（例：How far is Rancho Cucamonga from LAX?（答：about 55–65 miles） · What time should I leave for a 7 a.m. flight? · Is there a shuttle from Rancho Cucamonga to LAX? · Do you also serve Ontario International Airport (ONT)? → **Yes. ONT airport transfers start from $99 per vehicle.**（老板 2026-12-11 确认）)。不要复制全站通用 FAQ。
- [ ] 加链接到比较攻略页："Comparing Metrolink, rideshare and a private car? →"（现在已有，保留）。
- [ ] 本页 "Passengers, luggage and child seats" 段落的旧行李说法按第 6 节统一替换。
- [ ] 同步 zh / es / ja / ko 版。

### 4.2 比较攻略 `/guides/rancho-cucamonga-to-lax/`
- [ ] 修 meta description：现在是一整段正文（约 360 字符）。改为 ≤ 155 字符：**"Metrolink + FlyAway, rideshare or a private car from Rancho Cucamonga to LAX? Compare time, transfers and luggage, plus a private Sienna from $129 per vehicle."**
- [ ] 新增对比表（HTML 表格）：方式（Metrolink San Bernardino Line + Union Station FlyAway / 网约车 / JasperLAX 私人车）· 大约用时 · 换乘次数 · 带行李和孩子是否方便 · 费用。Metrolink 和 FlyAway 票价【需核实，写来源和日期】；网约车写 "varies by time; check the app"，**不要编数字**；私人车写 "$129 per vehicle, up to 6"。
- [ ] 文末按钮指向路线页：**[See Rancho Cucamonga car service – From $129]**。
- [ ] 加 "Updated {日期}"（不加署名）。

验收：
- [ ] 两个页面的 title / H1 不针对同一个主查询
- [ ] 所有车程和票价数字都有来源（老板提供或官方页面）

---

## 5. 中文包车页 `/zh/tour-charter/`（P1，本轮做）

查询 "洛杉矶包车"：近 3 个月 201 展现、平均排名 19.5；页面近 28 天 148 展现、0 点击、排名 14.1。现在页面内容很少（套餐价格 + 包含/不含），需要加深，让搜"洛杉矶包车"的人看得出能去哪、怎么算钱、适不适合自己。

**现有价格和条款不变**：$480 / 10 小时；含车内饮用水、收费道路通行费、普通停车费；不含小费和活动停车费；超时 $60/小时。

**老板 2026-12-11 新确认、可以写进页面的事实**：套餐含 **200 英里**，超出部分 **$2/英里**；**目的地不限**；**可以和接机/送机合并**；**司机会说中文和英文**。**10 小时从客人上车或预约的上车时间开始计算**（中文照此写；英文写 "The 10 hours start at your scheduled pickup time or when you get in the car."）。

| # | 改什么 | 具体要求 |
|---|---|---|
| 1 | title | **洛杉矶包车一日游｜私人整车 $480/10小时，不拼车** |
| 2 | meta | **洛杉矶私人包车，整台 Toyota Sienna 最多 6 人，$480/10 小时含 200 英里，中英文司机。目的地不限，可与接送机合并，含通行费和普通停车费。** |
| 3 | 开头答案（H1 下） | 一句话讲清：谁的车、几个人、多少钱、包含什么、怎么订。 |
| 4 | 新增"适合谁" | 家庭出游、带老人小孩、接机后直接出发游玩（已确认可合并）、购物、商务拜访、不会说英文的长辈（中英文司机）。 |
| 5 | 新增"常见包车路线示例" | 3–5 条示例行程，写停靠点和大致里程，并说明是否在 200 英里内。例如洛杉矶市区一日游（一般在 200 英里内）；远途如圣地亚哥、棕榈泉奥特莱斯来回可能超过 200 英里，按 $2/英里计算超出部分。里程用地图工具估算并写"约"，不要写成保证。 |
| 6 | 新增"套餐边界" | 10 小时 + 200 英里；超时 $60/小时；超里程 $2/英里；目的地不限；可与接机/送机合并；不含小费和活动停车费。用一个小表格列清楚。计时：从客人上车或预约的上车时间开始算。 |
| 7 | 新增"怎么预订（3 步）" | 发日期、上车地址、想去的地方、人数和行李 → 我们确认路线和报价 → 通过预订入口完成。 |
| 8 | 新增 FAQ（4–6 条） | 司机会说中文吗？→ 会，中英文都可以 · 超过 200 英里怎么算？→ $2/英里 · 可以接机后直接去玩吗？→ 可以 · 停车费谁付？（按现有条款写）· 6 人以上怎么办？（链到 JasperLAXelite.com）。小费只写"不含在套餐内"，不写建议金额。 |
| 9 | 内链 | 中文首页、中文接机指南、中文各路线页底部加"洛杉矶包车一日游"链接。 |

- 英文 `/tour-charter/` 做同样结构的补充（英文查询量小，可以晚一步）。

验收：
- [ ] 价格、包含/不含条款与改动前完全一致
- [ ] 所有【待老板确认】的内容都已有答案或未上线
- [ ] 中文首页和中文接机指南有指向包车页的链接

---

## 6. 全站统一行李说明（P0，老板已于 2026-12-11 确认）

全站仍有旧说法 "at least four / 4 pieces of luggage"（及各语言对应写法），与已确认的行李容量不一致。**统一替换为已确认的说法**，只改这一句（和紧跟着的 "confirm space … before booking" 这类重复确认的句子），段落其余内容（儿童座椅 $30、婴儿车、发行李照片确认等）保留。

| 语言 | 替换为 |
|---|---|
| en | **Luggage: 2–3 passengers fit 6–8 bags; 4–6 passengers fit 4–6 bags.** Traveling heavy? Text us a photo of your bags. |
| zh | **行李：2–3 人可放 6–8 件，4–6 人可放 4–6 件。** 行李特别多？拍照发给我们确认。 |
| es / ja / ko | 按同样意思自然改写 |

2026-12-12 线上全文扫描到的页面（58 个，供核对；**Codex 仍需在源码里全文搜索**，日文、韩文路线页可能用了扫描没覆盖的写法）：

- 英文：`/routes/` 下 beverly-hills、chino-hills、chino、downtown-la、hollywood、long-beach、los-angeles、ontario、orange-county、pasadena、rancho-cucamonga、riverside、san-bernardino、santa-monica、upland（各 `-lax`）；`/guides/lax-airport-transfers-with-kids/`
- 中文 `/zh/`、西班牙文 `/es/`：同上 15 个路线页 + 亲子指南
- 日文 `/ja/`、韩文 `/ko/`：los-angeles、orange-county、riverside、san-bernardino 路线页 + 亲子指南
- `/llms.txt`：本轮只改其中的行李描述，其他内容不动

验收：
- [ ] 源码全文搜索 "at least four"、"at least 4"、"至少 4 件"、"al menos cuatro"、"al menos 4"、"少なくとも4"、"최소 4" 均无结果（与行李无关的用法除外）
- [ ] 所有出现行李容量的页面与首页 "Meet your Sienna" 模块的说法一致

---

## 7. 执行顺序

1. 第 1 节统计（事件验证和参数）——先做，后面的效果才能量
2. 第 6 节全站行李说明统一（纯文字替换，风险最低）
3. 第 2 节首页 title/meta（5 种语言）
4. 第 3 节接机指南（先英文，再 ja / zh / es / ko）
5. 第 4 节 Rancho Cucamonga 路线页 + 攻略页
6. 第 5 节中文包车页

上线后在 Search Console 对改过的 URL 提交"请求编入索引"（不保证重新抓取的时间）。

## 8. 本轮不做（第一轮有数据后再定）

- 新增城市页（Ventura、Ojai、Thousand Oaks 等）：有搜索展现，但目前排名在 60 名以后，先确认接单范围和价格。
- 儿童座椅：已有 `/guides/lax-airport-transfers-with-kids/`，下一轮先评估能否由它承接 "lax shuttle with car seat" 类查询，不新建相似页面。
- 迪士尼攻略的交通方式比较表（下一轮）。
- llms.txt 其余内容同步（低优先级维护项）。本轮只按第 6 节修正其中的行李描述。
- 广告出价调整：先看实际订单和获客成本，不因自然排名变化自动调价。

## 9. 待老板提供 / 确认清单

- [x] Rancho 客户基本是住宅区，没有酒店客
- [x] Rancho Cucamonga → LAX 实际里程约 55–65 英里
- [ ] （可选）Rancho → LAX 平时 / 早高峰各约多少分钟，提供后再加到页面
- [x] 接 Ontario（ONT）机场，起价 $99
- [x] 包车：10 小时 200 英里，超出 $2/英里、$60/小时，目的地不限，可与接送机合并，中英文司机
- [x] 包车 10 小时从客人上车或预约的上车时间开始计算
- [x] 全站旧行李说法统一为已确认的说明（2026-12-11 已确认，见第 6 节）
- [ ] 把 JasperLAX 的 GA4 资源加给只读账号，便于核对第 1 节事件
