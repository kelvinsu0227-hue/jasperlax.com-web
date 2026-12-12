# JasperLAX.com 转化优化改版说明（给 Codex）

> 目标：让从 Google Ads（"Private car from $99, no shared rides"）进来的客人**一眼看懂、相信、立刻下单**。
> 范围：只改文案、按钮、模块顺序和少量 SEO 标签。不改价格、不改 Moovs 预订表单本身、不改现有预订链接的去向、不改现有 URL，**本次不新增页面**（唯一例外：自定义 404 页，它不占用新 URL）。
> **保留已上线的手机底部导航栏（首页 / My Booking / Rewards / Book），不要替换或改动。**
> **v3 修订**：根据 Codex 审查意见，取消 sticky 底栏和"全部改走 /book/"，修正取消政策表述，Ventura 页移出本次范围，未经确认的承诺移到第 12 节。
> 基于 2026-12-11 线上版本 https://jasperlax.com/ 的实际文案整理。

---

## 0. 给 Codex 的总规则（先读）

1. **以下事实已由老板确认，直接使用，不要改动或另行编造：**
   - CPUC 牌照号：**TCP 47731**
   - Google 评分：**5.0★**，评论数：**7**
   - Sienna 行李容量：**2–3 passengers: 6–8 bags · 4–6 passengers: 4–6 bags**
   - 升级车型（Escalade、大团体等）统一链接到 **https://jasperlaxelite.com/**
2. **价格数字不变**：LA $99、OC $119、SB/Riverside $129、Disneyland/Anaheim $119、SNA–Disneyland $99、San Diego $339、Tour charter $480/10h、Meet & Greet $30、儿童座椅 $30、额外等待 $15/15 分钟。
3. **全站 CTA 统一**（见第 1 节）：**只改按钮文字和样式，不改链接去向。** 现在直接打开 Moovs 的按钮继续直接打开 Moovs，现在指向 `/book/` 的继续指向 `/book/`。
6. **第 12 节列出的承诺（保险、24 小时支持、几分钟回复等）在老板确认前一律不要上线。** 正文只用已核实的说法。
4. **多语言**：英文改完后，把相同改动同步到 `/zh/`、`/es/`、`/ja/`、`/ko/` 对应页面（意思一致，按当地语言自然改写，不要逐字硬翻）。本文第 9 节给出中文版关键文案。
5. 保持现有 title / canonical / hreflang / schema 不被破坏；改动后 Lighthouse SEO 分数不得下降。

---

## 1. 全站 CTA 统一（P1）

| 用途 | 统一按钮文字 | 链接 | 样式 |
|---|---|---|---|
| 主要：下单 | **Book Now – From $99** （路线页用该路线价格，如 "Book Now – From $129"） | **保持该按钮现有链接不变**（Moovs 或 `/book/`） | 主色实心按钮 |
| 次要：咨询 | **Get a Quote on WhatsApp** | 现有 wa.me 预填链接（保留现在的预填内容） | 描边按钮 |
| 第三：电话/短信 | **Call or Text (626) 704-2786** | `tel:` / `sms:` | 文字链接 |

**替换清单（全站搜索替换）：**
- "Book your ride" / "Book Your Ride" / "Book" / "Open booking form" → **Book Now – From $XX**（XX 按当前页价格；无价格页面用 $99）
- "Get a Quote ↗"、"Ask about your trip ↗"、"Ask about this route ↗"、"Discuss your itinerary ↗"、"Ask About My Transfer ↗" → **Get a Quote on WhatsApp**
- 首页首屏：**主按钮放左/上（Book Now），WhatsApp 放右/下**。目前顺序是反的。

**移动端**：**保留现有底部导航栏（首页 / My Booking / Rewards / Book）原样不动**，不新增 sticky 栏，不移除 "Chat with us" 浮窗。底部导航栏里的 "Book" 文字保持不变（空间有限）。

