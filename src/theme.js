// AFTERWORD theme + CSS — copied verbatim from the Cloudflare worker source
// (src/lib.js, src/public.js) for exact visual parity. Edit with care: the
// live site uses these exact strings.
export const THEME_CSS = `
:root[data-theme="dark"]{color-scheme:dark;--paper:#171615;--paper-soft:#211f1d;--white:#211f1d;--surface:#24211f;--ink:#f1ece5;--text:#ddd5cd;--muted:#b1a69d;--muted-soft:#a79b91;--line:#393430;--accent:#d18b96;--accent-hover:#e3a3ad;--accent-soft:#38272b;--focus:#e2a2ad}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){color-scheme:dark;--paper:#171615;--paper-soft:#211f1d;--white:#211f1d;--surface:#24211f;--ink:#f1ece5;--text:#ddd5cd;--muted:#b1a69d;--muted-soft:#a79b91;--line:#393430;--accent:#d18b96;--accent-hover:#e3a3ad;--accent-soft:#38272b;--focus:#e2a2ad}}
:root[data-theme="light"]{color-scheme:light}
.theme-toggle{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:7px 10px;border:1px solid var(--line);border-radius:2px;background:var(--white);color:var(--text);font:700 10px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.045em;white-space:nowrap;cursor:pointer}
.theme-toggle:hover{border-color:var(--accent);color:var(--accent)}
.theme-toggle .theme-symbol{font-size:15px;line-height:1}\n.gate-tools{display:flex;justify-content:flex-end;margin-bottom:12px}
.theme-toggle:focus-visible{outline:2px solid var(--focus);outline-offset:3px}
nav.main .theme-toggle{margin-left:18px}
.reader-header .theme-toggle{flex:none}
.theme-toggle.compact .theme-label{display:inline}
.site-header,.gate,.stk,.font-controls button,input[type=search],input[type=text],input[type=email],input[type=password],input[type=number],select,textarea,.chip{background:var(--white);color:var(--ink);border-color:var(--line)}
.ad,.adn,.disc{background:var(--surface);color:var(--text)}
.gate{background:var(--white)}
@media(max-width:760px){nav.main .theme-toggle{margin-left:0}}
@media(max-width:520px){.theme-toggle.compact{width:42px;padding:7px}.theme-toggle.compact .theme-label{display:none}}
:root[data-theme="dark"] .ok,:root[data-theme="dark"] .err{border-color:#4a5f4d;background:#202b22;color:#c5dfc9}
:root[data-theme="dark"] .err{border-color:#70423f;background:#30201f;color:#f0c4be}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .ok{border-color:#4a5f4d;background:#202b22;color:#c5dfc9}:root:not([data-theme="light"]) .err{border-color:#70423f;background:#30201f;color:#f0c4be}}
:root[data-theme="dark"] tr:hover td{background:rgba(255,255,255,.045)}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) tr:hover td{background:rgba(255,255,255,.045)}}
`;
export const THEME_HEAD = `<script>(()=>{const key="afterword-theme",modes=["system","light","dark"],root=document.documentElement;let mode="system";try{const saved=localStorage.getItem(key);if(modes.includes(saved))mode=saved}catch{}const apply=()=>{if(mode==="system")root.removeAttribute("data-theme");else root.setAttribute("data-theme",mode);const dark=mode==="dark"||(mode==="system"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",dark?"#171615":"#fcfbf9");document.querySelectorAll("[data-theme-toggle]").forEach(button=>{const label=button.querySelector(".theme-label"),symbol=button.querySelector(".theme-symbol");if(label)label.textContent=mode[0].toUpperCase()+mode.slice(1);if(symbol)symbol.textContent=mode==="system"?"◐":mode==="light"?"☼":"☾";button.setAttribute("aria-label","Color theme: "+mode+". Activate to change.");button.title="Color theme: "+mode})};apply();document.addEventListener("click",event=>{const button=event.target.closest("[data-theme-toggle]");if(!button)return;mode=modes[(modes.indexOf(mode)+1)%modes.length];try{if(mode==="system")localStorage.removeItem(key);else localStorage.setItem(key,mode)}catch{}apply()});const media=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;if(media){const update=()=>{if(mode==="system")apply()};if(media.addEventListener)media.addEventListener("change",update);else if(media.addListener)media.addListener(update)}document.addEventListener("DOMContentLoaded",apply,{once:true});document.addEventListener("click",e=>{const p=document.getElementById("site-menu");if(!p)return;const b=e.target.closest("[data-menu-toggle]");if(b){p.hidden=!p.hidden;b.setAttribute("aria-expanded",p.hidden?"false":"true");b.setAttribute("aria-label",p.hidden?"Open menu":"Close menu")}else if(!p.hidden&&!p.contains(e.target)){p.hidden=true}});document.addEventListener("keydown",e=>{if(e.key==="Escape"){const p=document.getElementById("site-menu");if(p&&!p.hidden)p.hidden=true}});})();</script>`;
export const THEME_BUTTON = `<button type="button" class="theme-toggle compact" data-theme-toggle aria-label="Color theme: system. Activate to change." title="Color theme: system"><span class="theme-symbol" aria-hidden="true">◐</span><span class="theme-label">System</span></button>`;
export const READER_CSS = `
:root{color-scheme:light dark;--paper:#fff;--paper-soft:#f7f5f2;--white:#fff;--surface:#f7f5f2;--ink:#191716;--muted:#625b56;--line:#e5e0da;--accent:#782633;--accent-hover:#64202b;--accent-soft:#f7eff0;--focus:#8f3040}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:18px}
body{margin:0;background:var(--paper);color:var(--ink);font:19px/1.82 Georgia,"Times New Roman",serif;-webkit-font-smoothing:antialiased}
a{color:var(--accent);text-decoration:none;text-underline-offset:3px}
a:hover{text-decoration:underline}
.skip-link{position:absolute;top:-60px;left:14px;z-index:20;padding:12px 16px;background:var(--accent);color:#fff;font:700 13px system-ui,sans-serif}
.skip-link:focus{top:12px}
.reader-header{display:flex;align-items:center;justify-content:space-between;gap:14px;max-width:1120px;min-height:72px;margin:auto;padding:12px 24px;border-bottom:1px solid var(--line);font:12px system-ui,sans-serif}
.reader-util{display:flex;justify-content:flex-end;max-width:1120px;margin:auto;padding:8px 24px 0}
@media(max-width:520px){.reader-util{padding-inline:16px}}
.reader-brand{color:var(--ink);font:700 18px Georgia,"Times New Roman",serif;letter-spacing:.18em;white-space:nowrap}
.reader-brand:hover{color:var(--accent);text-decoration:none}
.reader-title{overflow:hidden;max-width:52vw;color:var(--muted);text-overflow:ellipsis;white-space:nowrap;text-align:center}
.reader-library{display:inline-flex;align-items:center;justify-content:center;min-height:44px;color:var(--ink)}
.progress{height:3px;background:var(--line)}
.progress span{display:block;height:100%;background:var(--accent)}
.reader-main{width:calc(100% - 40px);max-width:720px;margin-left:auto;margin-right:auto;padding:42px 0 58px}
.reader-kicker,.reader-meta,.reading-tools,.reader-footer,.font-controls{font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.reader-kicker{margin:0 0 13px;color:var(--accent);font-size:10px;font-weight:750;letter-spacing:.17em;text-transform:uppercase}
.reader-title-block h1{max-width:18ch;margin:0 0 12px;font-family:Georgia,"Times New Roman",serif;font-size:42px;font-size:clamp(34px,6vw,54px);font-weight:400;line-height:1.08;letter-spacing:-.035em;text-wrap:balance}
.reader-meta{margin:0 0 27px;color:var(--muted);font-size:12px;line-height:1.6}
.reading-tools{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 27px;padding:11px 0 13px;border-block:1px solid var(--line);color:var(--muted);font-size:10px;font-weight:700;letter-spacing:.12em}
.font-controls{display:flex;gap:7px}
.font-controls button{width:44px;min-width:44px;min-height:44px;padding:7px 10px;border:1px solid var(--line);border-radius:2px;background:#fff;color:var(--ink);font:650 13px system-ui,sans-serif;cursor:pointer}
.font-controls button[aria-pressed=true]{border-color:var(--accent);color:var(--accent);background:var(--accent-soft)}
.reading-copy{max-width:66ch;margin:auto}
.reading-copy p{margin:0 0 1.38em}
.reading-copy p:first-child:first-letter{color:var(--accent);font-size:1.18em;font-weight:700}
.ad,.adn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden;margin:22px 0;padding:10px;border:1px solid var(--line);background:var(--paper-soft)}
.adn:has(>div[id^="container-"]:empty),.ad:not(:has(iframe)),.stk:not(:has(iframe)){display:none}
.adl,.sbl{color:var(--accent);font:750 10px system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase}
.adsz,.sbd{color:var(--muted);font:11px system-ui,sans-serif}
.stk{position:fixed;bottom:env(safe-area-inset-bottom,0);left:50%;z-index:5;width:min(320px,calc(100vw - 24px));min-height:50px;transform:translateX(-50%);background:#fff}
body:has(.stk iframe) .reader-main{padding-bottom:112px}
.sb{margin:28px 0}
.sbtn,.next{display:block;margin-top:9px;padding:14px 16px;border-radius:2px;font:700 13px/1.4 system-ui,sans-serif;text-align:center}
.sbtn.coral,.next{background:var(--accent);color:#fff}
.sbtn.coral:hover,.next:hover{background:var(--accent-hover);text-decoration:none}
.sbtn.outline{border:1px solid var(--accent);color:var(--accent)}
.sbtn.dark{border:1px solid var(--line);background:var(--paper-soft);color:var(--ink)}
.sbd{margin:7px 0 0;line-height:1.5}
.next{margin:30px 0 8px;padding:16px 18px;text-align:left}
.next b,.next span{display:block}
.next b{font-size:14px}
.next span{margin-top:5px;font-size:10px;letter-spacing:.1em;opacity:.86}
.prev{display:block;min-height:44px;padding:14px;text-align:center;color:var(--muted);font:13px system-ui,sans-serif}
.rel{margin:34px 0}
.rel a{display:block;margin:0;padding:14px 0;border-top:1px solid var(--line);color:var(--ink)}
.rel b{font:400 20px/1.3 Georgia,"Times New Roman",serif}
.meta{color:var(--muted);font:11px system-ui,sans-serif}
.reader-footer{padding:24px 16px 34px;border-top:1px solid var(--line);color:var(--muted);font-size:11px;text-align:center}
:focus-visible{outline:2px solid var(--focus);outline-offset:3px}
@media(max-width:520px){body{font-size:18px}.reader-header{min-height:64px;padding-inline:16px}.reader-brand{font-size:16px;letter-spacing:.14em}.reader-title{max-width:34vw;font-size:11px}.reader-main{width:calc(100% - 36px);max-width:720px;margin-left:auto;margin-right:auto;padding:30px 0 44px}.reader-title-block h1{font-size:clamp(32px,9vw,43px)}.reading-tools{align-items:center}.reader-footer{padding-bottom:max(30px,env(safe-area-inset-bottom))}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
${THEME_CSS}
`;
export const SITE_CSS = `
:root{color-scheme:light dark;--paper:#fcfbf9;--white:#fff;--ink:#191716;--text:#302c29;--muted:#625b56;--muted-soft:#756d67;--line:#e5e0da;--accent:#782633;--accent-hover:#64202b;--accent-soft:#f7eff0;--focus:#8f3040;--surface:#f7f5f2;--bg:var(--paper);--bg2:var(--white);--card:var(--white);--card2:var(--surface);--tx:var(--ink);--tx2:var(--text);--mu:var(--muted);--ac:var(--accent);--ach:var(--accent-hover);--bd:var(--line);--ads:var(--surface);--deep:var(--surface)}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:18px}
body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--accent);text-decoration:none;text-underline-offset:3px}
a:hover{text-decoration:underline}
button,input,select,textarea{font:inherit}
button{min-height:44px;cursor:pointer}
button,a,input,select,textarea{touch-action:manipulation}
.skip-link{position:absolute;top:-60px;left:14px;z-index:100;padding:12px 16px;background:var(--accent);color:#fff;font-size:13px;font-weight:750}
.skip-link:focus{top:12px}
.wrap{width:calc(100% - 48px);max-width:1120px;margin-left:auto;margin-right:auto}
.site-header{background:var(--white);border-bottom:1px solid var(--line)}
.menu-btn{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;flex:none;border:1px solid var(--line);border-radius:2px;background:var(--white);color:var(--ink);cursor:pointer}
.menu-btn:hover{border-color:var(--accent);color:var(--accent)}
.menu-btn:focus-visible{outline:2px solid var(--focus);outline-offset:3px}
.menu-panel{border-bottom:1px solid var(--line);background:var(--paper)}
.menu-panel[hidden]{display:none}
.menu-in{width:calc(100% - 48px);max-width:1120px;margin-left:auto;margin-right:auto;padding:6px 0 14px}
.menu-nav a{display:block;padding:12px 0;border-bottom:1px solid var(--line);color:var(--ink);font:600 13px system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase}
.menu-nav a:hover{color:var(--accent);text-decoration:none}
.menu-foot{display:flex;align-items:center;justify-content:space-between;padding-top:12px}
.menu-label{font:600 13px system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
@media(max-width:760px){.site-in.head-in{flex-direction:row;align-items:center;padding:0;gap:28px}}
@media(max-width:480px){.menu-in{width:calc(100% - 30px)}}
.site-in{display:flex;align-items:center;justify-content:space-between;gap:28px;width:calc(100% - 48px);max-width:1120px;min-height:82px;margin-left:auto;margin-right:auto}
.logo{display:flex;flex-direction:column;gap:3px;flex:none;color:var(--ink);font:700 23px/1 Georgia,"Times New Roman",serif;letter-spacing:.17em;white-space:nowrap}
.logo small{color:var(--muted);font:650 8px/1.5 system-ui,sans-serif;letter-spacing:.16em}
.logo:hover{color:var(--accent);text-decoration:none}
nav.main{display:flex;align-items:center;justify-content:flex-end;gap:0;min-width:0}
nav.main a{display:inline-flex;align-items:center;min-height:44px;padding:0 1px;border-bottom:1px solid transparent;color:var(--text);font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
nav.main a+a{margin-left:18px}
nav.main a:hover,nav.main a:focus-visible{border-color:var(--accent);color:var(--accent);text-decoration:none}
main.wrap{padding-top:clamp(30px,5vw,58px);padding-bottom:48px}
.meta{color:var(--muted);font-size:11px;line-height:1.55}
.eyebrow,.cat,.catl{color:var(--accent);font-size:10px;font-weight:750;letter-spacing:.16em;text-transform:uppercase}
.home-intro{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:0 0 14px;border-bottom:1px solid var(--ink);color:var(--muted);font-size:10px;font-weight:700;letter-spacing:.13em;text-transform:uppercase}
.home-intro p{margin:0;text-align:right}
.lead-story{max-width:860px;padding:clamp(32px,6vw,68px) 0 clamp(36px,6vw,64px);border-bottom:1px solid var(--line)}
.lead-meta{display:flex;flex-wrap:wrap;gap:8px 14px;margin-bottom:18px;color:var(--accent);font-size:10px;font-weight:750;letter-spacing:.14em;text-transform:uppercase}
.lead-meta span+span:before{display:inline-block;width:3px;height:3px;margin:0 12px 2px 0;border-radius:50%;background:var(--muted);content:""}
.lead-story h1{max-width:17ch;margin:0 0 18px;font-family:Georgia,"Times New Roman",serif;font-size:58px;font-size:clamp(42px,7vw,78px);font-weight:400;line-height:.99;letter-spacing:-.045em;overflow-wrap:anywhere;text-wrap:balance}
.lead-excerpt{max-width:60ch;margin:0;color:var(--text);font:400 19px/1.55 Georgia,"Times New Roman",serif;font-size:clamp(17px,2.1vw,21px)}
.lead-byline{margin:22px 0 18px;color:var(--muted);font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.read-link{display:inline-flex;align-items:center;gap:12px;min-height:44px;color:var(--accent);font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.read-link span{font-size:17px;transition:transform .18s ease}
.read-link:hover{text-decoration:none}
.read-link:hover span{transform:translateX(4px)}
.home-layout{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(230px,.8fr);gap:clamp(34px,6vw,78px);padding-top:40px}
.section{min-width:0;margin:0 0 48px}
.section-heading{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin:0 0 18px;padding:0 0 12px;border-bottom:1px solid var(--line)}
.section-heading h2{margin:4px 0 0;font-family:Georgia,"Times New Roman",serif;font-size:30px;font-size:clamp(25px,3.4vw,34px);font-weight:400;line-height:1.12;letter-spacing:-.025em}
.section-heading>a{flex:none;color:var(--accent);font-size:10px;font-weight:750;letter-spacing:.08em;text-transform:uppercase}
.story-list{display:block}
.story-item{padding:22px 0 24px;border-bottom:1px solid var(--line)}
.story-item:first-child{padding-top:5px}
.story-item .catl{display:block;margin-bottom:8px;font-size:9px}
.story-item h3{max-width:28ch;margin:0 0 8px;font:400 clamp(23px,3vw,31px)/1.15 Georgia,"Times New Roman",serif;letter-spacing:-.02em;overflow-wrap:anywhere}
.story-item h3 a{color:var(--ink)}
.story-item h3 a:hover{color:var(--accent);text-decoration:none}
.story-item p{max-width:64ch;margin:0;color:var(--text);font-size:14px;line-height:1.65}
.card-foot{display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:12px;color:var(--muted);font-size:9px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.card-foot span+span:before{display:inline-block;width:3px;height:3px;margin:0 9px 2px 0;border-radius:50%;background:#aaa19a;content:""}
.home-sidebar{min-width:0}
.side-section{padding:0 0 28px;margin:0 0 28px;border-bottom:1px solid var(--line)}
.side-section:last-child{border-bottom:0}
.side-title{display:flex;align-items:center;gap:12px;margin:0 0 16px;color:var(--muted);font-size:10px;font-weight:750;letter-spacing:.14em;text-transform:uppercase}
.side-title:after{height:1px;flex:1;background:var(--line);content:""}
.about-name{margin:0 0 9px;font:400 27px/1.1 Georgia,"Times New Roman",serif}
.about-copy{margin:0;color:var(--text);font:400 14px/1.65 Georgia,"Times New Roman",serif}
.side-story{padding:12px 0;border-top:1px solid var(--line)}
.side-story:first-of-type{border-top:0;padding-top:0}
.side-story a{color:var(--ink);font:400 19px/1.25 Georgia,"Times New Roman",serif}
.side-story a:hover{color:var(--accent);text-decoration:none}
.side-story p{margin:5px 0 0;color:var(--muted);font-size:10px}
.page-intro{max-width:740px;margin:0 0 34px}
.page-intro h1{margin:9px 0 12px;font-family:Georgia,"Times New Roman",serif;font-size:48px;font-size:clamp(38px,6vw,62px);font-weight:400;line-height:1.02;letter-spacing:-.04em;overflow-wrap:anywhere;text-wrap:balance}
.page-intro p.sub,.sub{max-width:60ch;margin:0;color:var(--muted);font-size:15px;line-height:1.7}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:0 34px}
.card{min-width:0}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{display:inline-flex;align-items:center;min-height:42px;padding:8px 13px;border:1px solid var(--line);background:var(--white);color:var(--text);font-size:11px;font-weight:650}
.chip:hover{border-color:var(--accent);color:var(--accent);text-decoration:none}
.ad,.adn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden;margin:20px 0;padding:10px;border:1px solid var(--line);background:var(--surface)}
.adn:has(>div[id^="container-"]:empty){display:none}
.ad:not(:has(iframe)),.stk:not(:has(iframe)){display:none}
.adl{color:var(--accent);font-size:10px;font-weight:750;letter-spacing:.12em;text-transform:uppercase}
.adsz{color:var(--muted);font-size:11px}
.stk{position:fixed;bottom:env(safe-area-inset-bottom,0);left:50%;z-index:50;width:min(320px,calc(100vw - 24px));min-height:50px;transform:translateX(-50%);background:#fff}
.disc{margin:20px 0 26px;padding:16px 18px;border:1px solid var(--line);border-left:3px solid var(--accent);background:var(--white);color:var(--text);font-size:13px;line-height:1.65}
.prof{padding:18px 0 22px;border-bottom:1px solid var(--line)}
.mono{display:flex;align-items:center;justify-content:center;width:52px;height:52px;margin-bottom:12px;border:1px solid var(--accent);border-radius:50%;color:var(--accent);font:400 25px Georgia,"Times New Roman",serif}
.prof h3{margin:0 0 5px;font:400 24px/1.2 Georgia,"Times New Roman",serif}
.prof p{color:var(--text);font-size:13px;line-height:1.6}
.pbtn{display:flex;align-items:center;justify-content:center;min-height:46px;margin-top:12px;padding:11px 14px;border:1px solid var(--accent);color:var(--accent);font-size:12px;font-weight:750;text-align:center}
.pbtn:hover,.pbtn.pri{background:var(--accent);color:#fff;text-decoration:none}
.pbtn.dark{border-color:var(--line);background:var(--surface);color:var(--ink)}
.opens{margin-top:6px;color:var(--muted);font-size:10px;text-align:center}
.pager{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:34px 0}
.pager a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:9px 18px;border:1px solid var(--line);color:var(--ink);font-size:12px;font-weight:700}
.pager a:hover{border-color:var(--accent);color:var(--accent);text-decoration:none}
footer.site{margin-top:30px;padding:28px 0 max(34px,env(safe-area-inset-bottom));border-top:1px solid var(--line);color:var(--muted);font-size:11px;line-height:1.9;text-align:center}
footer.site strong{color:var(--ink);font:700 14px Georgia,"Times New Roman",serif;letter-spacing:.13em}
footer.site a{color:var(--text);text-decoration:underline;text-decoration-color:#bdb5ae;text-underline-offset:3px}
.search-form{display:flex;align-items:end;gap:10px;max-width:620px;margin:24px 0 34px}
.search-form .row{flex:1;margin:0}
.search-form label{display:block;margin-bottom:7px;color:var(--text);font-size:12px;font-weight:700}
input[type=search],input[type=text],input[type=email],input[type=password],input[type=number],select,textarea{width:100%;min-height:46px;padding:11px 13px;border:1px solid #cfc8c0;border-radius:2px;background:#fff;color:var(--ink);font-size:16px;line-height:1.4}
textarea{min-height:100px;resize:vertical}
input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible,a:focus-visible{outline:2px solid var(--focus);outline-offset:3px}
form .row{margin:0 0 17px}
form label{display:block;margin-bottom:7px;color:var(--text);font-size:13px;font-weight:700}
form .help{margin-top:5px;color:var(--muted);font-size:12px;line-height:1.5}
.req{color:var(--accent)}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 20px;border:1px solid var(--accent);background:var(--accent);color:#fff;font-size:12px;font-weight:800;letter-spacing:.06em;cursor:pointer}
.btn:hover{border-color:var(--accent-hover);background:var(--accent-hover);color:#fff;text-decoration:none}
table{width:100%;border-collapse:collapse;font-size:13px}
th,td{padding:11px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{color:var(--muted);font-weight:750}
tr:hover td{background:rgba(0,0,0,.025)}
.gate{width:calc(100% - 36px);max-width:560px;margin:8vh auto 0;padding:clamp(28px,6vw,56px) clamp(18px,4vw,36px);border:1px solid var(--line);border-top:3px solid var(--accent);background:#fff;text-align:center}
.gate .logo{display:flex;align-items:center;font-size:30px}
.gate h1{margin:24px 0 14px;font-family:Georgia,"Times New Roman",serif;font-size:42px;font-size:clamp(34px,6vw,50px);font-weight:400;line-height:1.08;letter-spacing:-.035em}
.gate p{color:var(--text);font-size:14px;line-height:1.7}
.gate form{margin-top:24px}
.gate .btn{width:100%;margin-top:10px}
.gate .exit{display:flex;align-items:center;justify-content:center;width:100%;min-height:46px;margin-top:10px;padding:10px;border:1px solid var(--line);color:var(--text);font-size:13px}
.gate .exit:hover{border-color:var(--accent);color:var(--accent);text-decoration:none}
.admin-top{display:flex;align-items:center;flex-wrap:wrap;gap:10px 16px;padding:22px 0 12px}
.admin-top .logo{font-size:20px}
.admin-top .meta{margin:0}
.admin-top>a:not(.logo){font-size:12px}
.anav{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0 30px;padding:12px 0;border-block:1px solid var(--line)}
.anav a{display:inline-flex;align-items:center;min-height:42px;padding:7px 12px;border:1px solid var(--line);color:var(--text);font-size:11px;font-weight:700}
.anav a:hover{border-color:var(--accent);color:var(--accent);text-decoration:none}
.admin-main{padding-bottom:36px}
.admin-main>h1{margin:0 0 24px;font-family:Georgia,"Times New Roman",serif;font-size:36px;font-size:clamp(30px,4vw,42px);font-weight:400;line-height:1.12}
.admin-main h2{margin:34px 0 14px;font:400 24px Georgia,"Times New Roman",serif}
.admin-main form{max-width:820px}
.admin-main button:not(.btn){min-height:44px;padding:8px 14px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}
.admin-main textarea.code{min-height:130px;font:12px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace}
.admin-main table{margin:12px 0 24px}
.ok{margin:12px 0;padding:11px 14px;border:1px solid #b9d5c0;background:#f0f8f2;color:#245332}
.err{margin:12px 0;padding:11px 14px;border:1px solid #e2b9b5;background:#fff3f1;color:#7a2821}
body:has(.stk iframe) main.wrap{padding-bottom:110px}
@media(min-width:900px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.site-in{align-items:flex-start;flex-direction:column;gap:7px;padding:14px 0 8px}.logo{font-size:21px}nav.main{width:100%;justify-content:flex-start;flex-wrap:wrap;gap:0 17px;padding-top:5px;border-top:1px solid var(--line)}nav.main a{min-height:40px;font-size:10px}nav.main a+a{margin-left:0}.wrap{width:calc(100% - 36px);max-width:1120px}main.wrap{padding-top:30px}.home-intro{align-items:flex-start;flex-direction:column;gap:6px}.home-intro p{text-align:left}.home-layout{grid-template-columns:1fr;gap:16px;padding-top:30px}.home-sidebar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 28px}.side-section{margin:0}.lead-story{padding-top:36px}.section{margin-bottom:38px}.search-form{align-items:stretch;flex-direction:column}.search-form .btn{width:100%}.admin-main{padding-bottom:30px}}
@media(max-width:480px){.wrap,.site-in{width:calc(100% - 30px)}.lead-story h1{font-size:clamp(40px,12vw,56px)}.home-sidebar{grid-template-columns:1fr}.story-item{padding:19px 0 21px}.story-item h3{font-size:25px}.section-heading{align-items:flex-start}.section-heading h2{font-size:27px}.gate{margin-top:5vh}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
${THEME_CSS}
`;
export const FS_SCRIPT = `<script>function setReaderSize(n){document.body.style.fontSize=n+'px';document.querySelectorAll('[data-fs]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.fs)===n)));try{localStorage.setItem('afterword-reader-size',String(n))}catch(e){}}try{const n=Number(localStorage.getItem('afterword-reader-size'));if([17,19,23].includes(n))setReaderSize(n)}catch(e){}</script>`;
