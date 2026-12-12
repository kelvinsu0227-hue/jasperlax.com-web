# v3 本地改版记录 — 2026-12-11

状态：本地预览，基于 Web 1.4.40。未发布、未推送，未同步 Sites。

## 已实施

首页突出私人整车、不拼车、每车起价及预订按钮；统一路线页标题/价格/信任信息；精简介绍、增加共享班车对比；五条有文字评价按指定顺序展示并保留原文；预订页把既有入口提前；FAQ、About、等待时间表格、品牌404与五语言文案同步。

保留四按钮底栏及原预订链接和处理流程。取消政策继续为：超过48小时免费，24–48小时（含边界）50%，不足24小时不退款。没有新增 Ventura 路线；19个现有路线详情页、198个公开页面地址保持不变。

## 验证结果

- npm run build：通过，198页面预渲染及SEO/价格/链接检查通过。
- node --test tests/*.test.mjs：35/35通过，含广告同意、点击跟踪、Moovs账号/返回入口、Sites静态路由与404。
- scripts/check-conversion-v3.py：198页面底栏HTML与基线完全一致；原预订目的地址全部保留；五语言取消条款原文一致；sitemap逐字一致。
- 198本地页面HTTP200；不存在地址为品牌404、HTTP404。
- 375×812和1440×900实看首页/路线页/预订页，截图如下。中文手机首页无横向溢出。
- 手机底栏打开原Moovs账号，顶部返回网站正常；桌面/book/嵌入表单正常加载。没有填写订单、提交预订或验证付款。

## 说明

Google评分保留在可见页面，新增LocalBusiness资料但没有aggregateRating：Google不建议把其他网站的评分汇总为本站评分，且商家自身评价不符合自服务评分富媒体规则。参考 https://developers.google.com/search/docs/appearance/structured-data/review-snippet 。

构建仍提示主JS包超过500kB（现约764kB，gzip约254kB）；未进行性能拆包。本次仅本地验证，Vercel/Sites正式环境的404须发布后复核。

## 本地入口

- 中文：http://127.0.0.1:4178/zh/
- 英文：http://127.0.0.1:4178/
- 路线：http://127.0.0.1:4178/routes/los-angeles-lax/
- 预订：http://127.0.0.1:4178/book/

## 待下一步

用户查看本地视觉并提出调整。得到明确发布指令后再发布原JasperLAX.com及同步原Sites；当前保持生产版本不变。

## 预览截图

### 首页手机

![首页手机](/Users/kelvinsu/Documents/ChatGPT/JasperLAX/sites-production-source-2026-12-10/docs/preview-v3/home-mobile.jpg)

### 首页桌面

![首页桌面](/Users/kelvinsu/Documents/ChatGPT/JasperLAX/sites-production-source-2026-12-10/docs/preview-v3/home-desktop.jpg)

### 路线手机

![路线手机](/Users/kelvinsu/Documents/ChatGPT/JasperLAX/sites-production-source-2026-12-10/docs/preview-v3/route-mobile.jpg)

### 路线桌面

![路线桌面](/Users/kelvinsu/Documents/ChatGPT/JasperLAX/sites-production-source-2026-12-10/docs/preview-v3/route-desktop.jpg)

### 预订手机

![预订手机](/Users/kelvinsu/Documents/ChatGPT/JasperLAX/sites-production-source-2026-12-10/docs/preview-v3/book-mobile.jpg)

### 预订桌面

![预订桌面](/Users/kelvinsu/Documents/ChatGPT/JasperLAX/sites-production-source-2026-12-10/docs/preview-v3/book-desktop.jpg)