验收：
- [ ] 全站不再出现 "Book your ride" / "Open booking form" 等旧写法
- [ ] 每个按钮改名前后的 href 完全一致（diff 中不出现 href 变化）
- [ ] 手机底部导航栏（首页 / My Booking / Rewards / Book）与改动前一致

---

## 2. 首页 `/`（P1，最重要，广告落地页）

### 2.1 首屏 Hero

| 位置 | 现文案 | 新文案 |
|---|---|---|
| 大标题上方小字 | LAX, without the fuss. | （保留，或改为）**LAX, without the fuss.** |
| H1 | Private Toyota Sienna transfers to & from LAX. | **Private LAX Car Service — Your Own Sienna, No Shared Rides** |
| 副标题（新增，紧接 H1） | — | **Door-to-terminal for up to 6 passengers. No strangers, no extra stops.** |
| 价格 | From $99 per vehicle, one way | **From $99 per vehicle, one way — not per person** |
| 价格说明 | Your fare depends on your route. Parking and tolls are included. Gratuity is extra. | **Parking & tolls included. Flight tracking included. Gratuity optional.** |
| 按钮 | Get a Quote ↗ / Book Your Ride | **[Book Now – From $99]** **[Get a Quote on WhatsApp]** |
| 按钮下小字 | Not ready to book? Send us your route, travel date and passenger count to ask about pricing. | **Not sure about bags or price? Text us your route and we'll help you plan.** |
| 联系方式 | Text us · Call us +1 (626) 704-2786 | **Call or Text (626) 704-2786** |
| 服务区域 | Los Angeles · Orange County San Bernardino · Riverside · Ventura | （保留） |

### 2.2 新增：信任条（Hero 正下方，一行 4 个图标）

```
✓ Licensed · CPUC TCP 47731    ✓ Real-time flight tracking
✓ Free waiting: 30 min domestic / 60 min international    ✓ Text, WhatsApp or LINE support
```


### 2.3 新增："Why private?" 对比模块（信任条下方）

标题：**Private ride vs. shared shuttle**

| | JasperLAX Private Sienna | Shared shuttle / ride-share |
|---|---|---|
| Who rides with you | Only your group | Other passengers |
| Stops | Straight to your door | Multiple drop-offs |
| Price | Per vehicle — split it up to 6 ways | Usually priced per seat |
| Flight delays | We track your flight and wait | You may need to rebook |
| Bags & kids | Room for your group's bags, child seats on request ($30) | Limited space |

下面一行小字：**For a family of 4, that's from about $25 per person to LAX.**（$99 ÷ 4，仅 LA 区）

### 2.4 "Private LAX airport transfers, at a glance" 模块

把 4 张卡片文案缩短为结果导向（细节已在 Policies 页）：

| 卡片 | 现文案（摘要） | 新文案 |
|---|---|---|
| Vehicle & passengers | Toyota Sienna · up to 6 passengers. Confirm space for your group, suitcase sizes, stroller and child seats before booking. | **Toyota Sienna · up to 6 passengers.** Luggage: 2–3 passengers fit 6–8 bags; 4–6 passengers fit 4–6 bags. Traveling heavy? Text us a photo of your bags. |
| Service areas | …Send your exact address to confirm availability and your quote. | **Los Angeles, Orange County, Inland Empire (San Bernardino & Riverside) and Ventura.** San Diego on request. |
| Airport pickup | Curbside Pickup or Meet & Greet, arranged before travel. Your chauffeur monitors your flight and coordinates the meeting point. | **Curbside pickup included, or Meet & Greet with a name sign (+$30).** We track your flight, so delays are no problem. |
| Your quote | Starting rates are per vehicle. … Confirm child-seat availability and suitability before booking. | **One price per vehicle. Parking & tolls included.** Add-ons: Meet & Greet $30 · Child seat $30. Gratuity optional. |

