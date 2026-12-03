#!/usr/bin/env python3
"""每日更新作品集里的播放量 / 粉丝数。

由 GitHub Actions 在每次部署前运行（每天定时一次 + 每次推送代码时一次）。
- B站：公开接口，不需要密钥
- YouTube：YouTube Data API v3，需要仓库 Secret `YOUTUBE_API_KEY`
- 抖音：没有公开接口，不处理（保持页面上的手写数字）
任何一个数字抓取失败，都保留页面上原来的数字，不会让部署失败。

用法：python3 scripts/update_stats.py site
"""
import json, os, re, sys, time, urllib.request, urllib.parse
from datetime import datetime, timedelta, timezone

SITE = sys.argv[1] if len(sys.argv) > 1 else 'site'
YT_KEY = os.environ.get('YOUTUBE_API_KEY', '').strip()
MOCK = os.environ.get('STATS_MOCK')  # 本地测试用：指向一个 json 文件
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
BJ = timezone(timedelta(hours=8))


def rd(n): return open(os.path.join(SITE, n), encoding='utf-8').read()
def wr(n, s): open(os.path.join(SITE, n), 'w', encoding='utf-8').write(s)


def get_json(url, headers=None):
    req = urllib.request.Request(url, headers={'User-Agent': UA, **(headers or {})})
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode('utf-8'))


def fmt(n):
    """924321 -> 92.4万；7520 -> 7520"""
    if n >= 10000:
        s = f'{n / 10000:.1f}'.rstrip('0').rstrip('.')
        return s + '万'
    return str(n)


# ---------- collect ids from the videos page ----------
videos = rd('videos.html')
BV = sorted(set(re.findall(r'bilibili\.com/video/(BV[0-9A-Za-z]+)', videos)))
YT = sorted(set(re.findall(r'youtube\.com/watch\?v=([\w-]{11})', videos)))

bili, yt, fans = {}, {}, None

if MOCK:
    m = json.load(open(MOCK, encoding='utf-8'))
    bili, yt, fans = m.get('bili', {}), m.get('yt', {}), m.get('fans')
else:
    mid = None
    cookie = ''
    try:
        j = get_json('https://api.bilibili.com/x/frontend/finger/spi')
        cookie = f"buvid3={j['data']['b_3']}; buvid4={j['data']['b_4']}"
    except Exception as e:
        print('bili buvid error', e)
    H = {'Cookie': cookie, 'Origin': 'https://www.bilibili.com'}
    def bili_view(bv):
        for url in ('https://api.bilibili.com/x/web-interface/view?bvid=' + bv,
                    'https://api.bilibili.com/x/web-interface/archive/stat?bvid=' + bv):
            for attempt in range(2):
                try:
                    j = get_json(url, {**H, 'Referer': 'https://www.bilibili.com/video/' + bv})
                    if j.get('code') == 0:
                        d = j['data']
                        st = d.get('stat', d)
                        return int(st['view']), (d.get('owner') or {}).get('mid')
                    print('bili', bv, 'code', j.get('code'), j.get('message'))
                except Exception as e:
                    print('bili', bv, url.split('/')[-1].split('?')[0], 'error', e)
                time.sleep(8)
        return None, None
    for bv in BV:
        v, m_ = bili_view(bv)
        if v is not None:
            bili[bv] = v
            mid = mid or m_
        time.sleep(3)
    if mid:
        try:
            j = get_json(f'https://api.bilibili.com/x/relation/stat?vmid={mid}', {**H, 'Referer': 'https://space.bilibili.com/'})
            if j.get('code') == 0:
                fans = int(j['data']['follower'])
        except Exception as e:
            print('bili fans error', e)
    if YT_KEY and YT:
        try:
            q = urllib.parse.urlencode({'part': 'statistics', 'id': ','.join(YT), 'key': YT_KEY})
            j = get_json('https://www.googleapis.com/youtube/v3/videos?' + q)
            for it in j.get('items', []):
                yt[it['id']] = int(it['statistics'].get('viewCount', 0))
        except Exception as e:
            print('youtube error', e)
    elif not YT_KEY:
        print('YOUTUBE_API_KEY 未设置，跳过 YouTube')

