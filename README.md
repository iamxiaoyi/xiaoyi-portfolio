# 小异作品集网站（公开版）

线上地址：https://www.iamxiaoyi.cn

- `site/`：网站本体（公开打码版，由私密完整版里的 `mask.py` 生成后复制过来）。
- `scripts/update_stats.py`：抓取 B站 / YouTube 最新播放量和 B站粉丝数，写回页面。
- `.github/workflows/deploy.yml`：每周二北京时间 04:17 自动跑一次「抓数据 → 部署到 Cloudflare Pages」；每次推送代码也会自动部署。

需要的仓库 Secrets（Settings → Secrets and variables → Actions）：

| 名字 | 用途 |
|---|---|
| `CLOUDFLARE_API_TOKEN` | 部署到 Cloudflare Pages（权限：Account → Cloudflare Pages → Edit） |
| `YOUTUBE_API_KEY` | 读取 YouTube 播放量（YouTube Data API v3） |

抖音没有公开接口，抖音的数字需要手动改。