### 2.5 "Find your route." 模块
- 副标题 "Starting rates. Final quote depends on your trip." → **"One price per vehicle, parking & tolls included. Exact price shown before you pay."**
- （不给每张卡片加新按钮；卡片本身仍链到各自路线页。）
- 第二排没有价格的城市链接（Irvine、Pasadena、Downtown LA、Hollywood、Santa Monica、Long Beach、Beverly Hills）在名称后显示 "From $99" 或 "From $119"（Irvine 属 OC → $119；其余属 LA → $99）。
- Ventura 卡片 "Request a quote" → **"Ventura County ↔ LAX · Get a quote"**（保持 WhatsApp 链接）。

### 2.6 "Meet your Sienna." 模块
- "The Sienna accommodates up to 6 passengers and at least 4 pieces of luggage. Its spacious, flexible interior suits most travel needs." → **"Up to 6 passengers. Luggage: 2–3 passengers fit 6–8 bags; 4–6 passengers fit 4–6 bags. Your own vehicle with a professional chauffeur."**
- "Will my group and luggage fit? Share the number and dimensions of suitcases and carry-ons… ask us to confirm the fit before booking." → **"Not sure everything fits? Send us your passenger count and a photo of your bags on WhatsApp and we'll confirm the fit."**
- 图片说明 "Illustrative and Toyota reference images. Vehicle year, color and trim may vary." → 改小字号放到图片下方角落即可（保留，合规需要）。

### 2.7 评论模块（P2）
- 标题 "Reviews of Jasper Limousine Service" → **"5.0★ on Google · What travelers say"**
- 删除说明段落："All 7 public Google reviews checked on November 23, 2026. … Some describe SUV and Sprinter trips, rather than JasperLAX's Toyota Sienna transfers."
  → 替换为一行小字：**"Reviews from Google for Jasper Limousine Service, our parent company."**
- **不展示**没有文字的评论（Lu Sun、Xianling Chen 两条 "No written review."）。
- 排序：Kelvin Shi（准时+帮拿行李）→ Jaclyn Brown（价格+沟通）→ Stephanie Gutierrez → Hina zo（日文，保留原文，下方加英文小字摘要 "Fast replies, smooth payment, a polite and discreet driver."）→ Alicia Grissom。
- "View on Google Maps" 链接保留。

### 2.8 "Before you book" 模块
- 把 "Booking a single airport transfer? For airport transfers, select One Way and Airport Pick Up or Airport Drop Off. … If Hourly is selected, switch to One Way." 改成 3 步图示：
  **How booking works — 3 steps**
  1. **Choose One Way** → Airport Pick Up or Drop Off
  2. **Enter your flight & address** — we track your flight
  3. **Review your price & confirm** — then check your booking confirmation
  下方放 **[Book Now – From $99]**。

### 2.9 结尾模块
- "Need more than a Sienna?" 模块：确认升级去向。**目前首页链到 JasperLAXelite.com，但 About 页和路线页写的是 Jasperlimo.com。** 全站统一为 **JasperLAXelite.com**（老板已确认）。
- "Your airport ride starts here."（页底大标题）下加按钮 **[Book Now – From $99]** **[Get a Quote on WhatsApp]**。

验收（首页）：
- [ ] 首屏（1440×900 桌面、375×812 手机）不滚动即可看到：H1、"No Shared Rides"、"$99"、"not per person"、Book Now 按钮
- [ ] 页面中 "confirm … before booking" 类句子 ≤ 1 处
- [ ] 没有 "No written review." 字样
- [ ] 首页中所有升级车型链接指向同一域名

---

## 3. 路线页 `/routes/*/`（P1，共 20 个，模板统一改）

### 3.1 模板顶部
| 位置 | 现文案（以 Los Angeles 为例） | 新文案 |
|---|---|---|
| 小标题 | PRIVATE TOYOTA SIENNA TRANSFERS | **PRIVATE CAR SERVICE · NO SHARED RIDES** |
| H1 | Los Angeles ↔ LAX | **Los Angeles to LAX Private Car Service** （见 3.3 统一格式） |
| 描述 | Private Toyota Sienna airport transfers between Los Angeles and LAX, in either direction. | **Your own Sienna between {{City}} and LAX, both directions. Up to 6 passengers, parking & tolls included.** |
| 价格 | From $99 · Final quote confirmed before booking. | **From $99 per vehicle · Exact price shown before you pay** |
| 按钮 | Book your ride | **[Book Now – From $99] [Get a Quote on WhatsApp]** |

