// ==UserScript==
// @name         NGA 夜间模式
// @namespace    http://tampermonkey.net/
// @version      1.2
// @author       Metaphor
// @description  方便摸鱼
// @match        *://bbs.nga.cn/*
// @match        *://ngabbs.com/*
// @match        *://nga.178.com/*
// @license      MIT
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        GM_addStyle
// @downloadURL https://update.greasyfork.org/scripts/440447/NGA%20%E5%A4%9C%E9%97%B4%E6%A8%A1%E5%BC%8F.user.js
// @updateURL https://update.greasyfork.org/scripts/440447/NGA%20%E5%A4%9C%E9%97%B4%E6%A8%A1%E5%BC%8F.meta.js
// ==/UserScript==

(function() {
    GM_addStyle(
        `
  body {
      --backGround1: #323232;/* 引用，弹窗底色 */
      --backGround2: #262624;/* 浅一层的阅读背景 */
      --backGround3: #20201f;/* 大背景底色 */
      --hyperlink: #a9b7c6;
      --hyperlink-hover: #e1ad88;
      --font-color: #e1ddd4;
      --nga-reading-text: #bdb8af;
      --nga-secondary-text: #a9a49b;
      --nga-divider: #353431;
      --nga-content-surface: #242422;
      --nga-odd-post-surface: #292b2d;
      --nga-sidebar-surface: #2b2926;
      --nga-post-divider: #4b4944;
      --nga-accent-surface: #302a26;
      --nga-quote-rule: #5a483c;
      }
  html body{
    background-color: var(--backGround3) !important;
    color: var(--font-color);
  }

  /* 无侧栏时保留响应式的对称留白 */
  #mc {
    box-sizing: border-box;
    max-width: calc(100% - 2 * clamp(2px, (100vw - 740px) / 2, 140px));
    margin-inline: auto;
  }

  /* 宽窗口的站内快捷导航 */
  .nga-board-nav {
    display: none;
  }
  #mc.nga-loading-board-menu > div:has(a.hovernoline[title*="锁定"] + a[href*="thread.php?fid="]) {
    visibility: hidden;
    pointer-events: none;
  }
  @media (min-width: 1020px) {
    body:has(> .nga-board-nav) #mc {
      max-width: none;
      /* 加上原站两侧各 10px 的内侧留白，正文距窗口两边各 220px。 */
      margin-inline: 210px;
    }
    .nga-board-nav {
      display: block;
      position: fixed;
      z-index: 2;
      inset-block-start: clamp(72px, 17vh, 140px);
      inset-inline-start: 12px;
      box-sizing: border-box;
      width: 184px;
      max-height: 65vh;
      overflow-y: auto;
      padding: 6px;
      border-radius: 12px;
      background: var(--nga-sidebar-surface);
      font-size: 13px;
      line-height: 1.4;
    }
    .nga-board-nav a {
      display: block;
      padding: 7px 6px;
      border-radius: 8px;
      overflow-wrap: anywhere;
      text-decoration: none;
    }
    .nga-board-nav a:is(:hover, :focus-visible) {
      background: var(--backGround2);
    }
    .nga-board-nav .nga-current-board {
      background: var(--nga-accent-surface);
      color: var(--hyperlink-hover) !important;
      font-weight: bold;
    }
    .nga-board-nav .nga-nav-divider {
      margin: 8px 6px;
      border: 0;
      border-top: 1px solid var(--nga-divider);
    }
  }

  /* 超链接颜色：导航，翻页，用户名 */
  .stdbtn a , a{color:var(--hyperlink) !important}
  .stdbtn a:hover , a:hover {color:var(--hyperlink-hover) !important}

  /* 导航栏/翻页：底色、边框 */
  .innerbg {background: var(--backGround3) !important;}
  .stdbtn {box-shadow: 0 0 15px -3px black !important;}
  .stdbtn a {border-color: transparent;background: var(--backGround3) !important;}

  /* 搜索栏 */
  textarea, select, input[type="text"], input:not([type]) {
      border: 0px;
      box-shadow: 0 0 2px 0 #bbb inset;
      background: var(--backGround3);
      color:var(--font-color);
  }
  /* 顶栏保留原站的按钮高度和弹窗锚点 */
  #mainmenu { container-type: inline-size; height: auto !important; }
  @container (max-width: 739px) {
    #mainmenu .stdbtn, #mainmenu .innerbg, #mainmenu .innerbg > div:not(.clear) {
      height: auto !important;
    }
    #mainmenu .innerbg {
      display: flex;
      flex-direction: column-reverse;
    }
    #mainmenu .innerbg > div:not(.clear) {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
    }
    #mainmenu .stdbtn .innerbg a.mmdefault {
      padding-inline: 6px !important;
      font-size: 13px;
    }
    #mainmenu .innerbg #menusearchinput {
      width: 110px !important;
      margin-right: 4px;
    }
  }
  #mainmenu .innerbg {
    background: var(--nga-content-surface) !important;
    border-radius: 0 0 12px 12px;
    box-shadow: inset 0 -1px var(--nga-post-divider);
  }
  #mainmenu .stdbtn a.mmdefault {
    background: transparent !important;
    color: var(--nga-reading-text) !important;
    border-color: transparent !important;
    text-decoration: none;
    font-size: 14px;
    padding-inline: clamp(8px, 1.1vw, 18px);
  }
  #mainmenu .stdbtn a.mmdefault:is(.active, :hover, :focus-visible) {
    color: var(--hyperlink-hover) !important;
    background: var(--nga-accent-surface) !important;
    box-shadow: inset 0 -2px var(--hyperlink-hover);
  }
  #mainmenu a[href="/"] > svg.iconfont {
    fill: var(--hyperlink-hover) !important;
    height: 38px !important;
    vertical-align: middle;
    margin-top: 5px;
  }
  #mainmenu #menusearchinput {
    box-sizing: border-box;
    width: clamp(116px, 13vw, 192px) !important;
    height: 32px;
    margin-right: 10px;
    border: 1px solid var(--nga-post-divider);
    border-radius: 16px;
    padding: 0 13px;
    box-shadow: none;
    background: var(--backGround3);
    text-align: left;
    color: var(--nga-reading-text);
  }
  #menusearchinput::placeholder { color: var(--nga-secondary-text); }
  #mainmenu #menusearchinput:focus {
    border-color: var(--hyperlink-hover);
    outline: 2px solid var(--nga-quote-rule);
  }
  /* 弹窗由 NGA 根据触发按钮定位，避免在窄窗口中偏出屏幕 */
  .single_ttip2 {
    background: var(--nga-sidebar-surface) !important;
    border: 0 !important;
    box-shadow: 0 0 0 1px var(--nga-post-divider), 0 10px 26px #0005 !important;
    border-radius: 12px !important;
  }
  .single_ttip2 .div2 {
    background: var(--nga-sidebar-surface) !important;
    color: var(--nga-reading-text);
    border: 0;
    border-radius: 12px !important;
  }
  .single_ttip2 .tip_title { background: transparent !important; }
  .single_ttip2 .tip_title .colored_text_btn {
    background: transparent !important;
    z-index: 1;
  }
  .single_ttip2 .tip_title svg { fill: currentColor !important; }
  .single_ttip2:has(#startmenu) .div2 {
    max-height: calc(100dvh - 152px);
    overflow: auto;
    padding-block: 10px;
  }
  #startmenu td {
    background: transparent !important;
    border: 0 !important;
    box-shadow: none !important;
    opacity: 1 !important;
  }
  #startmenu td:not(.last) {
    background: var(--nga-content-surface) !important;
    border-radius: 8px;
  }
  #startmenu .item {
    border-radius: 7px;
    border-color: transparent !important;
    background: transparent !important;
  }
  #startmenu .item a {
    color: var(--nga-reading-text) !important;
    text-decoration: none;
    font-weight: 500;
  }
  #startmenu .item:is(:hover, :focus-within) { background: var(--backGround1) !important; }
  #startmenu .item:is(:hover, :focus-within) a,
  #startmenu .arrow { color: var(--hyperlink-hover) !important; }
  #usernamebg {
    display: flex;
    align-items: center;
    gap: 12px;
    height: auto !important;
    padding: 12px 16px !important;
    border-top: 1px solid var(--nga-post-divider);
    border-radius: 0 0 12px 12px;
    background: var(--nga-accent-surface) !important;
    color: var(--hyperlink-hover) !important;
    text-transform: none;
  }
  #usernamebg :is(.name, .id) {
    height: auto !important;
    line-height: 1.5 !important;
    color: inherit;
    font-size: 16px !important;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  #usernamebg .id {
    flex-shrink: 0;
    font-size: 12px !important;
    font-weight: normal;
    color: var(--nga-secondary-text);
  }
  #usernamebg .id::before { content: "UID "; }
  .single_ttip2 .div3:has(form) {
    accent-color: var(--hyperlink-hover);
    color-scheme: dark;
    line-height: 2.5;
  }
  .single_ttip2 .div3 :is(button, select) {
    color: var(--nga-reading-text);
    background: var(--backGround3);
    border: 1px solid var(--nga-post-divider);
    border-radius: 6px;
    box-shadow: none;
    padding-block: 4px;
  }
  .single_ttip2 .div3 button:is(:hover, :focus-visible) {
    color: var(--hyperlink-hover);
    border-color: currentColor;
  }

  /* 更多框 */
  .single_ttip2 .tip_title {height:0em; border-bottom: none;}
  .single_ttip2 .div2 .div3 .ltxt .group {border-top: 0px solid transparent !important;}
  .block_txt_big {
      line-height: 1.6em;
      margin: 0.1em;
      text-align: left;
      padding: 0em 0em 0em 0em !important;
      height: 2em !important;
      background: var(--backGround1) !important;
      display:inline-block;
      font-size: 12px;
  }
  .block_txt_big.title {width: auto !important;float: none !important;}
  .block_txt_big.title span{transform: none !important;;}
  .single_ttip2 .colored_text_btn{background-color: var(--backGround1) !important;}
  .single_ttip2 .group img{display: none !important;}
  /* 按钮 */
  button {background: var(--font-color);}

  /* 去除banner图 */
  #custombg {margin-bottom: 0px !important;display: none;}
  #mainmenu{margin-bottom: 20px !important;}


  /* 面包屑用文字和分隔符，当前页码保留浅暖色底 */
  #m_nav .nav {
    border-block-end: 1px solid var(--nga-divider);
  }
  :is(#m_nav, #b_nav) :is(.nav_root, .nav_link, .nav_spr) {
    border: 1px solid transparent;
    background: transparent;
    box-shadow: none;
  }
  :is(#m_nav, #b_nav) .nav_spr {
    display: block;
    height: auto;
    padding-inline: 2px;
    color: var(--nga-secondary-text);
  }
  :is(#m_nav, #b_nav) .nav_spr span {
    margin: 0;
    font-size: inherit;
    line-height: inherit;
    vertical-align: baseline;
  }
  :is(#m_nav, #b_nav) .nav_root {
    color: var(--hyperlink-hover) !important;
  }
  :is(#mainmenu, #m_pbtntop, #m_pbtnbtm) .stdbtn {
    box-shadow: none !important;
  }
  :is(#m_pbtntop, #m_pbtnbtm) .stdbtn a {
    background: transparent !important;
    border: 0;
  }
  :is(#pagebtop, #pagebbtm) a.invert {
    background: var(--nga-accent-surface) !important;
    color: var(--hyperlink-hover) !important;
    border-radius: 1em;
  }
  .haveCustomBackground #m_pbtntop .stdbtn {background:transparent;border:0px solid transparent;}
  /* 板块卡片 */
  #m_pbtnbtm+div,#m_fopts+div{background-color: var(--backGround1) !important;border: 0px solid transparent !important;}


  /* 隐藏边线 */
  .forumbox {border-spacing:0px;border-color: transparent !important;}

  /* 人物栏 回复 */
  .forumbox {background-color:var(--backGround1) !important;}
  #m_posts {border: 0px;}
  .row1 .c1, .row1 .c2, .row1 .c3, .row1 .c4{background-color:var(--backGround2);}
  .row2 .c1, .row2 .c2, .row2 .c3, .row2 .c4{background-color:var(--backGround3);}
  .c3 div, .c4 div{background-color: #454545 !important;}

  /* 楼层 */
  /* .block_txt_c0 {background: transparent;} */
  /* 点赞 */
  /* .block_txt_c2 {background: transparent;} */
  /* 改动 */
  /* .block_txt_c3 {background: transparent;color: #888;} */
  /* 拇指 */
  /* .white {color:var(--font-color)} */

  /* 浮动栏 */
  .stdbtn {background:transparent;border: 0px;box-shadow: 0 0 15px -3px black;}


  /* 用户栏宽度 */
  .forumbox .postrow .c1 {width:17%;}
  /* 作者栏只常显 UID，悬停或聚焦时展开附加资料 */
  .forumbox .postrow .posterinfo {
    position: relative;
  }
  .forumbox .postrow .posterinfo > div:first-child > :is(.right, a[name="uid"]),
  .forumbox .postrow .posterinfo > .stat {
    visibility: hidden;
  }
  .forumbox .postrow .posterinfo > .stat_spacer {
    display: none;
  }
  .forumbox .postrow .posterinfo > .stat {
    position: absolute;
    z-index: 2;
    inset-block-start: 100%;
    inset-inline-start: 0;
    box-sizing: border-box;
    width: max(100%, 13rem);
    margin: 0 !important;
    padding: 6px 8px;
    border: 0;
    border-radius: 4px;
    background: var(--backGround1);
    box-shadow: 0 3px 12px #0008;
    text-align: start;
  }
  .forumbox .postrow .posterinfo:is(:hover, :focus-within) > div:first-child > :is(.right, a[name="uid"]),
  .forumbox .postrow .posterinfo:is(:hover, :focus-within) > .stat {
    visibility: visible;
  }
  /* 将作者资料放到点赞区域前，折叠后只占 UID 的宽度 */
  .forumbox .postrow > .nga-empty-author {
    display: none;
  }
  .forumbox .postrow .nga-inline-author {
    display: inline-block !important;
    margin-inline-end: 0.65em;
  }
  .forumbox .postrow .nga-inline-author > .stat {
    width: 13rem;
    padding-block-start: 2em;
  }
  .forumbox .postrow .nga-inline-author > div:first-child > :is(.right, a[name="uid"]) {
    position: absolute;
    z-index: 3;
    inset-block-start: calc(100% + 4px);
  }
  .forumbox .postrow .nga-inline-author > div:first-child > .right {
    inset-inline-start: 10rem;
  }
  .forumbox .postrow .nga-inline-author > div:first-child > a[name="uid"] {
    inset-inline-start: 8px;
  }
  /* 经验条 */
  .r_container {display: none;}
  /* 用户栏隐藏头像 */
  .postrow .avatar, .msgread .avatar {display: none;}
  /* 用户栏昵称优化 */
  .block_txt {
    min-width: auto !important;
    background-color: transparent !important;
    color:var(--hyperlink) !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  .small_colored_text_btn{
    background-color: transparent !important;
  }

  /* 帖子列表标题、正文和楼中楼的阅读间距 */
  #m_threads .topicrow > td.c2,
  #m_posts .postrow > td.c2 {
    padding-inline: clamp(12px, 1.25vw, 18px);
  }
  #m_posts .postrow > td.c2 {
    padding-block-end: 20px;
  }
  #m_threads .topicrow > td.c2 a.topic,
  #m_posts .postrow > td.c2 .postcontent {
    font-size: 16px;
    line-height: 1.75;
  }
  #m_threads .topicrow > td {
    padding-block: 8px;
  }
  #m_posts td.comment_c_2 {
    padding-block: 10px 16px;
    padding-inline: 12px;
  }
  #m_posts :is(.postcontent, [id^="postsubject"], [id^="postcomment__"]) {
    color: var(--nga-reading-text);
  }
  #m_posts [id^="postcomment__"] {
    font-size: 15px;
    line-height: 1.7;
  }

  /* 帖子列表和楼层以细线分隔，正文使用独立底色 */
  #m_threads .forumbox:has(.topicrow),
  #m_posts_c > table.postbox {
    background: var(--nga-content-surface) !important;
    box-shadow: none;
  }
  #m_threads .topicrow > td,
  #m_posts .postrow > :is(.c1, .c2) {
    background: transparent !important;
  }
  #m_threads .topicrow > td {
    border: 0;
    border-block-end: 1px solid var(--nga-post-divider) !important;
  }
  #m_threads .topicrow > :is(.c3, .c4) div {
    background: transparent !important;
  }
  #m_threads .topicrow a.topic:not(:hover) {
    color: var(--nga-reading-text) !important;
  }
  #m_threads .topicrow a.topic.red:not(:hover) {
    color: var(--hyperlink-hover) !important;
  }
  #m_posts_c > table.postbox {
    /* 先按正文区域分配列宽，避免原图尺寸撑开整层。 */
    table-layout: fixed;
    width: 100%;
    box-sizing: border-box;
    margin-block: 0;
    border-block-end: 1px solid var(--nga-post-divider) !important;
  }
  #m_posts_c > table.postbox:has(.postrow.row1) {
    background-color: var(--nga-odd-post-surface) !important;
  }
  #m_posts .postrow [id^="postInfo"] {
    color: var(--nga-secondary-text);
  }
  /* 去除POST右上角3个ICON */
  /* .small_colored_text_btn , .inlineBlock {display: none  !important;} */
  /* 去除"改动分割线“ */
  .forumbox .postrow .c2 .subtitle {display: none;}
  /* 正文图片去边框 */
  img {outline: 0px !important;}
  #m_posts .nga-image-fold {
    display: inline-block;
    max-width: 100%;
    vertical-align: top;
  }
  #m_posts .nga-image-fold > summary {
    width: fit-content;
    padding: 0 8px;
    border-radius: 8px;
    background: var(--nga-content-surface);
    color: var(--hyperlink);
    font-size: 13px;
    line-height: 1.8;
    cursor: pointer;
  }
  #m_posts .nga-image-fold > summary:is(:hover, :focus-visible) {
    color: var(--hyperlink-hover);
  }
  #m_posts .nga-image-fold[open] {
    display: block;
    contain: inline-size;
  }
  #m_posts :is(.postcontent, .quote, .comment_c_2, [id^="postcomment__"])
    img:not([class*="smile"], [src*="/smile/"]) {
    width: auto !important;
    height: auto !important;
    min-width: 0 !important;
    min-height: 0 !important;
    max-width: 100% !important;
    max-height: 75vh !important;
    object-fit: contain;
  }
  /* 正文折叠部分 */
  .collapse_btn {width:fit-content;border-top:0px;border-bottom:0px;background: #161616;border-radius: 7px;box-shadow: 0 0 3px 0px #454545}
  .collapse_content {width:fit-content;border-bottom: 0px;background: #161616;border-radius: 7px;box-shadow: 0 0 3px 0px #454545;}
  /* 正文隐藏签名 */
  .sigline , [id ^= "postsign"] {display: none !important;}
  /* 正文引用 */
  .quote {background:var(--backGround1) !important;border:0px; padding: 0.3em 0.3em}
  /* 楼中楼与引用用低对比底色、细竖线和小圆角 */
  .comment_c_1, .comment_c_2 {border: 0em !important;background:var(--backGround1) !important;}
  #m_posts td.comment_c_1 {
    background: transparent !important;
  }
  #m_posts td.comment_c_2,
  #m_posts .postcontent .quote {
    background: var(--backGround2) !important;
    border-inline-start: 2px solid var(--nga-quote-rule) !important;
    border-start-end-radius: 8px;
    border-end-end-radius: 8px;
  }

  /* 首页：以整个分区为单位，合并原站分开的标题和版面列表。 */
  body:has(#m_cate5) #minWidthSpacer {
    max-width: 100%;
  }
  #mc:has(#m_cate5) #m_nav .bbsinfo {
    color: var(--nga-secondary-text) !important;
  }
  #m_cate5 :is(#indexBlockLeft, #indexBlockRight) {
    container-type: inline-size;
  }
  #m_cate5 .indexblock:has(.contentBlock) {
    display: flow-root;
    margin-block: 12px;
    background: var(--nga-content-surface);
    border-radius: 12px;
  }
  #m_cate5 .catenew {
    border: 0;
    box-shadow: none !important;
    padding: 0;
    margin: 0;
  }
  #m_cate5 :is(.catenew, .contentBlock, .contentBlock .c) {
    background-color: transparent !important;
  }
  #m_cate5 .catenew .catetitle {
    box-sizing: border-box;
    height: auto !important;
    margin: 0;
    padding: 9px 16px !important;
    line-height: 1.5 !important;
    font-size: 16px !important;
    color: var(--hyperlink-hover) !important;
    background: var(--nga-sidebar-surface) !important;
    border: 0;
    border-bottom: 1px solid var(--nga-post-divider);
    border-radius: 12px 12px 0 0;
    text-shadow: none;
  }
  #m_cate5 #indexBlockfast .catetitle {
    background: var(--nga-accent-surface) !important;
  }
  #m_cate5 .contentBlock {
    padding: 8px;
  }
  #m_cate5 .catenew h3.catetitle {
    clear: both;
    font-size: 14px !important;
    padding: 7px 8px !important;
    color: var(--nga-secondary-text) !important;
    background: transparent !important;
    border-color: var(--nga-divider);
  }
  #m_cate5 .contentBlock .c {
    border-radius: 8px;
    box-sizing: border-box;
  }
  #m_cate5 .contentBlock .c .uitxt1 {
    color: var(--nga-reading-text) !important;
    font-size: 14px;
    white-space: normal !important;
    overflow-wrap: anywhere;
    text-decoration: none;
  }
  #m_cate5 .contentBlock .c .b {
    height: 36px;
    overflow: hidden;
    text-wrap: balance;
  }
  #m_cate5 .contentBlock .c p:not(:has(input)) {
    overflow: hidden;
    text-overflow: ellipsis;
    padding-left: 0;
  }
  #m_cate5 .contentBlock .c p {
    color: var(--nga-secondary-text) !important;
    font-size: 12px;
  }
  #m_cate5 .contentBlock .c:is(:hover, :focus-within) {
    background-color: var(--nga-odd-post-surface) !important;
  }
  #m_cate5 .contentBlock .c:is(:hover, :focus-within) .uitxt1 {
    color: var(--hyperlink-hover) !important;
  }
  @container (max-width: 519px) {
    #m_cate5 .contentBlock .c { width: 50% !important; }
  }
  @container (max-width: 349px) {
    #m_cate5 .contentBlock .c { width: 100% !important; }
  }
  @media (max-width: 959px) {
    #m_cate5 :is(#indexBlockLeft, #indexBlockRight) {
      width: 100% !important;
      float: none !important;
    }
  }

  /* 只调整搜索结果，普通版面也复用了 topicrows。 */
  #mc:has(#m_nav .nav_link[href*="key="]) {
    @media (max-width: 680px) {
      :is(#pagebtop, #pagebbtm) {
        max-width: 100%;
        overflow-x: auto;
      }
      #topicrows .topicrow {
        display: grid;
        grid-template-columns: 44px repeat(2, minmax(0, 1fr));
      }
      #topicrows .topicrow > .c1 {
        grid-row: 1 / 3;
        align-content: center;
      }
      #topicrows .topicrow > .c2 {
        grid-column: 2 / 4;
        padding: 10px 8px 4px;
        border-bottom: none !important;
        overflow-wrap: anywhere;
      }
      #topicrows .topicrow > :is(.c1,.c2,.c3,.c4) {
        width: auto;
        min-width: 0;
      }
      #topicrows .topicrow > :is(.c3,.c4) {
        padding: 0 8px 8px;
        text-align: left;
      }
    }
    #topicrows {
      border-collapse: separate;
      border-radius: 12px;
      border: none;
    }
    #topicrows .topicrow.row2 { background: var(--nga-odd-post-surface); }
    #topicrows .topicrow:is(:hover, :focus-within) { background: var(--nga-accent-surface); }
    #topicrows .topicrow > td { padding-block: 11px; }
    #topicrows > tbody:last-of-type .topicrow:last-child > td { border-bottom: none !important; }
    #topicrows .topicrow .replies {
      display: inline-block;
      min-width: 2em;
      padding: 2px 5px;
      font-size: 13px !important;
      line-height: 1.6;
      border-radius: 12px;
      background: var(--backGround3);
      color: var(--hyperlink) !important;
    }
    #topicrows .topicrow :is(.c3,.c4,.silver) {
      color: var(--nga-secondary-text) !important;
      line-height: 1.65;
    }
    #topicrows .c2 > span:has(> a[href*="key="]) {
      background: var(--nga-sidebar-surface) !important;
      border-radius: 6px !important;
    }
    :is(#pagebtop, #pagebbtm) a:hover {
      background: var(--nga-accent-surface) !important;
      border-radius: 1em;
    }
  }
  #m_nav .nav_link[data-nga-query]::after {
    content: "“" attr(data-nga-query) "”";
    margin-inline-start: 10px;
    color: var(--hyperlink-hover);
  }
  ::highlight(nga-search) {
    color: var(--hyperlink-hover);
    background-color: var(--nga-quote-rule);
  }

  /* 搜索页和子版面 */
  #indexblock, .catetitle, .contentBlock, .catenew .b2, .catenew .b3, .catenew .b4, .catenew {background-color: var(--backGround1) !important;}
  .catenew:not(:where(#m_cate5 *)) {border:0; box-shadow: 0 0 15px -3px black !important; padding:0;margin:8px 0 0 0;}
  #sub_forums {background-color: var(--backGround1) !important;border: 1px solid var(--backGround1) !important;}
  #m_threads #sub_forums {
    background: transparent !important;
    border: 0 !important;
    box-shadow: none !important;
  }
  #m_threads #sub_forums > .c {
    background-color: transparent !important;
  }
  .headline  {display: none !important;}  /* 隐藏首页图片 */

  /* 表格 */
  table , table td{border-color: #454545 !important;}

  /* 表情反色 */
  .smile_ac {filter:invert(0.5);}
        `
    );

    function readBoard(link) {
        const url = new URL(link.href);
        const id = url.searchParams.get('fid');
        const name = link.textContent.trim();
        if (url.origin === location.origin && url.pathname === '/thread.php'
            && /^-?[0-9]+$/.test(id) && name) {
            return { id, name };
        }
        return null;
    }

    function addBoardNavigation() {
        const main = document.getElementById('mc');
        const menuTrigger = document.querySelector('#m_nav .nav_root');
        if (!main || !menuTrigger) return;

        const breadcrumbs = [...document.querySelectorAll('#m_nav a[href*="fid="]')];
        const current = breadcrumbs.map(readBoard).filter(Boolean).at(-1);
        if (!current) return;

        const navigation = document.createElement('nav');
        navigation.className = 'nga-board-nav';
        navigation.setAttribute('aria-label', 'NGA 快捷导航');

        function addLink(parent, name, href) {
            const link = document.createElement('a');
            link.textContent = name;
            link.href = href;
            parent.append(link);
            return link;
        }

        const currentLink = addLink(navigation, current.name, '/thread.php?fid=' + current.id);
        currentLink.className = 'nga-current-board';
        if (location.pathname === '/thread.php') currentLink.setAttribute('aria-current', 'page');

        const boards = document.createElement('div');
        boards.setAttribute('role', 'group');
        boards.setAttribute('aria-label', '常用版面');
        navigation.append(boards);

        const divider = document.createElement('hr');
        divider.className = 'nga-nav-divider';
        navigation.append(divider);
        addLink(navigation, '论坛首页', '/');
        addLink(navigation, '收藏的主题', '/thread.php?favor=1');
        document.body.append(navigation);

        const leaf = 'a.hovernoline[title*="锁定"] + a[href*="thread.php?fid="]';
        let lastList = '';
        const dispatch = (type, bubbles) => menuTrigger.dispatchEvent(new MouseEvent(type, {
            bubbles,
            relatedTarget: document.body
        }));

        function closeInitialMenu() {
            if (!main.classList.contains('nga-loading-board-menu')) return;
            dispatch('mouseout', true);
            dispatch('mouseleave', false);
            main.classList.remove('nga-loading-board-menu');
        }

        function syncCommonBoards() {
            const menu = main.querySelector(':scope > div:has(> span > span > ' + leaf + ')');
            if (!menu) return false;

            const items = [...menu.querySelectorAll(':scope > span > span > a[href*="thread.php?fid="]')]
                .map(readBoard)
                .filter(Boolean);
            const list = JSON.stringify(items);
            if (list !== lastList) {
                lastList = list;
                boards.replaceChildren();
                for (const item of items) {
                    if (item.id !== current.id) {
                        addLink(boards, item.name, '/thread.php?fid=' + item.id);
                    }
                }
            }
            closeInitialMenu();
            return true;
        }

        new MutationObserver(syncCommonBoards).observe(main, { childList: true, subtree: true });
        if (!syncCommonBoards()) {
            main.classList.add('nga-loading-board-menu');
            dispatch('mouseover', true);
            if (!syncCommonBoards()) dispatch('mouseenter', false);
            window.setTimeout(closeInitialMenu, 1000);
        }
    }

    addBoardNavigation();

    // 原站用全角空格右移占位符，窄窗口会截掉提示文字。
    const searchInput = document.getElementById('menusearchinput');
    if (searchInput) searchInput.placeholder = searchInput.placeholder.trim();

    // 使用文字范围高亮，保留原始标题链接和 NGA 的分页行为。
    function showSearchQuery() {
        const link = document.querySelector('#m_nav .nav_link[href*="key="]');
        const query = link && new URL(link.href).searchParams.get('key')?.trim();
        if (!query) return;
        link.dataset.ngaQuery = query;
        if (!window.CSS?.highlights || !window.Highlight) return;
        const matches = new Highlight();
        const keyword = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
        for (const title of document.querySelectorAll('#topicrows a.topic')) {
            const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) {
                const node = walker.currentNode;
                for (const match of node.data.matchAll(keyword)) {
                    const range = new Range();
                    range.setStart(node, match.index);
                    range.setEnd(node, match.index + match[0].length);
                    matches.add(range);
                }
            }
        }
        CSS.highlights.set('nga-search', matches);
    }
    showSearchQuery();

    function movePostAuthors() {
        for (const author of document.querySelectorAll('#m_posts .postrow > .c1 > .posterinfo')) {
            const authorCell = author.parentElement;
            const post = authorCell.parentElement;
            const votes = post.querySelector(
                ':scope > .c2 > [id^="postcontentandsubject"] > div:first-child > .goodbad'
            );
            if (!votes) continue;

            author.classList.add('nga-inline-author');
            votes.before(author);
            authorCell.classList.add('nga-empty-author');
        }
    }

    function foldReplyImages() {
        // NGA 的懒加载附件和内部占位图都可能使用 about:blank。
        const images = document.querySelectorAll(
            '#m_posts :is(.quote, .comment_c_2, [id^="postcomment__"]) img'
        );
        for (const img of images) {
            if (img.closest('.nga-image-fold') || img.matches('[class*="smile"], [src*="/smile/"]')) continue;
            const source = img.dataset.srclazy || img.dataset.srcorg || img.getAttribute('src');
            if (!source || source === 'about:blank' || img.style.display === 'none') continue;

            const fold = document.createElement('details');
            fold.className = 'nga-image-fold';
            const label = document.createElement('summary');
            label.textContent = '展开图片';
            fold.addEventListener('toggle', () => {
                label.textContent = fold.open ? '收起图片' : '展开图片';
                if (fold.open && (!img.src || img.src === 'about:blank')) img.src = source;
            });
            const link = img.closest('a');
            const content = link && link.childElementCount === 1 && !link.textContent.trim() ? link : img;
            content.before(fold);
            fold.append(label, content);
        }
    }

    movePostAuthors();
    foldReplyImages();

    // 从列表打开帖子时，NGA 会在当前文档里异步创建或替换楼层容器。
    new MutationObserver(records => {
        if (records.some(({target, addedNodes}) => addedNodes.length && (
            target.closest('#m_nav, #m_threads') || [...addedNodes].some(node =>
                node instanceof Element && (node.matches('#m_nav, #m_threads') || node.querySelector('#m_nav, #m_threads'))
            )
        ))) showSearchQuery();
        const addedPosts = records.some(({ target, addedNodes }) => addedNodes.length > 0 && (
            target.closest('#m_posts') || [...addedNodes].some(node =>
                node instanceof Element && (node.id === 'm_posts' || node.querySelector('#m_posts'))
            )
        ));
        if (addedPosts) {
            movePostAuthors();
            foldReplyImages();
        }
    }).observe(document.body, { childList: true, subtree: true });
})();