print(f'B站 {len(bili)}/{len(BV)}  YouTube {len(yt)}/{len(YT)}  粉丝 {fans}')
if not bili and not yt and fans is None:
    print('没有拿到任何新数据，页面保持不变')
    sys.exit(0)

today = datetime.now(BJ)
date_cn = f'{today.year} 年 {today.month} 月 {today.day} 日'

# ---------- videos.html: per-card play counts ----------
def card_sub(m):
    card = m.group(0)
    href = m.group(1)
    v = None
    b = re.search(r'(BV[0-9A-Za-z]+)', href)
    y = re.search(r'v=([\w-]{11})', href)
    if b and b.group(1) in bili:
        v = bili[b.group(1)]
    elif y and y.group(1) in yt:
        v = yt[y.group(1)]
    if v is None:
        return card
    return re.sub(r'播放 [\d.]+万?', '播放 ' + fmt(v), card, count=1)

videos = re.sub(r'<a href="([^"]+)"[^>]*class="aq-card[^"]*"[^>]*>.*?</a>', card_sub, videos, flags=re.S)
videos = re.sub(r'数据截至 \d{4} 年 \d{1,2} 月 \d{1,2} 日', '数据截至 ' + date_cn, videos)
wr('videos.html', videos)

# ---------- scripts.html: play line of each published script ----------
s = rd('scripts.html')
m = re.search(r'var SCRIPTS=(\[.*?\]);\n', s, re.S)
if m:
    data = json.loads(m.group(1))
    for x in data:
        if x.get('locked') or not x.get('play'):
            continue
        b = re.search(r'(BV[0-9A-Za-z]+)', (x.get('link') or ''))
        y = re.search(r'v=([\w-]{11})', (x.get('yt') or '') + ' ' + (x.get('link') or ''))
        bv = bili.get(b.group(1)) if b else None
        yv = yt.get(y.group(1)) if y else None
        old = x['play']
        new = old
        if bv is not None:
            new = re.sub(r'B站 播放 [\d.]+万?', 'B站 播放 ' + fmt(bv), new)
        if yv is not None:
            new = re.sub(r'YouTube( 播放)? [\d.]+万?', lambda mm: 'YouTube' + (mm.group(1) or '') + ' ' + fmt(yv), new)
        x['play'] = new
    s = s[:m.start(1)] + json.dumps(data, ensure_ascii=False) + s[m.end(1):]
    wr('scripts.html', s)

# ---------- totals: fans + cumulative views ----------
def total_views():
    """B站 + YouTube 全部视频播放量之和；没抓到的视频用页面上原来的数字。"""
    tot = 0.0
    for mm in re.finditer(r'<a href="([^"]+)"[^>]*class="aq-card[^"]*"[^>]*>.*?播放 ([\d.]+)(万?)', videos, re.S):
        href = mm.group(1)
        if 'douyin' in href:
            continue
        tot += float(mm.group(2)) * (10000 if mm.group(3) else 1)
    return tot

tot = total_views()
tot_txt = f'{int(tot // 10000)}万+' if tot else None
fans_txt = (f'{fans / 10000:.0f}万' if fans and fans >= 10000 else None)

for name in ['finance.html', 'assets/js/listmode.js', 'index.html']:
    p = os.path.join(SITE, name)
    if not os.path.exists(p):
        continue
    t = rd(name)
    if fans_txt:
        t = re.sub(r"(>)\d+万(</div><div[^>]*>B站粉丝)", r'\g<1>' + fans_txt + r'\2', t)
        t = re.sub(r"\['\d+万', 'B站粉丝'\]", f"['{fans_txt}', 'B站粉丝']", t)
    if tot_txt:
        t = re.sub(r'(>)\d+万\+(</div><div[^>]*>累计播放)', r'\g<1>' + tot_txt + r'\2', t)
    wr(name, t)

json.dump({'updated': today.isoformat(timespec='minutes'), 'bili': bili, 'yt': yt, 'fans': fans,
           'total': tot_txt}, open(os.path.join(SITE, 'stats.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('done', date_cn, 'total', tot_txt, 'fans', fans_txt)