### 3.2 模板中段
- "Clear pricing before you book" 段落同首页 2.4 "Your quote" 卡片的新文案。
- 在价格段下方插入首页 2.2 的**信任条**（同一组件复用）。
- "Your chauffeur will arrive at your specified pickup location 15 minutes before your scheduled reservation time and remain on standby." → **"Your chauffeur arrives 15 minutes early and waits for you."**
- 等待时间长段落 → **"We track your flight. Free waiting: 30 min (domestic) / 60 min (international) after landing. Extra waiting $15 per 15 min."** 详细的 buffer time 解释移到 `/policies/`，这里放链接 "How waiting time works →"。
- "For a larger group or a different vehicle, explore Jasperlimo.com." → 统一为 JasperLAXelite.com（同 2.9）。
- 页面底部加复用的评论模块（3 条精选评论 + 星级）。

### 3.3 H1 / Title 统一格式（SEO）
格式：H1 = **"{{City}} to LAX Private Car Service"**；`<title>` = **"{{City}} to LAX Private Car Service from ${{price}} | JasperLAX"**（≤ 60 字符，超出则去掉 " | JasperLAX"）。

| 路线 | 现 H1 | 新 H1 |
|---|---|---|
| los-angeles-lax | Los Angeles ↔ LAX | Los Angeles to LAX Private Car Service |
| orange-county-lax | Orange County ↔ LAX | Orange County to LAX Private Car Service |
| san-bernardino-lax | San Bernardino ↔ LAX | San Bernardino to LAX Private Car Service |
| riverside-lax | Riverside to LAX Private Transfers | Riverside to LAX Private Car Service |
| anaheim-lax | Private LAX Transfers to and from Disneyland | LAX to Disneyland Private Car Service |
| sna-disneyland | John Wayne Airport (SNA) to Disneyland Transfers | John Wayne Airport (SNA) to Disneyland Private Car |
| san-diego-lax | LAX to Downtown San Diego Private Transfers | LAX to Downtown San Diego Private Car Service |
| irvine / pasadena / downtown-la / hollywood / santa-monica / long-beach / beverly-hills / rancho-cucamonga / ontario / chino / upland / chino-hills | 各不相同 | {{City}} to LAX Private Car Service |

### 3.4 Meta description 补价格
目前 **los-angeles-lax** 和 **san-bernardino-lax**（以及 irvine-lax）的 meta description 没有价格。统一格式：
> **"Private {{City}} to LAX car service from ${{price}} per vehicle. Your own Toyota Sienna for up to 6 — no shared rides. Parking & tolls included. Book online."**（≤ 160 字符）

验收（路线页）：
- [ ] 20 个路线页 H1 都符合 "{{City}} to LAX Private Car Service" 格式（SNA 例外）
- [ ] 所有路线页 meta description 都包含价格和 "no shared rides"
- [ ] 每个路线页首屏都有 Book Now（带该路线价格）

---

## 4. 预订页 `/book/`（P1）

| 现文案 | 新文案 |
|---|---|
| H1: Book your ride | **Book your private LAX ride** |
| Need a quote before booking? Send us your route, travel date, passenger count and luggage details to confirm pricing and availability. | 移到表单**下方**，改为：**"Questions first? Text or WhatsApp (626) 704-2786."** |
| Booking a single airport transfer? … | 用首页 2.8 的 3 步图示替代 |
| Clear pricing before you book … | **"From $99 per vehicle. Parking & tolls included. Meet & Greet $30 · Child seat $30. Free cancellation more than 48 hours before pickup."** |

