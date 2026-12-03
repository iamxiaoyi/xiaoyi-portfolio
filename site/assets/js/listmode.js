/* 列表模式：全站目录（所有页面共用）
   改作品时记得同步这里的 DATA。 */
(function () {
  var DATA = [
    { n: '01', icon: 'assets/figure-sit.webp', facts: [], name: '关于我', href: 'about.html', desc: '简历 · 经历 · 联系方式',
      cols: [
        { h: null, items: [
          { t: '简历与经历', href: 'about.html' },
          { t: '联系我', href: 'about.html#contact' }
        ] }
      ] },
    { n: '02', icon: 'assets/tile-finance.png', facts: [['163万', 'B站粉丝'], ['18 期', '已上线']], name: '财经商业内容', href: 'finance.html', desc: '冲浪普拉斯 · 选题、文稿与视频',
      cols: [
        { h: '文稿集 · 12 篇', href: 'scripts.html', items: [
          { t: '新零售折腾十年，到头来才发现：消费者根本不要新零售，只要便宜', href: 'scripts.html#s1' },
          { t: '留学神话破灭？雅思背后的百亿巨头暴跌95%，黑石为何趁火打劫？', href: 'scripts.html#s2' },
          { t: '五次发布撞车，死磕两年，DeepSeek 与 Kimi，谁才是中国 AI 最后的赢家？', href: 'scripts.html#s3' },
          { t: '三星掌门人入狱，韩国总统却亲自赦免，一个国家为何沦为财阀的人质？', href: 'scripts.html#s4' },
          { t: '巨头扎堆、一年40款，AI眼镜到底是真需求还是智商税？', href: 'scripts.html#s5' },
          { t: '一天赚出一个巴菲特：马斯克的1.3万亿，是人类的财富奇迹，还是史上最大泡沫？', href: 'scripts.html#s6' },
          { t: '一只铁盒子干翻半个世界：港口易主、百万人失业，全球化怎么被“装”出来的？', href: 'scripts.html#s7' },
          { t: '假酒、陪侍、停业整顿，深扒商务KTV：这门生意是怎么塌的？', href: 'scripts.html#s8' },
          { t: '你剪掉的头发去哪了？揭秘许昌百亿“黑金”江湖', href: 'scripts.html#s9' },
          { t: '美国是如何把全民养老变成一门金融生意的？401(k)背后的利益博弈', href: 'scripts.html#s10' },
          { t: '另有 2 篇待上线，标题可在文稿集查看', muted: true, href: 'scripts.html#s11' }
        ] },
        { h: '视频 · 18 期', href: 'videos.html', items: [
          { t: 'B站', note: '8 期', href: 'videos.html#bili' },
          { t: 'YouTube', note: '12 期', href: 'videos.html#yt' },
          { t: '抖音', note: '9 期', href: 'videos.html#dy' }
        ] }
      ] },
    { n: '03', icon: 'assets/tile-star.png', facts: [['3 部', '短剧'], ['2 款', '游戏']], name: '影游项目', href: 'drama-game.html', desc: '影视文学策划/责编 · 独立游戏',
      cols: [
        { h: '短剧', href: 'drama-game.html', items: [
          { t: '武则天传奇', note: '全流程', href: 'https://e.tb.cn/h.jkH1n6r?tk=ykE36W8disw', ext: true },
          { t: '锦绣安然', note: '责编', href: 'https://novelquickapp.com/s/d5WhHb7wokk/', ext: true },
          { t: '我在妖怪山当大王', note: '策划', href: 'https://novelquickapp.com/s/XQvF5rE4l20/', ext: true }
        ] },
        { h: '游戏', href: 'drama-game.html#game', items: [
          { t: 'Where Rain Begins', note: '个人独立开发', href: 'game.html' },
          { t: '再见玉子', note: '开发中', soon: true }
        ] }
      ] },
    { n: '04', icon: 'assets/tile-blank.png', facts: [], name: '其他', soon: true, desc: '其余作品整理中', cols: [] }
  ];

  var CSS = '' +
'.lm{position:fixed;inset:0;z-index:200;background:rgba(251,250,247,.97);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);overflow-y:auto;overscroll-behavior:contain;opacity:0;visibility:hidden;transition:opacity .35s ease,visibility 0s linear .35s;font-family:"Jost","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",sans-serif;color:#111;-webkit-font-smoothing:antialiased}' +
'.lm.open{opacity:1;visibility:visible;transition:opacity .35s ease}' +
'.lm a{color:#111;text-decoration:none}' +
'.lm-in{max-width:1200px;margin:0 auto;padding:30px 48px 64px;box-sizing:border-box}' +
'.lm-top{display:flex;justify-content:space-between;align-items:center;gap:16px;font-size:13px}' +
'.lm-logo{display:flex;align-items:baseline;gap:10px}.lm-logo b{font-weight:500;font-size:22px;letter-spacing:1.5px}.lm-logo span{font-size:13px;letter-spacing:4px;font-weight:500}' +
'.lm-x{font:inherit;font-size:13px;background:none;border:1px solid #111;border-radius:999px;padding:7px 16px;cursor:pointer;color:#111;display:flex;align-items:center;gap:8px}.lm-x:hover{background:#111;color:#fff}' +
'.lm-head{margin:44px 0 18px;display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap}' +
'.lm-head small{display:block;font-size:12px;letter-spacing:3px;color:#999}' +
'.lm-head h2{margin:12px 0 0;font-weight:300;font-size:44px;letter-spacing:2px;font-family:"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",sans-serif}' +
'.lm-head p{margin:0;font-size:13px;color:#888}' +
'.lm-row{display:grid;grid-template-columns:72px minmax(0,300px) minmax(0,1fr);gap:28px;padding:30px 0;border-top:1px solid #111;opacity:0;transform:translateY(14px);transition:opacity .5s ease,transform .5s cubic-bezier(.2,.8,.2,1)}' +
'.lm.open .lm-row{opacity:1;transform:none}' +
'.lm-row:last-child{border-bottom:1px solid #e6e4de}' +
'.lm-n{font-family:"Jost",sans-serif;font-weight:300;font-size:40px;line-height:1;color:#cfe3f4}' +
'.lm-name{display:inline-flex;align-items:center;gap:10px;font-size:24px;letter-spacing:1px;line-height:1.3}' +
'a.lm-name:hover{color:#3f8fd3}' +
'.lm-name .ar{font-size:16px;color:#bbb;transition:transform .25s,color .25s}a.lm-name:hover .ar{transform:translateX(4px);color:#3f8fd3}' +
'.lm-desc{margin:10px 0 0;font-size:13px;line-height:1.7;color:#888}' +
'.lm-cur{display:inline-block;margin-top:12px;font-size:11px;letter-spacing:1px;color:#3f8fd3;background:#eaf3fb;border-radius:999px;padding:3px 10px}' +
'.lm-soon{font-style:normal;font-size:11px;letter-spacing:1px;color:#6d8faa;background:rgba(18,58,92,.07);border-radius:999px;padding:2px 8px;white-space:nowrap}' +
'.lm-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px 40px}' +
'.lm-cols>div{min-width:0}' +
'.lm-ch{display:block;font-size:12px;letter-spacing:2px;color:#999;padding-bottom:10px;margin-bottom:4px;border-bottom:1px solid #ecebe6}' +
'a.lm-ch:hover{color:#111}' +
'.lm-it{display:flex;align-items:baseline;gap:10px;padding:9px 0;font-size:14px;line-height:1.5;color:#333}' +
'.lm-it .t{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
'.lm-it .nt{flex:none;font-size:12px;color:#aaa}' +
'a.lm-it:hover .t{color:#3f8fd3}' +
'.lm-it.muted .t{color:#aaa;font-size:13px}' +
'.lm-it.soon{color:#aaa;cursor:default}' +
'.lm-foot{margin-top:30px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;font-size:13px;color:#999}' +
'.lm-foot a{color:#111}.lm-foot a:hover{color:#3f8fd3}' +
'html.lm-lock,html.lm-lock body{overflow:hidden}' +
'.lm-hd,.lm-panel{display:contents}.lm-chev,.lm-go{display:none}' +
'.lm-vis,.lm-facts,.lm-more{display:none}' +
'@media (max-width:760px){' +
'.lm-in{padding:0 16px 48px}' +
'.lm-top{position:sticky;top:0;z-index:2;height:50px;margin:0 -16px;padding:0 14px;background:rgba(251,250,247,.94);border-bottom:1px solid #ebe9e3}' +
'.lm-logo b{font-size:17px;letter-spacing:1.2px}.lm-logo span{display:none}' +
'.lm-x{border:0;padding:8px 0}' +
'.lm-head{margin:24px 0 10px}.lm-head h2{font-size:32px}' +
'.lm-head{margin:22px 0 14px}.lm-head h2{font-size:28px}' +
'.lm-row{display:block;padding:0;border-top:0;border-bottom:1px solid #e9e7e1}' +
'.lm-head + .lm-row{border-top:1px solid #111}' +
'.lm-row:last-child{border-bottom:1px solid #e9e7e1}' +
'.lm-hd{display:flex;align-items:center;gap:14px;padding:18px 0;-webkit-tap-highlight-color:transparent}' +
'.lm-row.has .lm-hd{cursor:pointer}' +
'.lm-n{font-size:22px;width:30px;flex:none}' +
'.lm-info{flex:1;min-width:0}' +
'.lm-name{font-size:18px}.lm-hd .lm-name .ar{display:none}' +
'.lm-desc{margin:4px 0 0;font-size:12px}' +
'.lm-cur{margin-top:8px}' +
'.lm-chev{display:flex;flex:none;width:30px;height:30px;border-radius:50%;border:1px solid #e3e1db;align-items:center;justify-content:center;color:#888;transition:transform .3s ease,color .3s,border-color .3s}' +
'.lm-row.open .lm-chev{transform:rotate(180deg);color:#3f8fd3;border-color:#cfe3f4}' +
'.lm-panel{display:block;overflow:hidden;max-height:0;transition:max-height .35s ease;padding-left:44px}' +
'.lm-row.open .lm-panel{max-height:1400px}' +
'.lm-go{display:flex;justify-content:space-between;align-items:center;background:#111;color:#fff!important;border-radius:999px;padding:11px 18px;font-size:14px;margin:0 0 14px}' +
'.lm-cols{grid-template-columns:1fr;gap:14px;margin:0;padding-bottom:18px}' +
'.lm-ch{font-size:11px;padding-bottom:6px}' +
'.lm-it{padding:10px 0;font-size:14px;border-bottom:1px solid #f1efea}' +
'.lm-cols>div>.lm-it:last-child{border-bottom:0}' +
'.lm-foot{margin-top:22px}.lm-foot a{display:block;width:100%;text-align:center;border:1px solid #111;border-radius:999px;padding:12px;box-sizing:border-box}' +
'.lm-foot span{display:none}' +
'}' +
'@media (min-width:761px){' +
'.lm-in{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));column-gap:36px;align-content:start;min-height:100vh;box-sizing:border-box;padding:28px 56px 28px;max-width:1360px}' +
'.lm-top,.lm-head,.lm-foot{grid-column:1/-1}' +
'.lm-head{margin:30px 0 22px}.lm-head h2{font-size:36px;margin-top:8px}' +
'.lm-row{display:flex;flex-direction:column;gap:0;padding:20px 0 0;border-top:1px solid #111}.lm-row:last-child{border-bottom:0}' +
'.lm-n{font-size:30px;margin-bottom:14px}.lm-name{font-size:20px}.lm-desc{margin:8px 0 0}' +
'.lm-cur{align-self:flex-start;margin-top:10px}' +
'.lm-cols{grid-template-columns:1fr;gap:18px;margin-top:20px}' +
'.lm-it{padding:7px 0;font-size:13px}.lm-ch{padding-bottom:8px;margin-bottom:2px}' +
'.lm-foot{margin-top:20px;padding-top:14px;border-top:1px solid #e6e4de}' +
'.lm-head{margin:10px 0 16px}' +
'.lm-row{border:1px solid #ebe9e3;border-radius:20px;padding:0;background:#fff;overflow:hidden;box-shadow:0 18px 40px -30px rgba(20,60,110,.35)}' +
'.lm.open .lm-row{transition:opacity .5s ease,transform .3s ease,box-shadow .3s ease}' +
'.lm.open .lm-row:hover{transform:translateY(-4px);box-shadow:0 26px 50px -30px rgba(20,60,110,.45)}' +
'.lm-row.k3{background:transparent;border:1px dashed #d6d4ce;box-shadow:none}' +
'.lm-vis{display:flex;position:relative;height:108px;align-items:center;justify-content:center;background:linear-gradient(160deg,#a9d6f8,#7fbbec)}' +
'.lm-row.k0 .lm-vis{background:linear-gradient(160deg,#f3eee6,#e6ddd0)}.lm-row.k3 .lm-vis{background:transparent}' +
'.lm-vis img{height:88px;width:auto;filter:drop-shadow(0 12px 14px rgba(20,70,130,.22))}.lm-row.k3 .lm-vis img{opacity:.5;height:66px}' +
'.lm-vn{position:absolute;left:18px;top:14px;font-family:"Jost",sans-serif;font-size:13px;letter-spacing:2px;color:rgba(255,255,255,.95)}.lm-row.k0 .lm-vn,.lm-row.k3 .lm-vn{color:#a8a39a}' +
'.lm-row .lm-n{display:none}' +
'.lm-info{padding:18px 20px 0}.lm-name{font-size:22px;font-weight:500}.lm-desc{font-size:12.5px}' +
'.lm-facts{display:flex;gap:22px;margin-top:14px;padding-top:12px;border-top:1px solid #f0eee9}' +
'.lm-facts b{display:block;font-family:"Jost",sans-serif;font-weight:400;font-size:20px;color:#3f8fd3}.lm-facts span{font-size:11px;color:#aaa}' +
'.lm-cols{padding:0 20px 18px;margin-top:16px}.lm-it{font-size:13px}.lm-it.x3{display:none}' +
'.lm .lm-more{display:inline-block;margin-top:6px;font-size:12px;color:#3f8fd3}' +
'}' +
'@media (min-width:761px) and (max-height:880px){.lm-vis{height:78px}.lm-vis img{height:60px}.lm-row.k3 .lm-vis img{height:44px}.lm-facts{margin-top:8px;padding-top:8px}.lm-facts b{font-size:17px}.lm-info{padding-top:12px}.lm-name{font-size:19px}.lm-cols{margin-top:10px;padding-bottom:12px}.lm-head h2{font-size:26px}.lm-in{padding-top:18px;padding-bottom:16px}.lm-head{margin:6px 0 10px}.lm-desc{margin-top:4px}.lm-it{font-size:12.5px}.lm-head h2{font-size:30px}.lm-n{font-size:24px;margin-bottom:8px}.lm-it{padding:4px 0}.lm-cols{gap:10px;margin-top:12px}.lm-foot{margin-top:16px;padding-top:12px}}' +
'@media (min-width:761px) and (max-height:720px){.lm-head{display:none}.lm-top{margin-bottom:14px}}' +
'@media (prefers-reduced-motion:reduce){.lm,.lm-row{transition:none}}';

  (function () {
    var b = document.createElement('style'); b.id = 'lm-btn-css';
    b.textContent = '.lm-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;margin:-6px -10px;border-radius:999px;color:inherit;text-decoration:none;transition:background .2s,color .2s;white-space:nowrap}' +
      '.lm-btn .lm-ic{flex:none;opacity:.75;transition:opacity .2s}' +
      '.lm-btn:hover{background:rgba(18,58,92,.07)}.lm-btn:hover .lm-ic{opacity:1}';
    (document.head || document.documentElement).appendChild(b);
  })();

  var here = (location.pathname.split('/').pop() || 'index.html');
  var root = null, lastFocus = null;

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function build() {
    var st = document.createElement('style'); st.id = 'listmode-css'; st.textContent = CSS; document.head.appendChild(st);
    var h = '<div class="lm-in"><div class="lm-top"><a class="lm-logo" href="index.html"><b>xiaoyi</b><span>作品集</span></a>' +
      '<button type="button" class="lm-x" aria-label="关闭列表模式">关闭 <span aria-hidden="true">×</span></button></div>' +
      '<div class="lm-head"><div><small>INDEX · 列表模式</small><h2>全部展区</h2></div><p>不想逛水族馆？这里可以直接找到每件作品。</p></div>';
    DATA.forEach(function (d, i) {
      var cur = d.href && (d.href === here || d.cols.some(function (c) { return c.href && c.href.split('#')[0] === here || c.items.some(function (it) { return it.href && it.href.split('#')[0] === here && !it.ext; }); }));
      var has = d.cols.length > 0;
      h += '<div class="lm-row k' + i + (has ? ' has' : '') + (cur ? ' cur' : '') + '" style="transition-delay:' + (0.06 + i * 0.05) + 's"><div class="lm-vis" aria-hidden="true"><span class="lm-vn">' + d.n + '</span><img src="' + d.icon + '" alt=""></div><div class="lm-hd"><div class="lm-n">' + d.n + '</div><div class="lm-info">' +
        (d.soon ? '<span class="lm-name">' + esc(d.name) + ' <em class="lm-soon">待开发</em></span>'
                : '<a class="lm-name" href="' + d.href + '">' + esc(d.name) + '<span class="ar">→</span></a>') +
        '<p class="lm-desc">' + esc(d.desc) + '</p>' + (cur ? '<span class="lm-cur">你在这里</span>' : '') +
        (d.facts.length ? '<div class="lm-facts">' + d.facts.map(function (f) { return '<div><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></div>'; }).join('') + '</div>' : '') + '</div>' +
        (has ? '<span class="lm-chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>' : '') + '</div><div class="lm-panel">';
      if (has) {
        h += '<a class="lm-go" href="' + d.href + '"><span>进入展区</span><span>→</span></a><div class="lm-cols">';
        d.cols.forEach(function (c) {
          h += '<div>' + (c.h === null ? '' : c.href ? '<a class="lm-ch" href="' + c.href + '">' + esc(c.h) + ' →</a>' : '<span class="lm-ch">' + esc(c.h) + '</span>');
          var shown = 0, extra = false;
          c.items.forEach(function (it) {
            var x3 = !it.soon && ++shown > 3; if (x3) extra = true;
            var inner = '<span class="t">' + esc(it.t) + '</span>' + (it.soon ? '<em class="lm-soon">' + esc(it.note || '待开发') + '</em>' : (it.note ? '<span class="nt">' + esc(it.note) + (it.ext ? ' ↗' : '') + '</span>' : (it.ext ? '<span class="nt">↗</span>' : '')));
            if (it.soon || !it.href) h += '<span class="lm-it soon">' + inner + '</span>';
            else h += '<a class="lm-it' + (it.muted ? ' muted' : '') + (x3 ? ' x3' : '') + '" href="' + it.href + '"' + (it.ext ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
          });
          if (extra && c.href) h += '<a class="lm-more" href="' + c.href + '">查看全部 →</a>';
          h += '</div>';
        });
        h += '</div>';
      } else {
        h += '<div></div>';
      }
      h += '</div></div>';
    });
    h += '<div class="lm-foot"><a href="index.html">← 回到首页</a><span>按 Esc 关闭</span></div></div>';
    root = document.createElement('div');
    root.className = 'lm'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', '列表模式');
    root.innerHTML = h;
    document.body.appendChild(root);
    root.querySelector('.lm-x').addEventListener('click', close);
    var mq = window.matchMedia('(max-width:760px)');
    root.addEventListener('click', function (e) {
      var hd = e.target.closest('.lm-hd'), row = hd && hd.parentNode;
      if (hd && mq.matches && row.classList.contains('has')) {
        e.preventDefault();
        var willOpen = !row.classList.contains('open');
        root.querySelectorAll('.lm-row.open').forEach(function (r) { r.classList.remove('open'); });
        if (willOpen) row.classList.add('open');
        return;
      }
      var a = e.target.closest('a[href]'); if (!a) return;
      var href = a.getAttribute('href'); if (a.target === '_blank') return;
      // same-page anchors: close the overlay and let the page handle the hash
      if (href.split('#')[0] === here && href.indexOf('#') > -1) {
        e.preventDefault(); close();
        var hash = '#' + href.split('#')[1];
        if (location.hash === hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
        else location.hash = hash;
      } else if (href === here) { e.preventDefault(); close(); }
    });
  }

  function open(e) {
    if (e) e.preventDefault();
    if (!root) build();
    lastFocus = document.activeElement;
    document.documentElement.classList.add('lm-lock');
    root.scrollTop = 0;
    root.querySelectorAll('.lm-row').forEach(function (r) { r.classList.toggle('open', r.classList.contains('cur')); });
    requestAnimationFrame(function () { root.classList.add('open'); root.querySelector('.lm-x').focus({ preventScroll: true }); });
  }
  function close() {
    if (!root) return;
    root.classList.remove('open');
    document.documentElement.classList.remove('lm-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) { var t = e.target.closest('[data-listmode]'); if (t) open(e); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root && root.classList.contains('open')) close(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) close(); });
})();