- **表单（或"打开预订表单"按钮）必须在首屏可见**，说明文字放表单下方。
- 加一行取消政策的安心文案：**"Free cancellation more than 48 hours before pickup."**（与 /policies/ 一致：超过 48 小时全额退款；48 到 24 小时之间（含正好 48 小时）收 50%；不足 24 小时不退。不要写成 "up to 48 hours" 或 "48+ hours"。）

验收：
- [ ] 375px 手机上进入 /book/ 不滚动即可看到表单入口
- [ ] 页面出现 "Free cancellation more than 48 hours before pickup"，且与 /policies/ 条款一致

---

## 5. FAQ `/faq/`（P2）

- "How much does a ride cost?" 答案补全：
  > **"Prices are per vehicle, one way, parking & tolls included: Los Angeles from $99 · Orange County from $119 · Disneyland/Anaheim from $119 · San Bernardino & Riverside from $129 · John Wayne (SNA) to Disneyland from $99 · Downtown San Diego from $339. Your exact price is shown before you pay."**
- 新增 Q&A（放在最前）：
  - **"Is this a shared shuttle?"** → **"No. You get the whole vehicle — only your group rides, with no extra stops."**
  - **"Is the price per person?"** → **"No, it's per vehicle. Up to 6 passengers pay the same price."**
  - **"Are you licensed?"** → **"Yes. Jasper Limousine Service holds CPUC permit TCP 47731."**（"insured" 部分见第 12 节，确认后再加）
- 给 FAQ 页加 `FAQPage` schema（JSON-LD），至少包含以上 3 条 + 价格问题。

---

## 6. About `/about/`（P2）

- 开头 "JasperLAX.com is a booking website focused on private Toyota Sienna airport transfers…" → **"JasperLAX is the airport-transfer service of Jasper Limousine Service, a licensed Los Angeles chauffeur company based in San Marino, CA. We do one thing well: private Toyota Sienna rides to and from LAX."**
- 删除："The Google reviews shown here are attributed to Jasper Limousine Service; some describe SUV and Sprinter trips rather than this Sienna service."
- "For sedan, Cadillac Escalade or larger-group options, visit Jasperlimo.com." → 统一为 JasperLAXelite.com（同 2.9）。

---

## 7. Policies `/policies/`（P3）
- 保留所有现有条款（这里是放细节的地方）。
- 把 buffer time 两段合并为一个例子表格：

| 航班类型 | 落地后免费等待 | 选 30 分钟 buffer 时 |
|---|---|---|
| 国内 | 30 分钟 | 司机落地后 30 分钟到达，再免费等 30 分钟 |
| 国际 | 60 分钟 | 司机落地后 30 分钟到达，再免费等 60 分钟 |

---

## 8. 技术/错误修复（P2）

1. **自定义 404 页**：现在不存在的 URL 只显示 Vercel 默认的 "The page could not be found / NOT_FOUND"。新建品牌 404 页：
   - H1: **"This page took a wrong turn."**
   - 文案: **"Your ride to LAX is still one click away."**
   - 按钮: **[Book Now – From $99] [See all routes] [WhatsApp us]**（Book Now 用首页同款链接）
   - 返回真正的 HTTP 404 状态码（不要 200）。
2. （Ventura 路线页已移出本次范围，见第 13 节。）
3. **Schema**：在现有 Organization 基础上新增 `LocalBusiness`（类型可用 `TaxiService` 或 `LocalBusiness`），包含 telephone、address、areaServed（5 个县）、priceRange "$99–$339"、`aggregateRating`（ratingValue 5.0，reviewCount 7）。
4. 所有 Book Now 按钮加 `data-cta="book"`，WhatsApp 加 `data-cta="whatsapp"`，电话加 `data-cta="call"`，方便 GA4/Google Ads 做点击转化。

---

## 9. 中文版 `/zh/` 关键文案（其他语言照此意思改写）

| 位置 | 新中文文案 |
|---|---|
| H1 | **LAX 私人专车接送 — 整车独享，不拼车** |
| 副标题 | **最多 6 人，门到航站楼。不拼陌生人、不绕路。** |
| 价格 | **每车 $99 起（单程，不按人头）** |
| 价格说明 | **含停车费、过路费、航班追踪。小费随意。** |
| 主按钮 | **立即预订 – $99 起** |
| 次按钮 | **WhatsApp 询价** |
| 按钮下 | **不确定行李放不放得下？把行程发给我们，帮你安排。** |
| 行李说明 | **行李：2–3 人可放 6–8 件，4–6 人可放 4–6 件。行李特别多？拍照发给我们确认。** |
| 信任条 | **持牌合规 CPUC TCP 47731 ｜ 实时航班追踪 ｜ 免费等待：国内 30 分钟 / 国际 60 分钟 ｜ 短信、WhatsApp、LINE 均可联系** |

---

## 10. 执行顺序

1. 第 1 节 CTA 文字统一（链接不变，底部导航栏不动）
2. 第 2 节首页（2.1–2.3 优先）
3. 第 3 节路线页模板
4. 第 4 节 /book/
5. 第 5、6 节 FAQ / About，第 8 节 404 + schema + 追踪属性
6. 第 9 节同步 4 个语言版本
7. 第 7 节 Policies

## 11. 总体验收

- [ ] 全站文本搜索：不出现 "No written review"、"Some describe SUV and Sprinter"、"Open booking form"、"Book your ride"（旧 CTA）
- [ ] 全站文本搜索：不出现 "$59"、"shared seat"（确认没有与 "no shared rides" 冲突的内容；首页对比表里描述班车的 "per seat" 除外）
- [ ] 全站文本搜索：不出现 "insured"、"24/7"、"24 小时"、"within minutes"、"几分钟"、"surge"、"不加价"（除非老板已在第 12 节确认）
- [ ] 手机底部导航栏、所有预订链接去向与改动前一致；sitemap 中没有新增 URL
- [ ] 全站 "Jasperlimo.com" 升级链接与首页一致（统一为 JasperLAXelite.com，品牌页脚的 Jasperlimo.com 链接可保留）
- [ ] TCP 47731、5.0★ / 7 条评论、行李容量文案与第 0 节一致
- [ ] sitemap 内所有 URL 返回 200；不存在的 URL 返回品牌 404 页 + 404 状态码
- [ ] 手机 375px 和桌面 1440px 截图各一张（首页、一个路线页、/book/）供老板确认

---

## 12. 需要老板确认后才能加入的承诺（未确认前不要上线）

下列说法能提高转化，但网站现有内容和老板目前提供的信息都无法证实。老板确认哪条，就把那条加到对应位置；没确认的一律不加。

| # | 承诺 | 加在哪里 | 确认后的英文 / 中文 |
|---|---|---|---|
| A | 全额保险 | 信任条第 1 项、FAQ "Are you licensed?" | "Licensed & fully insured · CPUC TCP 47731" / "持牌合规·全额保险" |
| B | 24 小时客服 | 信任条第 4 项 | "24/7 text & WhatsApp support" / "24 小时短信/WhatsApp 支持" |
| C | 几分钟内回复 | 首屏按钮下小字、2.6 行李问题 | "we usually reply within minutes" / "通常几分钟内回复" |
| D | 不涨价（高峰期价格不变） | 首屏副标题、对比表 | "no surge pricing" / "不加价" |
| E | 司机帮忙搬行李 | 2.6 Sienna 介绍 | "a professional chauffeur who helps with your bags" / "司机帮忙搬行李" |
| F | 预订确认通过邮件发送 | 2.8 第 3 步 | "you get a booking confirmation by email" / "邮件发送预订确认" |

## 13. 不在本次范围（另行决定）

- **Ventura County 路线页 `/routes/ventura-lax/`**：会新增 URL，不在本次范围。首页 Ventura 卡片维持现状（WhatsApp 询价）。老板决定要做时，再单独开任务（含 sitemap 和 4 个语言版本）。
