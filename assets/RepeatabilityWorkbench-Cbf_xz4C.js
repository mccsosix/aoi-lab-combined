import{r as p,j as o}from"./index-UrqRS20s.js";const h=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>AOI LAB - 重复性分析 V1.6</title>
<style>
  :root{
    --navy:#072F50;
    --ink:#08304F;
    --cream:#FFF9E8;
    --paper:#FFFAEA;
    --cyan:#24D4D3;
    --cyan-soft:#9CE7DF;
    --surface:#FFFDF6;
    --border-soft:#BFD0D8;
    --shadow-card:5px 5px 0 #D8ECE8;
    --control-h:44px;
    --section-gap:40px;
    --cyan-soft-2:#E7F8F6;
    --orange:#FF9D2E;
    --orange-soft:#FFD9A8;
    --green:#8CD26A;
    --yellow:#F4D35E;
    --red:#F26B5E;
    --line:#0B3A5B;
    --muted:#5A7489;
    --shadow-cyan:6px 6px 0 #24D4D3;
    --shadow-paper:8px 8px 0 #24D4D3;
    --shadow-orange:4px 4px 0 #0B3A5B;
  }

  *{box-sizing:border-box}
  html,body{height:100%}
  body{
    margin:0;
    color:var(--ink);
    font-family: system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
    background-color:var(--navy);
    background-image:
      linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px);
    background-size: 32px 32px;
  }

  .topbar{
    max-width: 1440px;
    margin: 0 auto;
    padding: 18px 22px 6px;
    display:flex;
    align-items:center;
    justify-content:space-between;
    color:#fff;
  }

  .brand-wrap{
    display:flex; align-items:center; gap:12px; min-height:76px;
  }
  .brand{
    display:flex; align-items:center; gap:14px; color:var(--cyan);
  }
  .brand-icon{
    width:48px;height:48px;border:3px solid var(--cyan); border-radius:4px;
    display:grid;place-items:center; font-size:22px; font-weight:900;
  }
  .brand-text strong{
    display:block; font-size:24px; line-height:1; letter-spacing:.5px;
  }
  .brand-text span{
    display:block; font-size:11px; letter-spacing:1.8px; margin-top:4px; opacity:.9;
  }
  .crumb{
    color:#fff;
    font-size:16px;
    font-weight:800;
    letter-spacing:.5px;
  }
  .toolbar{
    display:flex; gap:10px; align-items:center;
  }
  .tool-btn{
    color:#fff;
    border:2px solid rgba(255,255,255,.6);
    padding:10px 14px;
    min-width:48px;
    background:rgba(255,255,255,.04);
    font-weight:700;
  }
  .tool-btn.primary{
    background:var(--orange);
    color:var(--ink);
    border-color:var(--orange);
  }

  .page{
    max-width: 1440px;
    margin: 8px auto 42px;
    background: var(--paper);
    border: 3px solid var(--line);
    box-shadow: var(--shadow-paper);
    padding:32px;
  }

  .page-header{
    display:flex;
    justify-content:space-between;
    gap:18px;
    align-items:flex-start;
    border-bottom:2px solid #BFD0D8;
    padding-bottom:24px;
    margin-bottom:24px;
  }
  .page-title{
    display:flex; gap:14px; align-items:flex-start;
  }
  .page-no{
    width:54px;height:54px;background:var(--ink);color:#fff;
    display:grid;place-items:center;font-weight:900;font-size:28px;
    border:3px solid var(--ink); box-shadow:4px 4px 0 var(--cyan);
  }
  .page-title h1{
    margin:0; font-size:52px; line-height:1; font-weight:900;
  }
  .page-title p{
    margin:8px 0 0; font-size:16px; color:var(--muted); font-weight:700;
  }
  .back-btn{
    border:2px solid var(--ink); padding:12px 16px; font-weight:800; background:#fff;
  }

  .project-strip{
    border:2px solid #BFD0D8;
    padding:16px 20px;
    display:grid;
    grid-template-columns: 1.3fr 1fr 1fr 1fr;
    gap:0;
    margin-bottom:24px;
    background:#fffef6;
  }
  .strip-item{
    padding:8px 20px;
    border-right:2px solid #D4DFE4;
    min-height:72px;
    display:flex; gap:14px; align-items:center;
  }
  .strip-item:last-child{border-right:none}
  .strip-icon{
    width:54px;height:54px;border:2px solid var(--ink); display:grid; place-items:center;
    font-size:20px; font-weight:900; background:#fff;
  }
  .strip-label{font-size:13px; color:var(--muted); font-weight:800; letter-spacing:.5px}
  .strip-value{font-size:18px; font-weight:900; margin-top:4px}
  .strip-sub{font-size:13px; color:var(--muted); margin-top:6px}

  .tabs{
    display:grid;
    grid-template-columns: repeat(5, 1fr);
    border:2px solid #BFD0D8;
    margin-bottom:var(--section-gap);
    background:#fffef8;
  }
  .tab{
    position:relative;
    padding:16px 18px;
    background:transparent;
    border:none;
    border-right:2px solid #D4DFE4;
    text-align:left;
    cursor:pointer;
    font-weight:800;
    color:var(--muted);
    display:flex; align-items:center; gap:12px; min-height:76px;
  }
  .tab:last-child{border-right:none}
  .tab-no{
    width:36px;height:36px; display:grid; place-items:center;
    border:2px solid #BFD0D8; color:#7D8D98; font-weight:900;
    background:#F5F3EA;
  }
  .tab.active{
    color:var(--ink);
    background:#fff;
  }
  .tab.active .tab-no{
    background:var(--cyan);
    color:var(--ink);
    border-color:var(--ink);
    box-shadow:3px 3px 0 var(--ink);
  }
  .tab.active::after{
    content:"";
    position:absolute; left:0; right:0; bottom:0;
    height:4px; background:var(--cyan);
  }
  .tab small{
    display:block; font-size:12px; font-weight:700; color:var(--muted); margin-top:3px;
  }
  .tab-title{font-size:19px; font-weight:900}

  .panel{display:none}
  .panel.active{display:block}

  .section-title{
    display:flex; align-items:center; gap:14px;
    margin:0 0 24px;
  }
  .section-title h2{
    margin:0; font-size:24px; font-weight:900;
  }
  .section-title .line{
    flex:1; height:2px; background:#CEDCE2;
  }

  .overview-grid{
    display:grid;
    grid-template-columns:minmax(0,2fr) minmax(320px,1fr);
    gap:24px;
  }
  .card{
    border:2px solid #C7D7DE;
    background:var(--surface);
    padding:24px;
  }
  .card.soft{
    background:var(--cyan-soft-2);
  }
  .overview-hero{
    border:2px solid var(--ink);
    background:var(--surface);
    box-shadow:6px 6px 0 var(--cyan);
    padding:20px 24px;
    display:grid;
    grid-template-columns: 1fr auto;
    gap:20px;
    align-items:center;
    margin-bottom:16px;
  }
  .overview-hero-copy{min-width:0}
  .overview-hero-copy .status-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .overview-hero-copy .verdict{font-size:17px;font-weight:800;line-height:1.5;margin-top:10px;color:var(--ink)}
  .overview-hero-max{text-align:right;border-left:2px dashed #D4DFE4;padding-left:24px;min-width:190px}
  .overview-hero-max .label{font-size:12px;font-weight:900;color:var(--muted);letter-spacing:.5px}
  .overview-hero-max .value{font-size:52px;line-height:1;font-weight:900;color:#D87A16;margin-top:6px}
  .overview-hero-max .sub{font-size:13px;color:var(--muted);font-weight:800;margin-top:8px;line-height:1.4}
  @media (max-width:760px){.overview-hero{grid-template-columns:1fr}.overview-hero-max{text-align:left;border-left:none;border-top:2px dashed #D4DFE4;padding-left:0;padding-top:14px}}

  .summary-row{
    margin-top:16px;
    display:grid;
    grid-template-columns: repeat(3,1fr);
    border:2px solid #C7D7DE;
    background:#fff;
  }
  .summary-cell{
    padding:18px 22px; text-align:center; border-right:2px solid #DDE6EA;
  }
  .summary-cell:last-child{border-right:none}
  .summary-cell .k{font-size:18px; font-weight:900; margin-bottom:8px}
  .summary-cell .v{font-size:56px; line-height:1; font-weight:900}
  .summary-cell.ok .v{color:#169AA0}
  .summary-cell.warn .v{color:#E5971A}
  .summary-cell.bad .v{color:#D94436}

  .anomaly-list{
    margin-top:16px;
    border:2px solid #C7D7DE; background:#fff; padding:8px 18px;
  }
  .anomaly-head{
    display:flex; align-items:center; gap:10px; font-size:17px; font-weight:900; color:var(--muted);
    margin:8px 0 14px;
  }
  .anomaly-item{
    display:grid;
    grid-template-columns: 60px 1fr 120px 260px;
    align-items:center;
    gap:14px;
    padding:14px 8px;
    border-top:2px dashed #DBE6EA;
  }
  .anomaly-item:first-of-type{border-top:none}
  .rank{
    width:38px;height:38px; display:grid; place-items:center; font-weight:900; color:var(--ink);
    background:var(--orange); border:2px solid var(--orange); 
  }
  .rank.secondary{background:#F7C24A}
  .rank.third{background:#F3D8A4}
  .item-name{font-size:34px; font-weight:900}
  .item-sub{font-size:14px; color:var(--muted); font-weight:700}
  .item-value{font-size:36px; font-weight:900; color:#E07B19; text-align:right}
  .bar{
    height:14px; background:#F1F4F0; border:2px solid #E3E8E1; position:relative;
  }
  .bar > span{
    position:absolute; left:0; top:0; bottom:0; background:var(--orange);
  }

  .hero-actions{
    margin-top:18px; display:flex; align-items:center; gap:18px;
  }
  .btn{
    border:2px solid var(--ink);
    background:#fff;
    padding:16px 26px;
    font-weight:900; font-size:18px; cursor:pointer;
  }
  .btn.primary{
    background:var(--orange); box-shadow:var(--shadow-orange);
  }
  .btn.cyan{
    background:var(--cyan-soft);
  }
  .text-link{
    color:var(--ink); font-weight:800; text-decoration:none;
  }

  .assistant-box h3{
    margin:0 0 24px; font-size:22px; font-weight:900; display:flex; align-items:center; gap:10px;
  }
  .assistant-box ul{
    list-style:none; padding:0; margin:0;
  }
  .assistant-box li{
    display:flex; gap:12px; margin:0 0 18px; line-height:1.55; font-size:17px; font-weight:700;
  }
  .assistant-box .icon{
    color:#169AA0; font-weight:900; font-size:24px; flex:0 0 auto;
  }
  .mini-preview{
    margin-top:18px; border:2px dashed #C7D7DE; background:#F7FBFA; padding:14px;
  }
  .mini-grid{
    display:grid; grid-template-columns: repeat(8,1fr); gap:4px; margin-top:10px;
  }
  .mini-grid span{
    display:block; height:22px; background:#EDEDED;
  }
  .mini-grid span.g{background:#D2F2D2}
  .mini-grid span.y{background:#F8E7A0}
  .mini-grid span.r{background:#F5B2AB}
  .mini-grid span.c{background:#DDEEEE}

  .filter-row{
    display:grid; grid-template-columns: repeat(6,1fr);
    gap:16px; margin-bottom:24px;
  }
  .field label{
    display:block; font-size:13px; font-weight:900; color:var(--muted); margin-bottom:6px;
  }
  .field select, .field input, .field textarea{
    width:100%; min-height:var(--control-h); height:var(--control-h); border:2px solid var(--ink); background:var(--surface);
    padding:0 12px; font-weight:800; color:var(--ink);
  }
  .field textarea{
    height:108px; min-height:108px; padding:10px 12px; resize:vertical;
  }

  .two-col{
    display:grid; grid-template-columns: 1.7fr .95fr; gap:22px;
  }

  .heatmap-card{
    border:2px solid var(--border-soft); background:var(--surface); padding:20px;
  }
  .heatmap-head{
    display:flex; justify-content:space-between; align-items:flex-end; gap:16px; margin-bottom:12px;
  }
  .heatmap-title{
    font-size:19px; font-weight:900;
  }
  .legend{
    display:flex; gap:16px; flex-wrap:wrap; color:var(--muted); font-weight:800; font-size:13px;
  }
  .legend i{
    display:inline-block; width:18px; height:18px; margin-right:6px; vertical-align:middle; border:2px solid #D4D4D4;
  }

  table{
    width:100%; border-collapse:collapse;
  }
  .heatmap-table th, .heatmap-table td{
    border:1px solid #D7E2E8; padding:10px 8px; text-align:center; font-weight:800;
    font-size:14px;
  }
  .heatmap-table th:first-child, .heatmap-table td:first-child{
    background:#FAF9F4; min-width:110px;
  }
  .g{background:#E7F8F6}
  .y{background:#FFF1DD}
  .r{background:#FFF0EE}
  .n{background:#EDEDED}

  .simple-list{
    border:2px solid #C7D7DE; background:#fff; padding:0;
  }
  .simple-list h3{
    font-size:19px; font-weight:900; margin:0; padding:16px 18px; border-bottom:2px solid #DCE5E8;
    background:#FCFCF8;
  }
  .simple-row{
    display:grid; grid-template-columns: 42px 1fr 88px; gap:14px; align-items:center;
    padding:14px 18px; border-top:1px dashed #DCE5E8;
  }
  .simple-row:first-of-type{border-top:none}
  .simple-row .num{
    width:28px;height:28px;background:var(--orange); display:grid; place-items:center; font-size:13px; font-weight:900;
  }
  .simple-row .name{font-weight:900}
  .simple-row .meta{font-size:13px; color:var(--muted); font-weight:700; margin-top:4px}
  .simple-row .val{text-align:right; font-weight:900; font-size:24px; color:#D65B2F}

  .metric-strip{
    display:grid; grid-template-columns: repeat(6,1fr); gap:0;
    border:2px solid #C7D7DE; background:#fff; margin-bottom:24px;
  }
  .metric{
    padding:14px 10px; border-right:2px solid #DCE6EA; text-align:center;
  }
  .metric:last-child{border-right:none}
  .metric .m-k{font-size:13px; color:var(--muted); font-weight:900}
  .metric .m-v{font-size:28px; font-weight:900; margin-top:6px}
  .metric.bad .m-v{color:#D94436}

  .diag-layout{
    display:grid; grid-template-columns:minmax(0,1.55fr) minmax(360px,.85fr); gap:24px; align-items:start;
  }
  .panel-box{
    border:2px solid var(--border-soft); background:var(--surface); padding:24px;
  }
  .panel-box h3{
    margin:0 0 12px; font-size:18px; font-weight:900;
  }
  .diag-chart-card,.diag-result-card{min-width:0}
  .diag-chart-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px}
  .diag-chart-head h3{margin:0}
  .diag-chart-hint{font-size:12px;color:var(--muted);font-weight:800;white-space:nowrap}
  .trend-chart-shell{position:relative;min-width:0}
  .trend-chart-shell svg{display:block;width:100%;height:auto;min-height:320px}
  .trend-point{cursor:crosshair;outline:none}
  .trend-point:focus{stroke:var(--ink);stroke-width:3}
  .trend-point.active{r:7;stroke:var(--ink);stroke-width:3}
  .trend-hover-guide{opacity:0;pointer-events:none;stroke:#7B98A8;stroke-width:1.5;stroke-dasharray:4 4}
  .trend-hover-guide.show{opacity:1}
  .trend-tooltip{position:absolute;z-index:5;min-width:178px;padding:11px 12px;background:var(--ink);color:#fff;border:2px solid var(--ink);box-shadow:4px 4px 0 var(--cyan);font-size:12px;font-weight:800;line-height:1.45;pointer-events:none;opacity:0;transform:translateY(-100%)}
  .trend-tooltip.show{opacity:1}
  .trend-tooltip .tt-title{font-size:14px;font-weight:900;margin-bottom:6px;color:#fff}
  .trend-tooltip .tt-row{display:grid;grid-template-columns:58px 1fr;gap:10px;margin-top:3px}
  .trend-tooltip .tt-row b{text-align:right;color:#fff;font-family:ui-monospace,SFMono-Regular,Consolas,monospace}
  .trend-tooltip .tt-accent{color:var(--orange)!important}
  .trend-run-wrap{margin-top:10px;overflow-x:auto;max-width:100%}
  .trend-run-table{width:100%;border-collapse:collapse;min-width:620px}
  .trend-run-table th,.trend-run-table td{border:1px solid #D8E2E7;padding:8px 7px;text-align:center;font-size:12px;font-weight:800;white-space:nowrap}
  .trend-run-table th:first-child,.trend-run-table td:first-child{background:#FAF9F4;position:sticky;left:0;z-index:1;text-align:left}
  .trend-run-table [data-run-cell].active{background:var(--cyan-soft-2);outline:2px solid var(--cyan);outline-offset:-2px}
  .trend-legend{display:flex;gap:18px;flex-wrap:wrap;align-items:center;margin-top:12px;padding-top:10px;border-top:1px dashed #CBDDE3;font-size:12px;color:var(--muted);font-weight:800}
  .trend-legend span{display:flex;align-items:center;gap:7px}
  .legend-line{display:inline-block;width:28px;height:0;border-top:3px solid #0B6F8B}
  .legend-line.avg{border-top-color:var(--cyan)}
  .legend-line.sigma{border-top:2px dashed var(--orange)}
  .experience-panel{margin-top:18px}
  .experience-panel-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:14px}
  .experience-panel-head h3{margin:0}
  .experience-meta{font-size:12px;color:var(--muted);font-weight:800;line-height:1.5;text-align:right}
  .experience-grid{display:grid;grid-template-columns:minmax(220px,.8fr) minmax(320px,1.6fr) minmax(190px,.62fr);gap:16px;align-items:end}
  .experience-panel .field textarea{height:92px}
  .experience-buttons{display:grid;grid-template-columns:1fr;gap:10px}
  .experience-buttons .btn{width:100%;min-height:48px;padding:12px 16px;font-size:15px}
  .experience-footnote{margin-top:10px;padding-top:10px;border-top:1px dashed #CBDDE3}

  .chart-wrap{
    display:grid; grid-template-columns: 1fr 220px; gap:18px;
  }
  .spec-table td,.spec-table th{
    border:1px solid #D8E2E7; padding:10px 8px; text-align:center; font-weight:800; font-size:14px;
  }
  .diag-title{
    display:flex; justify-content:space-between; gap:14px; align-items:center; margin-bottom:14px;
  }
  .diag-badge{
    border:2px solid #F2B16F; color:#D87618; background:#FFF0DF;
    font-weight:900; padding:6px 12px;
  }
  .reason-list, .check-list{
    margin:10px 0 0 20px; padding:0;
  }
  .reason-list li, .check-list li{
    margin-bottom:8px; font-weight:700; line-height:1.45;
  }

  .compare-grid{
    display:grid; grid-template-columns:minmax(0,1.45fr) minmax(320px,.75fr); gap:24px; align-items:start;
  }
  .empty-state{
    border:2px dashed #C7D7DE; background:#FCFCF8; padding:34px 26px; text-align:center;
  }
  .empty-state .big{
    font-size:30px; font-weight:900; margin-bottom:10px;
  }
  .empty-state p{
    font-size:16px; color:var(--muted); font-weight:700; margin:0 auto 18px; max-width:640px;
  }
  .before-after-head{
    display:grid; grid-template-columns: 1fr 48px 1fr 160px; gap:18px; align-items:center;
  }
  .ba-card{
    border:2px solid #C7D7DE; background:#fff; padding:20px; text-align:center;
  }
  .ba-card .t1{font-size:18px; font-weight:900; color:var(--muted)}
  .ba-card .t2{font-size:54px; font-weight:900; margin-top:10px; line-height:1}
  .ba-card .t3{font-size:15px; color:var(--muted); font-weight:800; margin-top:8px}
  .arrow-big{
    font-size:40px; font-weight:900; text-align:center; color:var(--ink);
  }
  .badge-improve{
    border:2px solid #A9DCD6; background:#E7FAF8; color:#148F85; font-weight:900;
    padding:28px 14px; text-align:center; font-size:28px; height:100%;
    display:grid; place-items:center;
  }

  .delta-table th,.delta-table td{
    border:1px solid #D8E2E7; padding:10px 12px; font-size:14px; font-weight:800; text-align:left;
  }
  .delta-table th{background:#FAF9F4}
  .delta-good{color:#148F85}
  .delta-bad{color:#D94436}

  .checks-grid{
    display:grid; grid-template-columns: 1.1fr .9fr; gap:22px;
  }
  .issue-list{
    margin:0; padding:0; list-style:none;
  }
  .issue-list li{
    display:flex; justify-content:space-between; gap:10px; align-items:center;
    padding:14px 0; border-top:1px dashed #DCE5E8; font-weight:800;
  }
  .issue-list li:first-child{border-top:none}
  .issue-badge{
    min-width:34px; height:34px; display:grid; place-items:center;
    background:#FFF1DD; color:#D87A16; font-weight:900; border:2px solid #F4C27B;
  }
  .status-good{
    color:#148F85; font-weight:900;
  }
  .experience-actions{
    display:flex; gap:12px; flex-wrap:wrap; margin-top:16px;
  }

  .footer-strip{
    margin-top:26px; padding-top:16px; border-top:2px solid #D2E0E6;
    display:flex; justify-content:space-between; align-items:center; gap:14px;
    font-size:15px; font-weight:800; color:#fff;
  }
  .footer-inner{
    max-width:1440px; margin:0 auto; padding:0 6px; display:flex; justify-content:space-between; align-items:center; width:100%;
  }
  .footer-note{
    color:#fff; display:flex; gap:14px; align-items:center;
  }
  .footer-note span{opacity:.9}
  .dot{
    width:18px;height:18px;border-radius:999px;background:#7AC943; display:inline-block;
  }
  .footer-btn{
    border:2px solid rgba(255,255,255,.7); color:#fff; padding:10px 16px; font-weight:900;
  }

  @media (max-width:1100px){
    .project-strip{grid-template-columns:1fr 1fr}
    .overview-grid,.two-col,.diag-layout,.compare-grid,.checks-grid{grid-template-columns:1fr}
    .experience-grid{grid-template-columns:1fr 1fr}.experience-buttons{grid-column:1 / -1;grid-template-columns:1fr 1fr}
    .summary-row,.metric-strip{grid-template-columns:repeat(2,1fr)}
    .filter-row{grid-template-columns:repeat(3,1fr)}
    .tabs{grid-template-columns:1fr}
    .tab{border-right:none; border-bottom:2px solid #D4DFE4}
  }
  @media (max-width: 760px){
    .page-title h1{font-size:34px}
    .experience-grid,.experience-buttons{grid-template-columns:1fr}.experience-buttons{grid-column:auto}.experience-panel-head{display:block}.experience-meta{text-align:left;margin-top:8px}.diag-chart-hint{white-space:normal}
    .project-strip{grid-template-columns:1fr}
    .summary-row,.metric-strip{grid-template-columns:1fr}
    .filter-row{grid-template-columns:1fr}
    .anomaly-item{grid-template-columns:42px 1fr}
    .item-value,.bar{grid-column:2}
  }

.hidden{display:none!important}.drop-compact{border:2px dashed #9FB6C2;background:#fff;padding:14px;min-height:72px;display:flex;align-items:center;justify-content:space-between;gap:14px}.drop-compact.drag{background:var(--cyan-soft-2);border-color:var(--cyan)}.drop-title{font-size:16px;font-weight:900}.drop-sub{font-size:12px;color:var(--muted);font-weight:700;margin-top:4px}.mini-btn{border:2px solid var(--ink);background:var(--cyan);padding:8px 14px;min-height:var(--control-h);font-weight:900;cursor:pointer}.mini-btn.orange{background:var(--orange)}.mini-btn.ghost{background:#fff}.status-text{font-weight:900}.status-text.accepted{color:#148F85}.status-text.conditional{color:#D87A16}.status-text.rejected{color:#D94436}.status-text.pending{color:#7A5B11}.empty-main{border:2px dashed #B9CCD5;background:#fff;padding:44px 26px;text-align:center}.empty-main h3{font-size:30px;margin:0 0 10px}.empty-main p{color:var(--muted);font-weight:700;max-width:720px;margin:0 auto 18px;line-height:1.6}.issue-line{display:grid;grid-template-columns:42px 1fr auto;gap:12px;align-items:center;padding:13px 0;border-top:1px dashed #D9E4E8}.issue-line:first-child{border-top:none}.issue-kind{font-size:12px;color:var(--muted);font-weight:800}.rule-row{display:grid;grid-template-columns:1fr 160px;gap:12px;align-items:center;margin-bottom:10px}.rule-row input{height:var(--control-h);border:2px solid var(--ink);background:var(--surface);padding:0 10px;font-weight:800}.toast{position:sticky;bottom:14px;margin:14px auto 0;max-width:620px;background:var(--ink);color:#fff;padding:13px 18px;border:2px solid #fff;box-shadow:4px 4px 0 var(--cyan);font-weight:800;z-index:20}.heat-scroll{overflow-x:auto}.heat-cell{cursor:pointer}.heat-cell.selected{outline:3px solid var(--ink);outline-offset:-3px}.small-note{font-size:12px;color:var(--muted);font-weight:700;line-height:1.5}.project-select{width:100%;height:var(--control-h);border:2px solid var(--ink);background:var(--surface);padding:0 10px;font-weight:900;color:var(--ink)}.project-actions{display:flex;gap:8px;margin-top:8px}.compact-actions{display:flex;gap:10px;flex-wrap:wrap}.record-list{max-height:240px;overflow:auto;border:2px solid #DCE5E8;margin-top:12px}.record-row{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:10px 12px;border-top:1px dashed #DCE5E8}.record-row:first-child{border-top:none}.raw-table-wrap{overflow:auto;max-height:340px}.raw-table th,.raw-table td{border:1px solid #D8E2E7;padding:8px 10px;font-size:12px;white-space:nowrap}.raw-table th{background:#FAF9F4;position:sticky;top:0}.notice{border:2px solid #F0C477;background:#FFF4DD;padding:12px 14px;font-weight:800;line-height:1.5}.diagnosis-evidence{margin:10px 0 0 18px;padding:0}.diagnosis-evidence li{margin-bottom:8px;line-height:1.5;font-weight:700}.cause-chip{display:inline-block;border:2px solid #C7D7DE;padding:7px 10px;margin:4px 6px 4px 0;background:#fff;font-weight:800}.compare-empty{padding:30px;border:2px dashed #B9CCD5;background:#fff;text-align:center}.linklike{background:none;border:none;color:var(--ink);font-weight:900;text-decoration:underline;cursor:pointer;padding:0}


  /* V1.1: real-data density refinements */
  .project-strip.v11-strip{grid-template-columns:2.35fr .85fr;padding:12px 16px}
  .v11-strip .strip-item{min-width:0;padding:10px 18px}
  .v11-strip .file-block{justify-content:space-between;align-items:center;gap:22px}
  .v11-strip .file-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;font-size:20px}
  .v11-strip .file-pick{flex:0 0 auto;background:var(--cyan)}
  .v11-strip .file-actions{display:flex;gap:10px;align-items:center;flex:0 0 auto}
  .v11-strip .status-block{justify-content:center}

  .overview-status-pill{border:2px solid #E0B46E;background:#FFF1DD;color:#C66E11;padding:7px 12px;font-weight:900}
  .risk-box h3{margin:0 0 16px;font-size:22px;font-weight:900}
  .risk-finding{border-top:2px dashed #C9DBE1;padding:15px 0;display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:start}
  .risk-finding:first-of-type{border-top:none}.risk-finding .mark{font-size:22px;font-weight:900;color:#1599A4}
  .risk-finding strong{display:block;font-size:16px;margin-bottom:5px}.risk-finding span{font-size:14px;line-height:1.5;color:var(--muted);font-weight:750}
  .overview-grid{align-items:start}
  .risk-box{padding:20px}
  .risk-section{padding:16px 0;border-bottom:2px dashed #C9DBE1}.risk-section:last-child{border-bottom:none;padding-bottom:0}.risk-section-title{font-size:15px;font-weight:900;margin-bottom:10px}
  .risk-dist-row{display:grid;grid-template-columns:82px 1fr 44px;gap:10px;align-items:center;margin-top:9px;font-size:13px;font-weight:900}.risk-dist-track{height:12px;border:1px solid #D6E0E4;background:#F1F4F0;position:relative}.risk-dist-fill{height:100%;background:var(--cyan)}.risk-dist-row.attention .risk-dist-fill,.risk-dist-row.critical .risk-dist-fill{background:var(--orange)}.risk-dist-row.rejected .risk-dist-fill{background:var(--red)}.risk-dist-count{text-align:right}
  .risk-location-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.risk-location-card{border:2px solid #C7D7DE;background:#fff;padding:12px}.risk-location-card .k{font-size:11px;color:var(--muted);font-weight:900}.risk-location-card .v{font-size:18px;font-weight:900;margin-top:5px}.risk-location-card .s{font-size:12px;color:var(--muted);font-weight:800;margin-top:4px;line-height:1.4}
  .risk-next{border:2px solid #A9DCD6;background:#fff;padding:12px 14px}.risk-next strong{display:block;font-size:17px}.risk-next span{display:block;font-size:13px;color:var(--muted);font-weight:800;line-height:1.45;margin-top:5px}.risk-next .mini-btn{margin-top:10px}
  .overview-validation{display:flex;justify-content:space-between;gap:12px;align-items:center;border:2px solid #A9DCD6;background:#E7FAF8;padding:10px 12px;margin-bottom:14px}.overview-validation.warn{border-color:#F0C477;background:#FFF4DD}.overview-validation.bad{border-color:#E59B92;background:#FFF0EE}.overview-validation-copy{font-size:13px;font-weight:900;line-height:1.45}.overview-validation-copy span{color:var(--muted);font-weight:800;margin-left:6px}.overview-validation.warn .overview-validation-copy{color:#9A5D13}.overview-validation.bad .overview-validation-copy{color:#B34135}
  .overview-validation-details{margin-top:18px;border:2px solid #C7D7DE;background:#fff;padding:18px}.overview-validation-details h3{margin:0 0 24px;font-size:20px}.overview-validation-details .validation-mismatch{box-shadow:none}
  @media (max-width:900px){.risk-location-grid{grid-template-columns:1fr}.overview-validation{align-items:flex-start;flex-direction:column}.risk-dist-row{grid-template-columns:74px 1fr 38px}}
  .overview-grid .anomaly-item{grid-template-columns:48px 1fr 110px 180px;padding:11px 6px}.overview-grid .item-name{font-size:24px}.overview-grid .item-value{font-size:26px}

  .filter-row{grid-template-columns:repeat(5,1fr)}.locate-stack{display:block}.locate-anomaly{margin-top:18px}
  .locate-anomaly .simple-row{grid-template-columns:42px 1.1fr 1.5fr 100px;cursor:pointer}.locate-anomaly .simple-row .context{font-size:13px;color:var(--muted);font-weight:750}
  .heat-scroll{max-width:100%;overflow-x:auto;position:relative}.heatmap-table thead th{position:sticky;top:0;z-index:3;background:#FAF9F4}
  .heatmap-table th:first-child,.heatmap-table td:first-child{position:sticky;left:0;z-index:2;background:#FAF9F4;box-shadow:2px 0 0 #D7E2E8}.heatmap-table thead th:first-child{z-index:4}

  .validation-summary{display:grid;grid-template-columns:repeat(3,1fr);border:2px solid #C7D7DE;background:#fff;margin:0 0 16px}
  .validation-summary-cell{padding:14px 16px;border-right:2px solid #DCE6EA;min-width:0}.validation-summary-cell:last-child{border-right:none}
  .validation-summary-cell .k{font-size:12px;color:var(--muted);font-weight:900;margin-bottom:6px}.validation-summary-cell .v{font-size:20px;font-weight:900;line-height:1.25}
  .validation-summary-cell.good .v{color:#148F85}.validation-summary-cell.warn .v{color:#D87A16}.validation-summary-cell.bad .v{color:#D94436}
  .validation-callout{border:2px solid #F0C477;background:#FFF4DD;padding:14px 16px;margin-bottom:14px;line-height:1.55}.validation-callout strong{display:block;font-size:18px;margin-bottom:4px}.validation-callout .small-note{color:#7D5C1A}
  .validation-good{border:2px solid #A9DCD6;background:#E7FAF8;padding:12px 14px;font-weight:900;color:#148F85;margin-bottom:14px}
  .validation-group-title{font-size:16px;font-weight:900;margin:18px 0 8px}
  .validation-mismatch{border:2px solid #D5E0E5;background:#fff;margin-top:10px}
  .validation-mismatch-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;padding:13px 14px;border-bottom:1px dashed #D5E0E5;background:#FCFCF8}
  .validation-mismatch-head strong{font-size:16px}.validation-mismatch-meta{font-size:12px;color:var(--muted);font-weight:800;margin-top:4px}
  .validation-mismatch-body{padding:12px 14px}
  .validation-compare-row{display:grid;grid-template-columns:110px 1fr 1fr;gap:10px;padding:7px 0;border-top:1px dashed #E1E8EB;font-size:13px;font-weight:800;align-items:center}.validation-compare-row:first-child{border-top:none}
  .validation-compare-row .metric-name{color:var(--muted)}.validation-compare-row .excel-value{color:#B56D14}.validation-compare-row .local-value{color:#148F85}
  .formula-code{display:block;margin-top:8px;padding:8px 10px;border:1px solid #D8E2E7;background:#F7F9F8;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:12px;overflow-wrap:anywhere;color:var(--ink)}
  .formula-warning{margin-top:8px;font-size:12px;color:#B65D1B;font-weight:900;line-height:1.5}
  .tolerance-editor{border-top:2px dashed #C9DBE1;margin-top:18px;padding-top:16px}.tolerance-editor .rule-row{margin-top:10px}
  .structure-issues{margin-top:12px}
  @media (max-width:900px){.validation-summary{grid-template-columns:1fr}.validation-summary-cell{border-right:none;border-bottom:2px solid #DCE6EA}.validation-summary-cell:last-child{border-bottom:none}.validation-compare-row{grid-template-columns:90px 1fr}.validation-compare-row .local-value{grid-column:2}}


  /* V1.4: record center */
  .record-center-tabs{display:flex;gap:0;border:2px solid #BFD0D8;background:#fffef8;margin-bottom:16px}
  .record-center-tab{min-height:var(--control-h);padding:10px 18px;border:0;border-right:2px solid #D4DFE4;background:#fffef8;color:var(--muted);font-weight:900;cursor:pointer}
  .record-center-tab:last-child{border-right:none}.record-center-tab.active{background:var(--cyan-soft-2);color:var(--ink);box-shadow:inset 0 -4px 0 var(--cyan)}
  .record-toolbar{display:flex;justify-content:space-between;gap:16px;align-items:center;margin-bottom:14px;flex-wrap:wrap}
  .record-scope{display:flex;gap:8px;flex-wrap:wrap}.record-scope button{border:2px solid var(--ink);background:var(--surface);padding:8px 14px;font-weight:900;color:var(--ink);cursor:pointer;min-height:var(--control-h)}.record-scope button.active{background:var(--cyan-soft);border-color:var(--ink);box-shadow:3px 3px 0 var(--ink)}
  .record-save-box{border:2px solid #C7D7DE;background:#fff;padding:16px;margin-bottom:18px}.record-save-head{display:flex;justify-content:space-between;gap:14px;align-items:flex-start;margin-bottom:12px}.record-save-head h3{margin:0}.record-save-grid{display:grid;grid-template-columns:minmax(260px,1fr) auto;gap:14px;align-items:end}.record-save-actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.record-save-actions .btn{padding:10px 18px;font-size:15px;min-height:var(--control-h)}
  .record-table-wrap{overflow-x:auto;border:2px solid #C7D7DE;background:#fff}.record-center-table{min-width:980px}.record-center-table th,.record-center-table td{border-bottom:1px solid #D8E2E7;padding:11px 12px;text-align:left;font-size:13px;vertical-align:middle}.record-center-table th{background:#FAF9F4;font-weight:900;color:var(--muted);position:sticky;top:0}.record-center-table tr:last-child td{border-bottom:none}.record-center-table .strong{font-weight:900;color:var(--ink)}.record-center-table .muted{font-size:12px;color:var(--muted);font-weight:700;margin-top:3px}.record-center-table .value-warn{color:#D87A16;font-weight:900}.record-center-table .actions{display:flex;gap:6px;white-space:nowrap}.record-center-table .actions .mini-btn{padding:8px 10px;min-height:var(--control-h)}.mini-btn.danger{background:#fff;color:#B84035;border-color:#D45A4E}.mini-btn:disabled{opacity:.45;cursor:not-allowed;box-shadow:none}
  .record-empty{border:2px dashed #B9CCD5;background:#fff;padding:32px 22px;text-align:center}.record-empty strong{display:block;font-size:20px;margin-bottom:6px}.record-count{font-size:13px;color:var(--muted);font-weight:900}
  .experience-note-cell{max-width:300px;white-space:normal;line-height:1.45}.cause-actual{color:#148F85;font-weight:900}.cause-system{font-weight:900}
  .checks-single{display:block}.checks-single>.panel-box{width:100%}
  @media (max-width:900px){.record-save-grid{grid-template-columns:1fr}.record-save-actions{align-items:stretch}.record-save-actions .btn{flex:1}.record-center-tabs{display:grid;grid-template-columns:1fr 1fr}.record-center-tab{border-right:2px solid #D4DFE4}.record-center-tab:last-child{border-right:none}}

  @media (max-width:1100px){.project-strip.v11-strip{grid-template-columns:1fr}.filter-row{grid-template-columns:repeat(3,1fr)}}
  @media (max-width:760px){.filter-row{grid-template-columns:1fr}.v11-strip .file-block{align-items:flex-start;flex-direction:column}.v11-strip .file-actions{width:100%;flex-wrap:wrap}}

  /* V1.6: SUBPAGE_DESIGN_GUIDELINES alignment */
  .tool-btn,.back-btn,.btn,.tab{min-height:var(--control-h)}
  button,input,select,textarea{font:inherit;color:var(--ink)}
  button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,[tabindex]:focus-visible{outline:3px solid var(--orange);outline-offset:2px}
  .page{background:var(--paper)}
  .project-strip,.tabs{background:var(--surface);border-color:var(--border-soft)}
  .project-strip.v11-strip{padding:16px 20px}
  .v11-strip .strip-item{padding:12px 20px;min-height:80px}
  .tabs{min-height:80px}
  .tab{gap:12px}
  .tab-title{font-size:18px;line-height:1.2}
  .section-title{margin-bottom:24px}
  .panel-box,.heatmap-card,.simple-list,.record-save-box{box-shadow:var(--shadow-card)}
  .card,.panel-box,.heatmap-card,.simple-list,.record-save-box,.record-table-wrap,.risk-location-card,.risk-next,.overview-validation-details,.validation-mismatch,.empty-main,.compare-empty{background:var(--surface);border-color:var(--border-soft)}
  .overview-grid>div{min-width:0}
  .risk-box{padding:24px}
  .anomaly-list{margin-top:0}
  .hero-actions{margin-top:24px}
  .filter-row{gap:16px;margin-bottom:24px}
  .heatmap-head{margin-bottom:16px}
  .diag-layout{margin-bottom:24px}
  .experience-panel{margin-top:24px}
  .record-center-tabs{margin-bottom:24px;background:var(--surface);border-color:var(--border-soft)}
  .record-center-tab{padding:10px 20px;background:var(--surface)}
  .record-save-box{padding:20px;margin-bottom:24px}
  .record-toolbar{margin-bottom:16px}
  .record-center-table th,.record-center-table td{padding:12px 14px}
  .notice,.validation-callout{background:#FFF4DD;border-color:var(--orange)}
  .overview-validation{background:var(--cyan-soft-2);border-color:var(--cyan)}
  .overview-validation.warn{background:#FFF4DD;border-color:var(--orange)}
  .cause-chip{background:var(--surface);border-color:var(--border-soft)}
  .strip-icon,.tab-no{border-radius:0}
  @media (max-width:1100px){
    .overview-grid,.diag-layout,.compare-grid,.two-col,.checks-grid{grid-template-columns:1fr}
    .project-strip.v11-strip{grid-template-columns:minmax(0,2fr) minmax(220px,.8fr)}
    .tabs{grid-template-columns:repeat(5,minmax(0,1fr))}
    .tab{min-height:72px;padding:12px 10px;gap:10px;border-right:2px solid #D4DFE4;border-bottom:0}
    .tab:last-child{border-right:none}
    .tab-title{font-size:16px}
  }
  @media (max-width:680px){.page{margin:12px;padding:20px}.topbar{padding:12px}.page-header{gap:12px}.project-strip.v11-strip{padding:12px}.v11-strip .strip-item{padding:12px}.page-title h1{font-size:36px}.page-no{width:48px;height:48px;font-size:24px}.footer-inner{padding:0 12px}.record-center-tabs{grid-template-columns:1fr 1fr}.project-strip.v11-strip{grid-template-columns:1fr}.tabs{grid-template-columns:1fr}.tab{min-height:60px;padding:12px 14px;border-right:none;border-bottom:2px solid #D4DFE4}.tab:last-child{border-bottom:none}.overview-grid .anomaly-item{grid-template-columns:42px minmax(0,1fr);gap:12px}.overview-grid .item-value,.overview-grid .bar{grid-column:2}.overview-validation{max-width:100%;overflow:hidden}.overview-validation-copy{min-width:0}.overview-validation-copy span{display:inline;overflow-wrap:anywhere}}

  /* V1.7: sheet recognition confirm */
  .sheet-confirm-backdrop{position:fixed;inset:0;background:rgba(7,47,80,.45);backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;padding:24px;z-index:100}
  .sheet-confirm{background:var(--surface);border:2px solid var(--ink);box-shadow:8px 8px 0 rgba(7,47,80,.35);max-width:980px;width:100%;max-height:88vh;display:flex;flex-direction:column}
  .sheet-confirm-head{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;padding:22px 24px;border-bottom:2px solid #C7D7DE;background:#fff}
  .sheet-confirm-kicker{font-size:12px;font-weight:900;color:var(--cyan);letter-spacing:.6px}
  .sheet-confirm-title h3{margin:6px 0 6px;font-size:24px;font-weight:900}
  .sheet-confirm-title p{margin:0;color:var(--muted);font-weight:700;line-height:1.5;font-size:14px}
  .sheet-confirm-close{flex:0 0 auto;width:40px;height:40px;border:2px solid var(--ink);background:#fff;font-size:22px;font-weight:900;line-height:1;cursor:pointer}
  .sheet-confirm-scroll{overflow:auto;padding:4px 24px 0}
  .sheet-confirm-table{width:100%;border-collapse:collapse;min-width:720px}
  .sheet-confirm-table th{font-size:12px;color:var(--muted);font-weight:900;text-align:left;padding:14px 10px 8px;border-bottom:2px solid var(--ink);white-space:nowrap}
  .sheet-confirm-table td{padding:9px 10px;border-bottom:1px dashed #D9E4E8;vertical-align:middle}
  .sheet-confirm-row .sheet-name{font-weight:900;font-size:13px;max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .sheet-confirm-row .idx{font-weight:900;color:var(--muted);width:34px}
  .sheet-confirm-row .count{font-weight:900;text-align:right}
  .sheet-confirm-row .conf{text-align:center}
  .sc-input{width:100%;min-width:96px;height:38px;border:2px solid #C7D7DE;background:var(--surface);padding:0 8px;font-weight:800;font-size:14px;color:var(--ink)}
  .sc-input:focus{border-color:var(--cyan);outline:none}
  .sheet-confirm-row.modified td{background:#E7F8F6}
  .conf-badge{display:inline-block;padding:4px 10px;font-size:12px;font-weight:900;border:2px solid}
  .conf-badge.high{border-color:#9CCFB0;background:#E9F7EC;color:#2A7A46}
  .conf-badge.low{border-color:#E0B46E;background:#FFF1DD;color:#C66E11}
  .sheet-confirm-foot{display:flex;justify-content:flex-end;gap:12px;align-items:center;padding:18px 24px 24px;border-top:2px solid #C7D7DE;flex-wrap:wrap}
  .sheet-confirm-foot .btn{padding:12px 22px;min-height:var(--control-h);font-size:15px}
  @media (max-width:680px){.sheet-confirm-backdrop{padding:12px;align-items:flex-start}.sheet-confirm-head{flex-direction:column}.sheet-confirm-scroll{padding:0 14px}.sheet-confirm-foot{flex-direction:column-reverse;align-items:stretch}.sheet-confirm-foot .btn{width:100%}}
</style>
</head>
<body>
<div class="topbar">
  <div class="brand-wrap">
    <div class="brand"><div class="brand-icon">⚗</div><div class="brand-text"><strong>AOI LAB</strong><span>FROM SMALL PROBLEMS</span></div></div>
    <div class="crumb">/ 工具箱 &nbsp;>&nbsp; 重复性分析</div>
  </div>
  <div class="toolbar"><button class="tool-btn" id="btnHelp">?</button><button class="tool-btn primary" id="btnExportBackup">导出备份</button></div>
</div>

<main class="page">
  <div class="page-header">
    <div class="page-title"><div class="page-no">04</div><div><h1>重复性分析</h1><p>导入重复性 Excel，自动重算 6σ，定位异常并辅助调机判断。</p></div></div>
    <button class="back-btn" id="btnBack" type="button">返回工作台</button>
  </div>

  <section class="project-strip v11-strip">
    <div class="strip-item file-block" id="beforeDrop">
      <div style="min-width:0;flex:1"><div class="strip-label">当前分析文件</div><div class="strip-value file-name" id="beforeFileName">尚未导入 Excel</div><div class="strip-sub" id="beforeFileSub">选择一份 .xlsx 重复性表；文件名将作为本次分析名称，本地解析，不上传</div></div>
      <div class="file-actions"><button class="mini-btn ghost" id="btnRecords" type="button">记录中心</button><button class="mini-btn file-pick" id="btnBeforeFile" type="button">重新选择 Excel</button></div>
    </div>
    <div class="strip-item status-block"><div class="strip-icon">◎</div><div><div class="strip-label">当前结果</div><div class="strip-value status-text pending" id="headerStatus">待导入</div><div class="strip-sub" id="headerStatusSub">—</div></div></div>
  </section>

  <nav class="tabs" id="tabs">
    <button class="tab active" data-panel="overview"><div class="tab-no">01</div><div><div class="tab-title">总览</div><small>先看结果与重点异常</small></div></button>
    <button class="tab" data-panel="locate"><div class="tab-no">02</div><div><div class="tab-title">异常定位</div><small>热力图与异常列表</small></div></button>
    <button class="tab" data-panel="diagnose"><div class="tab-no">03</div><div><div class="tab-title">单点诊断</div><small>一个 Item 看原因</small></div></button>
    <button class="tab" data-panel="compare"><div class="tab-no">04</div><div><div class="tab-title">Before / After</div><small>看调机前后是否改善</small></div></button>
    <button class="tab" data-panel="records"><div class="tab-no">05</div><div><div class="tab-title">记录中心</div><small>测试记录与工程经验</small></div></button>
  </nav>

  <section class="panel active" id="panel-overview">
    <div class="section-title"><h2>整体概览</h2><div class="line"></div></div>
    <div id="overviewContent"></div>
  </section>

  <section class="panel" id="panel-locate">
    <div class="section-title"><h2>异常定位</h2><div class="line"></div></div>
    <div id="locateContent"></div>
  </section>

  <section class="panel" id="panel-diagnose">
    <div class="section-title"><h2>单点诊断</h2><div class="line"></div></div>
    <div id="diagnoseContent"></div>
  </section>

  <section class="panel" id="panel-compare">
    <div class="section-title"><h2>Before / After</h2><div class="line"></div></div>
    <div id="compareContent"></div>
  </section>

  <section class="panel" id="panel-records">
    <div class="section-title"><h2>记录中心</h2><div class="line"></div></div>
    <div id="recordsContent"></div>
  </section>

  <div id="toast" class="toast hidden" role="status" aria-live="polite"></div>

  <div id="sheetConfirmModal" class="sheet-confirm-backdrop hidden" role="dialog" aria-modal="true" aria-label="导入识别确认">
    <div class="sheet-confirm">
      <div class="sheet-confirm-head">
        <div class="sheet-confirm-title">
          <div class="sheet-confirm-kicker">// IMPORT RECOGNITION</div>
          <h3>导入识别确认</h3>
          <p>已读取 <strong id="sheetConfirmCount">0</strong> 个 Sheet。请检查「角度 / 乘座·位置 / 类别」是否识别正确，可在线修改后再导入；低置信度的行建议核对。</p>
        </div>
        <button type="button" class="sheet-confirm-close" id="btnSheetConfirmClose" aria-label="取消导入">×</button>
      </div>
      <div class="sheet-confirm-scroll">
        <table class="sheet-confirm-table">
          <thead><tr><th>#</th><th>Sheet 名称</th><th>角度</th><th>乘座 / 位置</th><th>类别</th><th>置信度</th><th>识别项数</th></tr></thead>
          <tbody id="sheetConfirmBody"></tbody>
        </table>
      </div>
      <div class="sheet-confirm-foot">
        <button type="button" class="btn" id="btnSheetReselect">重新选择文件</button>
        <button type="button" class="btn primary" id="btnSheetConfirm">确认导入</button>
        <button type="button" class="btn" id="btnSheetCancel">取消</button>
      </div>
    </div>
  </div>
</main>

<div class="footer-strip"><div class="footer-inner"><div class="footer-note"><span>AOI LAB</span><span>|</span><span>重复性分析 V1.6</span><span>|</span><span><i class="dot"></i> 本地模式：Excel 与历史数据不上传</span></div><div class="footer-btn" id="footerDataManage">数据管理</div></div></div>

<input id="beforeFileInput" class="hidden" type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />
<input id="afterFileInput" class="hidden" type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />
<input id="backupFileInput" class="hidden" type="file" accept=".json,application/json" />

<script>window.AOI=window.AOI||{};

(function(AOI){

function sampleStdev(values) {
  const nums = values.map(Number).filter(Number.isFinite);
  if (nums.length < 2) return 0;
  const avg = nums.reduce((a,b)=>a+b,0) / nums.length;
  const variance = nums.reduce((s,x)=>s + (x-avg)**2, 0) / (nums.length - 1);
  return Math.sqrt(variance);
}

function calculateRepeatability(values, toleranceWidth) {
  const nums = values.map(Number).filter(Number.isFinite);
  if (!nums.length) throw new Error('measurements required');
  const tol = Number(toleranceWidth);
  if (!Number.isFinite(tol) || tol <= 0) throw new Error('tolerance must be positive');
  const avg = nums.reduce((a,b)=>a+b,0) / nums.length;
  const max = Math.max(...nums);
  const min = Math.min(...nums);
  const gap = max - min;
  const sigma = sampleStdev(nums);
  const sixSigma = 6 * sigma;
  const sixSigmaPercent = sixSigma / tol * 100;
  return { avg, max, min, gap, sigma, sixSigma, sixSigmaPercent, count: nums.length };
}

Object.assign(AOI,{sampleStdev,calculateRepeatability});
})(window.AOI);

(function(AOI){
const { calculateRepeatability } = AOI;

function classifySixSigma(percent) {
  const p = Number(percent);
  if (!Number.isFinite(p)) return 'pending';
  if (p < 10) return 'accepted';
  if (p < 20) return 'conditional';
  return 'rejected';
}

function norm(v){ return String(v ?? '').trim().replace(/\\s+/g,' '); }
function buildItemKey(item) {
  return [item.angle,item.station,item.category,item.imageGroup,item.product,item.item].map(norm).join('|');
}

function summarizeAnalysis(items, issues=[]) {
  const counts={accepted:0,conditional:0,rejected:0,pending:0};
  for(const x of items){
    const s=x.status || 'pending';
    if(counts[s]===undefined) counts.pending++; else counts[s]++;
  }
  const critical=issues.filter(i=>i.critical);
  let overall='accepted';
  if(critical.length) overall='pending';
  else if(counts.rejected>0) overall='rejected';
  else if(counts.conditional>0) overall='conditional';
  else if(counts.pending>0) overall='pending';
  const withPct=items.filter(x=>Number.isFinite(Number(x.metrics?.sixSigmaPercent)));
  const maxSixSigma=withPct.length ? Math.max(...withPct.map(x=>Number(x.metrics.sixSigmaPercent))) : null;
  const anomalies=withPct.filter(x=>x.status==='conditional'||x.status==='rejected').sort((a,b)=>b.metrics.sixSigmaPercent-a.metrics.sixSigmaPercent);
  return {counts,overall,maxSixSigma,anomalies,pendingCount:critical.length};
}

function analyzeParsedItems(items) {
  return items.map(item => {
    if (!(Number(item.tolerance) > 0)) return {...item, metrics:null, status:'pending', validation:{hasMismatch:false,mismatches:[]}};
    try {
      const metrics = calculateRepeatability(item.measurements || [], Number(item.tolerance));
      const mismatches=[];
      const excel=item.excelMetrics||{};
      const pairs=[['avg','avg'],['max','max'],['min','min'],['gap','gap'],['sigma','sigma'],['sixSigmaPercent','sixSigmaPercent']];
      for(const [ek,mk] of pairs){
        if(!Number.isFinite(Number(excel[ek]))) continue;
        const a=Number(excel[ek]), b=Number(metrics[mk]);
        const tol=Math.max(1e-9,Math.abs(b)*1e-4);
        if(Math.abs(a-b)>tol) mismatches.push({field:ek,excel:a,recalculated:b,difference:a-b});
      }
      return {...item, metrics, status:classifySixSigma(metrics.sixSigmaPercent), validation:{hasMismatch:mismatches.length>0,mismatches}};
    } catch {
      return {...item, metrics:null, status:'pending', validation:{hasMismatch:false,mismatches:[]}};
    }
  });
}

Object.assign(AOI,{classifySixSigma,buildItemKey,summarizeAnalysis,analyzeParsedItems});
})(window.AOI);

(function(AOI){

const td = new TextDecoder('utf-8');

function u16(view, o){ return view.getUint16(o, true); }
function u32(view, o){ return view.getUint32(o, true); }

async function inflateRaw(bytes){
  if (typeof DecompressionStream !== 'function') throw new Error('Browser does not support DecompressionStream');
  const ds = new DecompressionStream('deflate-raw');
  const stream = new Blob([bytes]).stream().pipeThrough(ds);
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function unzipEntries(arrayBuffer){
  const view = new DataView(arrayBuffer);
  const bytes = new Uint8Array(arrayBuffer);
  let eocd = -1;
  const min = Math.max(0, bytes.length - 65557);
  for (let i = bytes.length - 22; i >= min; i--){
    if (u32(view, i) === 0x06054b50){ eocd = i; break; }
  }
  if (eocd < 0) throw new Error('Invalid XLSX ZIP: EOCD not found');
  const total = u16(view, eocd + 10);
  let p = u32(view, eocd + 16);
  const entries = new Map();
  for (let n=0; n<total; n++){
    if (u32(view,p) !== 0x02014b50) throw new Error('Invalid ZIP central directory');
    const method = u16(view,p+10);
    const csize = u32(view,p+20);
    const usize = u32(view,p+24);
    const nameLen = u16(view,p+28);
    const extraLen = u16(view,p+30);
    const commentLen = u16(view,p+32);
    const localOffset = u32(view,p+42);
    const name = td.decode(bytes.slice(p+46,p+46+nameLen));
    entries.set(name,{method,csize,usize,localOffset});
    p += 46 + nameLen + extraLen + commentLen;
  }
  async function read(name){
    const e = entries.get(name);
    if (!e) throw new Error(\`ZIP entry not found: \${name}\`);
    const o = e.localOffset;
    if (u32(view,o) !== 0x04034b50) throw new Error('Invalid ZIP local header');
    const nameLen = u16(view,o+26), extraLen = u16(view,o+28);
    const start = o + 30 + nameLen + extraLen;
    const raw = bytes.slice(start,start+e.csize);
    if (e.method === 0) return raw;
    if (e.method === 8) return await inflateRaw(raw);
    throw new Error(\`Unsupported ZIP compression method: \${e.method}\`);
  }
  return {entries, read};
}

function xmlDecode(s=''){
  return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&').replace(/&#(\\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16)));
}
function attr(tag, name){
  const m = new RegExp(\`\${name}="([^"]*)"\`).exec(tag);
  return m ? xmlDecode(m[1]) : '';
}
function lettersToCol(s){ let n=0; for(const ch of s){ n=n*26+(ch.charCodeAt(0)-64); } return n-1; }
function cellToRC(ref){ const m=/^([A-Z]+)(\\d+)$/i.exec(ref||''); return m ? [Number(m[2])-1, lettersToCol(m[1].toUpperCase())] : null; }

function parseSharedStrings(xml){
  const out=[];
  for (const m of xml.matchAll(/<si(?:\\s[^>]*)?>([\\s\\S]*?)<\\/si>/g)){
    const texts=[...m[1].matchAll(/<t(?:\\s[^>]*)?>([\\s\\S]*?)<\\/t>/g)].map(x=>xmlDecode(x[1]));
    out.push(texts.join(''));
  }
  return out;
}

function parseSheetXml(xml, shared){
  const cells=[];
  const formulas={};
  for(const m of xml.matchAll(/<c\\b([^>]*?)(?:\\/>|>([\\s\\S]*?)<\\/c>)/g)){
    const tag=m[1], body=m[2] || '';
    const ref=attr(tag,'r'); const rc=cellToRC(ref); if(!rc) continue;
    const t=attr(tag,'t');
    let val='';
    if(t==='inlineStr'){
      val=[...body.matchAll(/<t(?:\\s[^>]*)?>([\\s\\S]*?)<\\/t>/g)].map(x=>xmlDecode(x[1])).join('');
    } else {
      const vm=/<v(?:\\s[^>]*)?>([\\s\\S]*?)<\\/v>/.exec(body);
      const raw=vm ? xmlDecode(vm[1]) : '';
      if(t==='s') val=shared[Number(raw)] ?? raw;
      else if(t==='b') val=raw==='1';
      else if(raw!=='' && Number.isFinite(Number(raw))) val=Number(raw);
      else val=raw;
    }
    const [r,c]=rc; if(!cells[r]) cells[r]=[]; cells[r][c]=val;
    const fm=/<f(?:\\s[^>]*)?>([\\s\\S]*?)<\\/f>/.exec(body); if(fm) formulas[ref]=xmlDecode(fm[1]);
  }
  const merges=[];
  for(const m of xml.matchAll(/<mergeCell\\b[^>]*ref="([^"]+)"[^>]*\\/?\\s*>/g)) merges.push(m[1]);
  for(const range of merges){
    const [a,b]=range.split(':').map(cellToRC); if(!a||!b) continue;
    const v=cells[a[0]]?.[a[1]];
    if(v===undefined) continue;
    for(let r=a[0];r<=b[0];r++) for(let c=a[1];c<=b[1];c++){ if(!cells[r])cells[r]=[]; if(cells[r][c]===undefined)cells[r][c]=v; }
  }
  return {cells, merges, formulas};
}

function relTarget(base, target){
  if (String(target).startsWith('/')) return String(target).replace(/^\\//,'');
  const parts=base.split('/'); parts.pop();
  for(const seg of String(target).split('/')){
    if(seg==='..') parts.pop(); else if(seg!=='.') parts.push(seg);
  }
  return parts.join('/');
}

async function readXlsxArrayBuffer(arrayBuffer){
  const zip=await unzipEntries(arrayBuffer);
  const workbookXml=td.decode(await zip.read('xl/workbook.xml'));
  const relsXml=td.decode(await zip.read('xl/_rels/workbook.xml.rels'));
  let shared=[];
  if(zip.entries.has('xl/sharedStrings.xml')) shared=parseSharedStrings(td.decode(await zip.read('xl/sharedStrings.xml')));
  const rels={};
  for(const m of relsXml.matchAll(/<Relationship\\b([^>]*)\\/?\\s*>/g)) rels[attr(m[1],'Id')]=attr(m[1],'Target');
  const sheetNames=[]; const sheets={}; const sheetMeta={};
  for(const m of workbookXml.matchAll(/<sheet\\b([^>]*)\\/?\\s*>/g)){
    const name=attr(m[1],'name'); const rid=attr(m[1],'r:id'); const target=rels[rid]; const state=attr(m[1],'state') || 'visible';
    if(!name||!target) continue;
    const path=relTarget('xl/workbook.xml',target);
    const xml=td.decode(await zip.read(path));
    sheetNames.push(name); sheets[name]=parseSheetXml(xml,shared); sheetMeta[name]={name,state};
  }
  return {sheetNames,sheets,sheetMeta};
}

const aliases={
  product:['product','产品','产品号'], item:['item','项目','检测项','名称'], imageGroup:['image group','imagegroup','图像组','图片组','拍照组'],
  specU:['specu','usl','上限','规格上限'], specL:['specl','lsl','下限','规格下限'], tolerance:['tolerance','tol','公差','公差带宽'],
  angle:['angle','角度'], station:['station','乘坐','乘座','座位','座椅','位置','穴位','工位','机位'], category:['category','类别','检测类别'],
  avg:['avg','average','平均','平均值'], max:['max','最大','最大值'], min:['min','最小','最小值'], gap:['gap','极差'], sigma:['sigma','σ','stdev','stddev','标准差'], sixSigma:['6sigma','6σ','sixsigma','重复性']
};
function normHeader(v){return String(v??'').trim().toLowerCase().replace(/[\\s_\\-（）()]/g,'');}
function matchAlias(v,key){ const n=normHeader(v); return aliases[key].some(a=>n===normHeader(a) || n.includes(normHeader(a))); }
function isRunHeader(v){ const n=String(v??'').trim(); return /^(?:run\\s*)?\\d+$/i.test(n)||/^run\\s*\\d+/i.test(n)||/^第\\s*\\d+\\s*次$/.test(n); }

function inferSheetMeta(name, override){
  const angle=(String(name).match(/\\d+\\s*°/)||[''])[0].replace(/\\s+/g,'');
  let station=(String(name).match(/(?:乘坐|乘座|座位|座椅|穴位|位置|工位|机位|机构|模组|站)\\s*\\d+/)||[''])[0].replace(/\\s+/g,'');
  if(!station){const generic=String(name).match(/([一-龥]{2,3})\\s*\\d+/);if(generic)station=generic[0].replace(/\\s+/g,'');}
  let category=String(name).replace(angle,'').replace(station,'').replace(/[\\s_\\-]+/g,'').trim();
  const out={angle,station,category};
  // 用户确认页的修正值合并到自动识别之上；空字段保留自动识别结果
  if(override){for(const k of ['angle','station','category']){const v=override[k];if(v!==undefined&&String(v).trim()!=='')out[k]=String(v).trim();}}
  return out;
}

function findHeader(cells){
  for(let r=0;r<Math.min(cells.length,80);r++){
    const row=cells[r]||[]; const map={runs:[]};
    row.forEach((v,c)=>{
      for(const k of ['product','item','imageGroup','specU','specL','tolerance','angle','station','category','avg','max','min','gap','sigma','sixSigma']) if(map[k]===undefined && matchAlias(v,k)) map[k]=c;
      if(isRunHeader(v)) map.runs.push(c);
    });
    if(map.item!==undefined && map.runs.length>=2 && (map.product!==undefined || row.some(v=>/产品\\s*\\d+/i.test(String(v??''))))) return {row:r,map};
  }
  return null;
}
function num(v){ const n=Number(v); return Number.isFinite(n)?n:null; }

function isBlank(v){ return v===undefined || v===null || String(v).trim()===''; }
function isProductLabel(v){ return /^产品\\s*[^\\s]+/i.test(String(v??'').trim()); }
function colToLetters(col){
  let n=Number(col)+1, out='';
  while(n>0){ const rem=(n-1)%26; out=String.fromCharCode(65+rem)+out; n=Math.floor((n-1)/26); }
  return out;
}
function parseRangeRC(range){
  const [a,b=a]=String(range||'').split(':');
  const ra=cellToRC(a), rb=cellToRC(b);
  return ra&&rb ? {r1:ra[0],c1:ra[1],r2:rb[0],c2:rb[1]} : null;
}
function toleranceFromFormula(formula){
  const f=String(formula||'').replace(/\\s+/g,'');
  const m=/\\/\\(?([0-9]+(?:\\.[0-9]+)?(?:[eE][+-]?\\d+)?)\\)?$/.exec(f);
  if(!m) return null;
  const v=Number(m[1]);
  return Number.isFinite(v)&&v>0 ? v : null;
}
function findMatrixBlocks(cells){
  const blocks=[];
  for(let r=0;r<cells.length-5;r++){
    const headerRow=cells[r]||[];
    for(let labelCol=0;labelCol<headerRow.length;labelCol++){
      const product=String(headerRow[labelCol]??'').trim();
      if(!isProductLabel(product)) continue;

      const itemRow=cells[r+1]||[];
      const itemCols=[];
      for(let c=labelCol+1;c<itemRow.length;c++){
        if(isBlank(itemRow[c])){ if(itemCols.length) break; continue; }
        itemCols.push(c);
      }
      if(itemCols.length<2) continue;

      const runRows=[];
      for(let rr=r+2;rr<cells.length;rr++){
        const v=num(cells[rr]?.[labelCol]);
        if(v===null) break;
        runRows.push(rr);
      }
      if(runRows.length<2) continue;

      const summaryRows={};
      const scanStart=runRows[runRows.length-1]+1;
      for(let rr=scanStart;rr<Math.min(cells.length,scanStart+8);rr++){
        const label=String(cells[rr]?.[labelCol]??'').trim();
        if(matchAlias(label,'max')) summaryRows.max=rr;
        else if(matchAlias(label,'min')) summaryRows.min=rr;
        else if(matchAlias(label,'gap')) summaryRows.gap=rr;
        else if(matchAlias(label,'sixSigma')) summaryRows.sixSigma=rr;
      }
      if(summaryRows.sixSigma===undefined) continue;
      blocks.push({headerRow:r,itemRow:r+1,labelCol,product,itemCols,runRows,summaryRows});
    }
  }
  return blocks;
}
function matrixGroupInfo(sheet, block, category){
  const firstCol=block.itemCols[0], lastCol=block.itemCols[block.itemCols.length-1];
  const segments=[];
  for(const range of sheet.merges||[]){
    const m=parseRangeRC(range); if(!m) continue;
    if(m.r1!==block.headerRow || m.r2!==block.headerRow) continue;
    if(m.c2<firstCol || m.c1>lastCol) continue;
    const start=Math.max(firstCol,m.c1), end=Math.min(lastCol,m.c2);
    const label=String(sheet.cells[block.headerRow]?.[m.c1]??'').trim() || category || 'Item';
    segments.push({start,end,label,range});
  }
  segments.sort((a,b)=>a.start-b.start);
  const covered=new Set(); for(const seg of segments) for(let c=seg.start;c<=seg.end;c++) covered.add(c);
  let c=firstCol;
  while(c<=lastCol){
    if(covered.has(c)){c++;continue;}
    const label=String(sheet.cells[block.headerRow]?.[c]??'').trim() || category || 'Item';
    let end=c;
    while(end+1<=lastCol && !covered.has(end+1) && String(sheet.cells[block.headerRow]?.[end+1]??'').trim()===String(sheet.cells[block.headerRow]?.[c]??'').trim()) end++;
    segments.push({start:c,end,label,range:''}); c=end+1;
  }
  segments.sort((a,b)=>a.start-b.start);
  const totals={}; for(const seg of segments) totals[seg.label]=(totals[seg.label]||0)+1;
  const seen={};
  const byCol=new Map();
  for(const seg of segments){
    seen[seg.label]=(seen[seg.label]||0)+1;
    const imageGroup=totals[seg.label]>1 ? \`\${seg.label} · 图\${seen[seg.label]}\` : seg.label;
    for(let col=seg.start;col<=seg.end;col++) byCol.set(col,{imageGroup,prefix:seg.label,segmentRange:seg.range});
  }
  return byCol;
}
function parseMatrixSheet(sheetName, sheet, rules, issues, meta){
  const out=[]; const cells=sheet.cells||[]; const blocks=findMatrixBlocks(cells);
  if(!blocks.length) return null;
  for(const block of blocks){
    const groups=matrixGroupInfo(sheet,block,meta.category);
    const sixRow=block.summaryRows.sixSigma;
    let blockFormulaTolerance=null;
    for(const candidateCol of block.itemCols){
      const ref=\`\${colToLetters(candidateCol)}\${sixRow+1}\`;
      const t=toleranceFromFormula(sheet.formulas?.[ref]);
      if(t>0){ blockFormulaTolerance=t; break; }
    }
    for(const c of block.itemCols){
      const header=String(cells[block.itemRow]?.[c]??'').trim(); if(!header) continue;
      const group=groups.get(c)||{imageGroup:meta.category||'Item',prefix:meta.category||'Item',segmentRange:''};
      const itemName=/^\\d+(?:\\.0+)?$/.test(header) ? \`\${group.prefix}\${Number(header)}\` : header;
      const measurements=block.runRows.map(rr=>num(cells[rr]?.[c]));
      const valid=measurements.filter(v=>v!==null);
      if(valid.length<2) continue;
      if(valid.length!==block.runRows.length) issues.push({type:'incomplete_measurements',critical:true,sheet:sheetName,row:block.headerRow+1,item:itemName,message:\`\${itemName} 的重复测量数据不完整（\${valid.length}/\${block.runRows.length}）\`});
      let tolerance=null,toleranceSource='';
      const sixRef=\`\${colToLetters(c)}\${sixRow+1}\`;
      const formulaTolerance=toleranceFromFormula(sheet.formulas?.[sixRef]) || blockFormulaTolerance;
      if(formulaTolerance>0){ tolerance=formulaTolerance; toleranceSource='excel_formula'; }
      if(!(tolerance>0) && Number(rules[meta.category])>0){ tolerance=Number(rules[meta.category]); toleranceSource='category_rule'; }
      if(!(tolerance>0)) issues.push({type:'missing_tolerance',critical:true,sheet:sheetName,row:block.headerRow+1,item:itemName,message:'Item 缺少有效公差'});
      const excelMetrics={},excelFormulas={};
      for(const key of ['max','min','gap']){ const rr=block.summaryRows[key]; if(rr!==undefined){ const ref=\`\${colToLetters(c)}\${rr+1}\`;const v=num(cells[rr]?.[c]); if(v!==null) excelMetrics[key]=v;if(sheet.formulas?.[ref])excelFormulas[key]=sheet.formulas[ref]; } }
      if(sixRow!==undefined){ const ref=\`\${colToLetters(c)}\${sixRow+1}\`;let v=num(cells[sixRow]?.[c]); if(v!==null){ if(Math.abs(v)<=1) v*=100; excelMetrics.sixSigmaPercent=v; }if(sheet.formulas?.[ref])excelFormulas.sixSigmaPercent=sheet.formulas[ref]; }
      out.push({sheet:sheetName,angle:meta.angle,station:meta.station,category:meta.category,imageGroup:group.imageGroup,product:block.product,item:itemName,measurements:valid,tolerance,toleranceSource,excelMetrics,excelFormulas,source:{sheet:sheetName,row:block.headerRow+1,col:c+1,imageGroupRange:group.segmentRange}});
    }
  }
  return out;
}

function parseWorkbook(workbook, options={}){
  const items=[]; const issues=[];
  const rules=options.categoryToleranceRules||{};
  const overrides=options.sheetMetaOverride||{};
  const allSheetNames=workbook.sheetNames||[];
  const visibleSheetNames=allSheetNames.filter(name => (workbook.sheetMeta?.[name]?.state || 'visible') === 'visible');
  const parseSheetNames=options.includeHidden ? allSheetNames : visibleSheetNames;
  for(const sheetName of parseSheetNames){
    const sheet=workbook.sheets[sheetName]; const meta=inferSheetMeta(sheetName, overrides[sheetName]); const hdr=findHeader(sheet.cells||[]);
    if(!hdr){
      const matrixItems=parseMatrixSheet(sheetName,sheet,rules,issues,meta);
      if(matrixItems){ items.push(...matrixItems); continue; }
      issues.push({type:'unrecognized_sheet',critical:true,sheet:sheetName,message:'无法识别 Item/Run 表头'}); continue;
    }
    const {map}=hdr;
    for(let r=hdr.row+1;r<(sheet.cells||[]).length;r++){
      const row=sheet.cells[r]||[];
      const itemName=String(row[map.item]??'').trim(); if(!itemName) continue;
      const measurements=map.runs.map(c=>num(row[c])).filter(v=>v!==null);
      if(measurements.length<2) continue;
      const product=map.product!==undefined ? String(row[map.product]??'').trim() : '';
      const imageGroup=map.imageGroup!==undefined ? String(row[map.imageGroup]??'').trim() : '';
      const angle=map.angle!==undefined && String(row[map.angle]??'').trim() ? String(row[map.angle]).trim() : meta.angle;
      const station=map.station!==undefined && String(row[map.station]??'').trim() ? String(row[map.station]).trim() : meta.station;
      const category=map.category!==undefined && String(row[map.category]??'').trim() ? String(row[map.category]).trim() : meta.category;
      let tolerance=null, toleranceSource='';
      const su=map.specU!==undefined?num(row[map.specU]):null, sl=map.specL!==undefined?num(row[map.specL]):null;
      if(su!==null && sl!==null && su>sl){ tolerance=su-sl; toleranceSource='excel_spec'; }
      else { const tv=map.tolerance!==undefined?num(row[map.tolerance]):null; if(tv!==null && tv>0){ tolerance=tv; toleranceSource='excel_tolerance'; } }
      if(!(tolerance>0) && Number(rules[category])>0){ tolerance=Number(rules[category]); toleranceSource='category_rule'; }
      if(!(tolerance>0)) issues.push({type:'missing_tolerance',critical:true,sheet:sheetName,row:r+1,item:itemName,message:'Item 缺少有效公差'});
      const excelMetrics={},excelFormulas={};
      for(const k of ['avg','max','min','gap','sigma']){ if(map[k]!==undefined){ const ref=\`\${colToLetters(map[k])}\${r+1}\`;const v=num(row[map[k]]); if(v!==null) excelMetrics[k]=v;if(sheet.formulas?.[ref])excelFormulas[k]=sheet.formulas[ref]; } }
      if(map.sixSigma!==undefined){ const ref=\`\${colToLetters(map.sixSigma)}\${r+1}\`;let v=num(row[map.sixSigma]); if(v!==null){ if(Math.abs(v)<=1) v*=100; excelMetrics.sixSigmaPercent=v; }if(sheet.formulas?.[ref])excelFormulas.sixSigmaPercent=sheet.formulas[ref]; }
      items.push({sheet:sheetName,angle,station,category,imageGroup,product,item:itemName,measurements,tolerance,toleranceSource,excelMetrics,excelFormulas,source:{sheet:sheetName,row:r+1}});
    }
  }
  return {items,issues,meta:{sheetCount:parseSheetNames.length,visibleSheetCount:visibleSheetNames.length,totalSheetCount:allSheetNames.length}};
}

Object.assign(AOI,{readXlsxArrayBuffer,parseWorkbook,inferSheetMeta});
})(window.AOI);

(function(AOI){
const { sampleStdev } = AOI;

const CAUSES={
  measurement_tool:{label:'抓点 / 测量工具异常',checks:['检查当前 Item 的 Edge / Caliper / Blob 抓点结果','检查 ROI、搜索区域与阈值','检查该 Item 独立图像处理是否导致特征变化']},
  item_vision_scheme:{label:'当前 Item 视觉方案稳定性偏弱',checks:['检查该 Item 的图像预处理','检查抓点工具和搜索范围','检查 Edge / Caliper / Threshold 参数稳定性']},
  shared_positioning:{label:'同图像组共用定位 / 基准异常',checks:['检查 PMAlign / 模板定位 XY 与 Angle','检查 Fixture 坐标系','检查共用基准点 / 基准线','确认原图与共用图像处理链']},
  mechanism_fixture:{label:'机构重复定位 / 产品姿态异常',checks:['检查放料姿态与乘坐定位','检查治具间隙、顶升、压合机构','检查 Fixture 整体偏移','对比各 Image Group 同一 Run 的变化']},
  template_match:{label:'模板匹配偶发偏移',checks:['检查 PMAlign 分数、XY、Angle','检查相似结构误匹配','缩小或优化模板搜索区域']},
  baseline:{label:'基准线 / 基准点不稳定',checks:['检查基准线抓取结果','检查基准 ROI 是否覆盖干扰边','检查基准与 Fixture 的依赖关系']},
  image_processing:{label:'图像处理参数敏感',checks:['检查亮度、对比度、滤波、阈值','确认不同 Run 图像处理输出是否稳定']}
};

function median(a){const x=[...a].sort((p,q)=>p-q); if(!x.length)return 0; const m=Math.floor(x.length/2); return x.length%2?x[m]:(x[m-1]+x[m])/2;}
function outlierStats(item){
  const v=(item.measurements||[]).map(Number).filter(Number.isFinite); if(v.length<4)return null;
  const med=median(v); const dev=v.map(x=>Math.abs(x-med)); const mad=median(dev) || (sampleStdev(v)/2) || 1e-12;
  let idx=0,max=-1; dev.forEach((d,i)=>{if(d>max){max=d;idx=i;}});
  const score=max/(mad+1e-12);
  return {index:idx,score,value:v[idx],median:med,mad};
}
function robustRun(item){ const s=outlierStats(item); return s && s.score>=5 ? {index:s.index,score:s.score,value:s.value,median:s.median} : null; }
function sameContext(a,b){return a.angle===b.angle&&a.station===b.station&&a.category===b.category&&a.product===b.product;}
function groupRunEvidence(target,all){
  const peers=all.filter(x=>sameContext(x,target));
  const affected=peers.map(x=>({x,run:robustRun(x)})).filter(o=>o.run);
  const byRun=new Map();
  for(const o of affected){const k=o.run.index; if(!byRun.has(k))byRun.set(k,[]); byRun.get(k).push(o.x);}
  let best={run:-1,items:[]}; for(const [run,items] of byRun) if(items.length>best.items.length)best={run,items};
  if(best.run<0)return null;
  const groups=[...new Set(best.items.map(x=>x.imageGroup).filter(Boolean))];
  const sameGroupPeers=peers.filter(x=>x.imageGroup===target.imageGroup);
  const sameGroupAffected=best.items.filter(x=>x.imageGroup===target.imageGroup);
  return {run:best.run,items:best.items,groups,allPeers:peers,sameGroupPeers,sameGroupAffected};
}
function itemAcrossProducts(target,all){
  const peers=all.filter(x=>x.angle===target.angle&&x.station===target.station&&x.category===target.category&&x.imageGroup===target.imageGroup&&x.item===target.item);
  const bad=peers.filter(x=>['conditional','rejected'].includes(x.status));
  return {total:peers.length,bad:bad.length,ratio:peers.length?bad.length/peers.length:0};
}
function cause(code,base,experience){
  const counts=experience?.globalCounts||{}; const project=experience?.projectCounts||{};
  const hist=Math.log1p(Number(counts[code]||0))+2*Math.log1p(Number(project[code]||0));
  return {code,label:CAUSES[code].label,score:base+Math.min(20,hist*3)};
}
function rank(primary,codes,experience){
  const out=codes.map(([code,base])=>cause(code,base,experience));
  // Strong primary evidence always remains first; history only reranks secondaries.
  const p=out.find(x=>x.code===primary); const rest=out.filter(x=>x!==p).sort((a,b)=>b.score-a.score);
  return [p,...rest].filter(Boolean).map(({score,...x})=>x);
}
function result(symptom,confidence,evidence,primary,causeDefs,experience){
  const causes=rank(primary,causeDefs,experience);
  const checks=[]; for(const c of causes.slice(0,3)) for(const x of CAUSES[c.code].checks) if(!checks.includes(x))checks.push(x);
  return {symptom,confidence,evidence,causes,checks:checks.slice(0,6)};
}

function diagnoseItem(target, allItems, experience={}){
  const ge=groupRunEvidence(target,allItems);
  if(ge && ge.groups.length>=2 && ge.items.length/Math.max(1,ge.allPeers.length)>=0.5){
    return result('global_run_sync','high',[
      \`Run \${ge.run+1} 在 \${ge.groups.length} 个独立 Image Group 出现同步偏移\`,
      \`同一放料 Run 影响 \${ge.items.length}/\${ge.allPeers.length} 个可比较 Item\`
    ],'mechanism_fixture', [['mechanism_fixture',100],['shared_positioning',72],['template_match',58],['measurement_tool',35]],experience);
  }
  if(ge && ge.sameGroupPeers.length>=3 && ge.sameGroupAffected.length/ge.sameGroupPeers.length>=0.5){
    return result('image_group_sync','high',[
      \`Run \${ge.run+1} 在同一 Image Group「\${target.imageGroup||'未命名'}」出现同步偏移\`,
      \`该 Image Group 影响 \${ge.sameGroupAffected.length}/\${ge.sameGroupPeers.length} 个 Item\`
    ],'shared_positioning', [['shared_positioning',100],['template_match',82],['baseline',78],['image_processing',54],['mechanism_fixture',45]],experience);
  }
  const cross=itemAcrossProducts(target,allItems);
  if(cross.total>=3 && cross.ratio>=0.6){
    return result('item_scheme_instability',cross.ratio>=0.8?'high':'medium',[
      \`同一 Item「\${target.item}」在 \${cross.bad}/\${cross.total} 个产品中重复性偏高\`,
      '异常跨产品复现，优先排查该 Item 共用的 VisionPro 测量方案'
    ],'item_vision_scheme', [['item_vision_scheme',100],['measurement_tool',82],['image_processing',68],['baseline',40]],experience);
  }
  const run=robustRun(target);
  if(run){
    return result('single_outlier','high',[
      \`Run \${run.index+1} 明显偏离当前 Item 其余重复测量值\`,
      '同上下文其他 Item 未形成足够的同步异常覆盖率'
    ],'measurement_tool', [['measurement_tool',100],['template_match',62],['image_processing',58],['mechanism_fixture',35]],experience);
  }
  const stats=outlierStats(target);
  if(stats && stats.score>=2.5){
    return result('mild_outlier','medium',[
      \`Run \${stats.index+1} 略偏离其余测量（偏离指数 \${stats.score.toFixed(1)}，未达强离群标准 5）\`,
      '整体波动仍偏高，但无法确认是单点偶发还是系统性分散'
    ],'measurement_tool', [['measurement_tool',100],['template_match',70],['image_processing',60],['mechanism_fixture',40]],experience);
  }
  return result('systematic_spread','low',[
    '整体 σ 偏高，且没有单一离群 Run，波动呈系统性分散',
    '建议从定位稳定性、图像处理一致性、机构重复定位三个方向排查'
  ],'image_processing', [['image_processing',100],['shared_positioning',82],['mechanism_fixture',70],['measurement_tool',55]],experience);
}

Object.assign(AOI,{diagnoseItem});
})(window.AOI);

(function(AOI){
const { buildItemKey } = AOI;

const rank={accepted:0,conditional:1,rejected:2,pending:3};
function compareRecords(beforeItems, afterItems, options={}){
  const epsilon=Number.isFinite(options.unchangedEpsilon)?options.unchangedEpsilon:0.01;
  const bmap=new Map(beforeItems.map(x=>[buildItemKey(x),x]));
  const amap=new Map(afterItems.map(x=>[buildItemKey(x),x]));
  const matched=[], beforeOnly=[], afterOnly=[];
  for(const [key,b] of bmap){
    const a=amap.get(key);
    if(!a){beforeOnly.push(b);continue;}
    const before=Number(b.metrics?.sixSigmaPercent), after=Number(a.metrics?.sixSigmaPercent), delta=after-before;
    let change;
    if(rank[a.status] < rank[b.status]) change='cross_grade_improvement';
    else if(rank[a.status] > rank[b.status]) change='cross_grade_worsening';
    else if(Math.abs(delta)<=epsilon) change='unchanged';
    else if(delta<0) change='improved';
    else change='worsened';
    matched.push({key,item:b.item,product:b.product,before,after,delta,beforeStatus:b.status,afterStatus:a.status,change,beforeItem:b,afterItem:a});
  }
  for(const [key,a] of amap) if(!bmap.has(key)) afterOnly.push(a);
  const summary={improved:0,worsened:0,unchanged:0,crossGradeImprovement:0,crossGradeWorsening:0};
  for(const m of matched){
    if(m.change==='improved')summary.improved++;
    else if(m.change==='worsened')summary.worsened++;
    else if(m.change==='unchanged')summary.unchanged++;
    else if(m.change==='cross_grade_improvement'){summary.improved++;summary.crossGradeImprovement++;}
    else if(m.change==='cross_grade_worsening'){summary.worsened++;summary.crossGradeWorsening++;}
  }
  return {matched,beforeOnly,afterOnly,summary};
}

Object.assign(AOI,{compareRecords});
})(window.AOI);

(function(AOI){

const DB_VERSION = 1;
const DB_NAME = 'aoi-lab-repeatability';
const STORES=['projects','records','experience','settings'];

function makeBackupPayload(data={}){
  return {
    schemaVersion: DB_VERSION,
    exportedAt: new Date().toISOString(),
    projects: Array.isArray(data.projects)?data.projects:[],
    records: Array.isArray(data.records)?data.records:[],
    experience: Array.isArray(data.experience)?data.experience:[],
    settings: Array.isArray(data.settings)?data.settings:[]
  };
}
function validateBackupPayload(p){
  return !!p && Number.isInteger(p.schemaVersion) && p.schemaVersion>0 && p.schemaVersion<=DB_VERSION && STORES.every(k=>Array.isArray(p[k]));
}

function openAoiDb(){
  if(typeof indexedDB==='undefined') return Promise.reject(new Error('IndexedDB unavailable'));
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB_NAME,DB_VERSION);
    req.onupgradeneeded=()=>{
      const db=req.result;
      if(!db.objectStoreNames.contains('projects')) db.createObjectStore('projects',{keyPath:'id'});
      if(!db.objectStoreNames.contains('records')) db.createObjectStore('records',{keyPath:'id'});
      if(!db.objectStoreNames.contains('experience')) db.createObjectStore('experience',{keyPath:'id'});
      if(!db.objectStoreNames.contains('settings')) db.createObjectStore('settings',{keyPath:'key'});
    };
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
  });
}
function request(req){return new Promise((res,rej)=>{req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error);});}
async function tx(store,mode,fn){const db=await openAoiDb();try{const t=db.transaction(store,mode);const out=await fn(t.objectStore(store));await new Promise((res,rej)=>{t.oncomplete=res;t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error||new Error('transaction aborted'));});return out;}finally{db.close();}}
async function listStore(store){return tx(store,'readonly',s=>request(s.getAll()));}
async function putStore(store,value){return tx(store,'readwrite',s=>request(s.put(value)));}
async function deleteStore(store,key){return tx(store,'readwrite',s=>request(s.delete(key)));}
async function saveProject(project){return putStore('projects',project);}
async function saveRecord(record){return putStore('records',record);}
async function saveExperience(entry){return putStore('experience',entry);}
async function getAllLocalData(){const [projects,records,experience,settings]=await Promise.all(STORES.map(listStore));return {projects,records,experience,settings};}
async function importBackupPayload(payload){
  if(!validateBackupPayload(payload)) throw new Error('无效或不兼容的 AOI LAB 备份');
  const db=await openAoiDb();
  try{
    for(const store of STORES){
      await new Promise((resolve,reject)=>{
        const t=db.transaction(store,'readwrite'); const s=t.objectStore(store); s.clear(); for(const row of payload[store]) s.put(row);
        t.oncomplete=resolve;t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||new Error('transaction aborted'));
      });
    }
  } finally {db.close();}
}
async function experienceCounts(analysisId){
  const rows=await listStore('experience'); const globalCounts={},projectCounts={};
  for(const r of rows){const code=r.actualCauseCode||r.systemCauseCode;if(!code)continue;globalCounts[code]=(globalCounts[code]||0)+1;const scope=String(r.analysisId||r.projectId||'');if(analysisId&&scope===String(analysisId))projectCounts[code]=(projectCounts[code]||0)+1;}
  return {globalCounts,projectCounts};
}

Object.assign(AOI,{DB_VERSION,DB_NAME,makeBackupPayload,validateBackupPayload,openAoiDb,listStore,putStore,deleteStore,saveProject,saveRecord,saveExperience,getAllLocalData,importBackupPayload,experienceCounts});
})(window.AOI);

(function(AOI){
const { readXlsxArrayBuffer, parseWorkbook, inferSheetMeta, analyzeParsedItems, summarizeAnalysis, buildItemKey, diagnoseItem, compareRecords, listStore, deleteStore, saveProject, saveRecord, saveExperience, getAllLocalData, makeBackupPayload, importBackupPayload, experienceCounts } = AOI;





const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
/** 被 AOI LAB 工作台以内嵌方式挂载时由宿主置位；独立 HTML 双击打开时为 false。 */
const EMBEDDED=!!window.__AOI_EMBEDDED__;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(v,d=2)=>Number.isFinite(Number(v))?Number(v).toFixed(d):'—';
const statusLabel={accepted:'完全认可',conditional:'条件认可',rejected:'不认可',pending:'待确认'};
const statusClass={accepted:'accepted',conditional:'conditional',rejected:'rejected',pending:'pending'};
const causeOptions={measurement_tool:'抓点 / 测量工具异常',item_vision_scheme:'Item 视觉方案稳定性偏弱',shared_positioning:'同图像组共用定位 / 基准异常',mechanism_fixture:'机构重复定位 / 产品姿态异常',template_match:'模板匹配偶发偏移',baseline:'基准线 / 基准点不稳定',image_processing:'图像处理参数敏感'};
const patternMeta={
  global_run_sync:{label:'跨图像组同步漂移',explain:'同一 Run 在多个独立 Image Group 同步偏移，指向放料 / 机构层面的共性因素'},
  image_group_sync:{label:'同图像组同步漂移',explain:'同一 Run 在同一 Image Group 内多个 Item 同步偏移，指向共用定位 / 基准'},
  item_scheme_instability:{label:'跨产品复现',explain:'同一 Item 在多个产品中重复性都偏高，指向该 Item 共用的视觉测量方案'},
  single_outlier:{label:'单点离群',explain:'某个 Run 明显偏离其余测量值，指向偶发的抓点 / 匹配异常'},
  mild_outlier:{label:'疑似单点离群',explain:'某个 Run 略偏离，但未达到强离群标准，需结合趋势图与现场判断'},
  systematic_spread:{label:'系统性分散',explain:'整体波动偏高且无单一离群点，指向定位 / 图像处理 / 机构稳定性'},
  unstable_unspecified:{label:'暂未形成明确模式',explain:'数据不足以形成明确模式，建议结合趋势图与现场观察'}
};

const state={
  records:[],experience:[],recordCenterTab:'records',recordScope:'all',validationExpanded:false,before:null,after:null,beforeBuffer:null,afterBuffer:null,
  beforeFileName:'',afterFileName:'',selectedKey:null,toleranceRules:{},ignoredSheets:new Set(),
  filters:{angle:'全部',station:'全部',category:'全部',imageGroup:'全部',product:'全部',status:'全部'},onlyAnomalyHeatmap:true,
  pendingImport:null,sheetOverrides:{}
};

function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.remove('hidden');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.add('hidden'),3200);}
function activate(name){$$('.tab').forEach(x=>x.classList.toggle('active',x.dataset.panel===name));$$('.panel').forEach(x=>x.classList.toggle('active',x.id==='panel-'+name));if(!EMBEDDED)window.scrollTo({top:0,behavior:'smooth'});}
function unique(items,key){return [...new Set(items.map(x=>String(x[key]??'').trim()).filter(Boolean))];}
function effectiveIssues(obj=state.before){if(!obj)return[];return obj.issues.filter(i=>!(i.sheet&&state.ignoredSheets.has(i.sheet)));}
function fileStem(name){return String(name||'').trim().replace(/\\.[^.]+$/,'').trim();}
function normalizeAnalysisId(name){return fileStem(name).replace(/\\s+/g,' ').toLowerCase();}
function currentAnalysisName(){return state.before?fileStem(state.before.fileName):fileStem(state.beforeFileName);}
function currentAnalysisId(){return normalizeAnalysisId(currentAnalysisName());}
function recordAnalysisId(record){return String(record?.analysisId||normalizeAnalysisId(record?.sourceFileName||'')||record?.projectId||'');}
function currentRecords(){const id=currentAnalysisId();return id?state.records.filter(r=>recordAnalysisId(r)===id):[];}

async function refreshLocalData(){
  try{state.records=await listStore('records');}catch{state.records=[];}
  try{state.experience=await listStore('experience');}catch{state.experience=[];}
  renderCompare();renderRecordCenter();
}

async function buildParsedObj(buffer,fileName,overrides,target='before'){
  const workbook=await readXlsxArrayBuffer(buffer);
  const parsed=parseWorkbook(workbook,{categoryToleranceRules:state.toleranceRules,sheetMetaOverride:overrides||{}});
  const items=analyzeParsedItems(parsed.items);
  const obj={fileName,workbook,items,issues:parsed.issues,meta:parsed.meta,loadedAt:new Date().toISOString()};
  obj.summary=summarizeAnalysis(items,target==='before'?effectiveIssues({...obj}):parsed.issues);
  return obj;
}
function commitBefore(obj,buffer,fileName){
  state.before=obj;state.beforeBuffer=buffer;state.beforeFileName=fileName;state.validationExpanded=false;state.ignoredSheets.clear();state.after=null;state.afterBuffer=null;state.afterFileName='';state.filters={angle:'全部',station:'全部',category:'全部',imageGroup:'全部',product:'全部',status:'全部'};
  const first=obj.summary.anomalies[0]||obj.items.find(x=>x.status!=='pending')||obj.items[0];state.selectedKey=first?buildItemKey(first):null;
}
function commitAfter(obj,buffer,fileName){state.after=obj;state.afterBuffer=buffer;state.afterFileName=fileName;}
function buildSheetRows(workbook,items){
  const names=(workbook.sheetNames||[]).filter(name=>(workbook.sheetMeta?.[name]?.state||'visible')==='visible');
  const bySheet=new Map();
  for(const it of items){const list=bySheet.get(it.sheet)||[];list.push(it);bySheet.set(it.sheet,list);}
  return names.map(sheet=>{
    const meta=inferSheetMeta(sheet,{});
    const confidence=(meta.angle&&meta.station&&meta.category)?'high':'low';
    return {sheet,angle:meta.angle,station:meta.station,category:meta.category,itemCount:(bySheet.get(sheet)||[]).length,confidence};
  });
}
function showSheetConfirm(){const m=$('#sheetConfirmModal');if(m)m.classList.remove('hidden');}
function hideSheetConfirm(){const m=$('#sheetConfirmModal');if(m)m.classList.add('hidden');}
function renderSheetConfirm(){
  const p=state.pendingImport;if(!p)return;
  $('#sheetConfirmCount').textContent=String(p.sheetRows.length);
  $('#sheetConfirmBody').innerHTML=p.sheetRows.map((r,i)=>{
    const badge=r.confidence==='high'?'<span class="conf-badge high">高</span>':'<span class="conf-badge low">低</span>';
    return \`<tr class="sheet-confirm-row" data-idx="\${i}"><td class="idx">\${i+1}</td><td class="sheet-name" title="\${esc(r.sheet)}">\${esc(r.sheet)}</td><td><input class="sc-input" data-field="angle" value="\${esc(r.angle)}" aria-label="角度" /></td><td><input class="sc-input" data-field="station" value="\${esc(r.station)}" aria-label="乘座位置" /></td><td><input class="sc-input" data-field="category" value="\${esc(r.category)}" aria-label="类别" /></td><td class="conf">\${badge}</td><td class="count">\${r.itemCount}</td></tr>\`;
  }).join('');
  $('#btnSheetConfirm').textContent=\`确认导入（\${p.sheetRows.length} 个 Sheet）\`;
  $$('#sheetConfirmBody .sc-input').forEach(input=>{
    input.addEventListener('input',()=>{
      const tr=input.closest('tr');if(!tr)return;
      const init=p.initialRows[+tr.dataset.idx];if(!init)return;
      const changed=init.angle!==tr.querySelector('[data-field="angle"]').value.trim()||init.station!==tr.querySelector('[data-field="station"]').value.trim()||init.category!==tr.querySelector('[data-field="category"]').value.trim();
      tr.classList.toggle('modified',changed);
    });
  });
}
function collectSheetOverrides(){
  const overrides={};const p=state.pendingImport;if(!p)return overrides;
  $$('.sheet-confirm-row').forEach(tr=>{
    const row=p.sheetRows[+tr.dataset.idx];if(!row)return;
    const init=p.initialRows[+tr.dataset.idx]||{};
    const o={};
    for(const f of ['angle','station','category']){
      const v=tr.querySelector(\`[data-field="\${f}"]\`)?.value.trim()||'';
      if(v!==init[f])o[f]=v;
    }
    if(Object.keys(o).length)overrides[row.sheet]=o;
  });
  return overrides;
}
function cancelSheetImport(){hideSheetConfirm();state.pendingImport=null;}
function reselectSheetConfirm(){hideSheetConfirm();state.pendingImport=null;const input=$('#beforeFileInput');if(input){input.value='';input.click();}}
async function confirmSheetImport(){
  const p=state.pendingImport;if(!p)return;
  const overrides=collectSheetOverrides();
  state.sheetOverrides=overrides;
  hideSheetConfirm();state.pendingImport=null;
  try{
    toast('正在按确认后的识别结果重新解析…');
    const obj=await buildParsedObj(p.buffer,p.fileName,state.sheetOverrides,'before');
    commitBefore(obj,p.buffer,p.fileName);
    renderAll();
    toast('分析完成，已按确认后的识别结果导入');
  }catch(e){console.error(e);toast('解析失败：'+e.message);}
}

async function parseAnalysis(buffer,fileName,target='before',opts={}){
  if(target==='before' && !opts.skipConfirm){
    // 第一次导入：先让用户确认识别结果再提交；之后改公差重解析不弹窗
    const obj=await buildParsedObj(buffer,fileName,{},'before');
    state.sheetOverrides={};
    state.pendingImport={buffer,fileName,obj,sheetRows:buildSheetRows(obj.workbook,obj.items)};
    state.pendingImport.initialRows=state.pendingImport.sheetRows.map(r=>({angle:r.angle,station:r.station,category:r.category}));
    renderSheetConfirm();showSheetConfirm();
    return;
  }
  const obj=await buildParsedObj(buffer,fileName,opts.sheetMetaOverride||state.sheetOverrides,target);
  if(target==='before')commitBefore(obj,buffer,fileName);else commitAfter(obj,buffer,fileName);
  renderAll();
}

async function loadFile(file,target){
  if(!file)return;if(!/\\.xlsx$/i.test(file.name)){toast('请选择 .xlsx 文件');return;}
  try{
    toast('正在本地解析 Excel…');
    const buf=await file.arrayBuffer();
    await parseAnalysis(buf,file.name,target);
    if(target==='after')toast('调整后结果已加入');
  }catch(e){console.error(e);toast('解析失败：'+e.message);}
}

function updateSummary(){if(!state.before)return;state.before.summary=summarizeAnalysis(state.before.items,effectiveIssues());}

function renderHeader(){
  const obj=state.before;
  $('#beforeFileName').textContent=obj?obj.fileName:'尚未导入 Excel';
  if(!obj){
    $('#beforeFileSub').textContent='选择一份 .xlsx 重复性表；文件名将作为本次分析名称，本地解析，不上传';
    $('#headerStatus').textContent='待导入';$('#headerStatus').className='strip-value status-text pending';$('#headerStatusSub').textContent='—';return;
  }
  const products=unique(obj.items,'product').length,runs=Math.max(0,...obj.items.map(x=>x.measurements.length));
  $('#beforeFileSub').textContent=\`\${obj.meta.sheetCount} Sheet · \${products} 产品 · \${obj.items.length.toLocaleString()} Item · \${runs} Run · 导入于 \${new Date(obj.loadedAt).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}\`;
  const sum=obj.summary;$('#headerStatus').textContent=statusLabel[sum.overall];$('#headerStatus').className=\`strip-value status-text \${statusClass[sum.overall]}\`;$('#headerStatusSub').textContent=sum.maxSixSigma==null?'无可计算数据':\`MAX 6σ \${fmt(sum.maxSixSigma)}%\`;
}

function emptyImport(){return \`<div class="empty-main"><h3>先导入一份重复性 Excel</h3><p>工具会在本地读取原始 Run 数据，重新计算 AVG / MAX / MIN / GAP / σ / 6σ。结构或公差不确定时会标记“待确认”，不会偷偷猜。</p><div class="compact-actions" style="justify-content:center"><button class="btn primary" id="emptyChoose">选择 Excel</button><button class="btn cyan" id="btnDemo">加载示例数据</button></div></div>\`;}
function dominantRisk(rows,key){
  const counts=new Map();rows.forEach(row=>{const value=String(row?.[key]??'').trim();if(value)counts.set(value,(counts.get(value)||0)+1);});
  let best=null;for(const [value,count] of counts){if(!best||count>best.count)best={value,count};}return best;
}
function buildRiskSummary(items){
  const valid=(items||[]).filter(x=>Number.isFinite(Number(x?.metrics?.sixSigmaPercent)));
  const sorted=[...valid].sort((a,b)=>Number(b.metrics.sixSigmaPercent)-Number(a.metrics.sixSigmaPercent));
  const accepted=sorted.filter(x=>Number(x.metrics.sixSigmaPercent)<10);
  const attention=sorted.filter(x=>Number(x.metrics.sixSigmaPercent)>=10&&Number(x.metrics.sixSigmaPercent)<15);
  const critical=sorted.filter(x=>Number(x.metrics.sixSigmaPercent)>=15&&Number(x.metrics.sixSigmaPercent)<20);
  const rejected=sorted.filter(x=>Number(x.metrics.sixSigmaPercent)>=20);
  const risk=[...attention,...critical,...rejected].sort((a,b)=>Number(b.metrics.sixSigmaPercent)-Number(a.metrics.sixSigmaPercent));
  const maxSixSigma=sorted.length?Number(sorted[0].metrics.sixSigmaPercent):null;
  return {total:valid.length,acceptedCount:accepted.length,attentionCount:attention.length,riskCount:risk.length,criticalCount:critical.length,rejectedCount:rejected.length,riskRatio:valid.length?risk.length/valid.length:0,maxSixSigma,gapToReject:maxSixSigma==null?null:Math.round(Math.max(0,20-maxSixSigma)*100)/100,topItem:sorted[0]||null,focusProduct:dominantRisk(risk,'product'),focusImageGroup:dominantRisk(risk,'imageGroup'),riskItems:risk,criticalItems:critical};
}
function riskDistributionRow(label,count,total,kind=''){const width=total?Math.max(count?2:0,Math.min(100,count/total*100)):0;return \`<div class="risk-dist-row \${kind}"><div>\${label}</div><div class="risk-dist-track"><div class="risk-dist-fill" style="width:\${width}%"></div></div><div class="risk-dist-count">\${count}</div></div>\`;}

function anomalyCards(items){
  if(!items.length)return \`<div class="anomaly-list"><div class="anomaly-head">没有 ≥10% 的异常 Item</div></div>\`;
  const badge=x=>\`<span class="status-text \${statusClass[x.status]}" style="font-size:12px;margin-left:8px">\${statusLabel[x.status]}</span>\`;
  return \`<div class="anomaly-list"><div class="anomaly-head">重点异常 · 按严重度降序（前 \${Math.min(8,items.length)} / \${items.length}）</div>\${items.slice(0,8).map((x,i)=>\`<div class="anomaly-item" data-select-key="\${esc(buildItemKey(x))}"><div class="rank \${i===1?'secondary':i===2?'third':''}">\${i+1}</div><div><div class="item-name">\${esc(x.item)}\${badge(x)}</div><div class="item-sub">\${esc([x.product,x.angle,x.station,x.category].filter(Boolean).join(' · '))}</div></div><div class="item-value">\${fmt(x.metrics?.sixSigmaPercent)}%</div><div class="bar"><span style="width:\${Math.min(100,(x.metrics?.sixSigmaPercent||0)*4)}%"></span></div></div>\`).join('')}</div>\`;
}
function renderOverview(){
  const el=$('#overviewContent');if(!state.before){el.innerHTML=emptyImport();bindDynamic();return;}
  const sum=state.before.summary,r=buildRiskSummary(state.before.items),overall=statusLabel[sum.overall];
  const gapCopy=r.maxSixSigma==null?'暂无数据':r.maxSixSigma>=20?\`已超过 20% 不认可线 \${fmt(r.maxSixSigma-20)}%\`:\`距 20% 不认可线 \${fmt(r.gapToReject)}%\`;
  const riskPct=r.total?fmt(r.riskRatio*100,1):'0.0',fp=r.focusProduct,fg=r.focusImageGroup,top=r.topItem;
  const productShare=fp&&r.riskCount?fmt(fp.count/r.riskCount*100,1):'0.0',groupShare=fg&&r.riskCount?fmt(fg.count/r.riskCount*100,1):'0.0';
  const nextTitle=r.rejectedCount?\`先处理 \${r.rejectedCount} 个 ≥20% 不认可 Item\`:r.criticalCount?\`先处理 \${r.criticalCount} 个 15%~20% 临界项\`:top?\`先看 \${top.item} · \${fmt(top.metrics.sixSigmaPercent)}%\`:'当前无需优先处理异常';
  const nextCopy=r.rejectedCount?'不认可项优先级最高，处理完成后再回看临界风险。':r.criticalCount?'临界项最接近不认可线，建议先确认是否集中在同一测量方案或图像区域。':r.riskCount?'当前风险主要在 10%~15% 区间，可从 MAX 6σ Item 开始确认。':'全部可计算 Item 均低于 10%，保持现有方案并按需要留存测试记录。';
  const verdict=r.rejectedCount?\`存在 \${r.rejectedCount} 个 ≥20% 不认可 Item，建议优先处理。\`:r.criticalCount?\`存在 \${r.criticalCount} 个 15%~20% 临界项，建议进一步定位风险项。\`:r.riskCount?\`风险主要集中在 10%~15% 区间（\${r.riskCount} 项）。\`:'所有可计算 Item 均低于 10%，当前方案通过。';
  const statusNote=sum.overall==='pending'?'存在关键数据待确认；以下风险摘要基于已确认数据。':'验收标准不变，下面只突出值得优先处理的风险。';
  el.innerHTML=\`<div class="overview-hero">
    <div class="overview-hero-copy">
      <div class="status-row"><span class="overview-status-pill">\${esc(overall)}</span><span style="font-size:13px;color:var(--muted);font-weight:800">\${esc(statusNote)}</span></div>
      <div class="verdict">\${verdict}</div>
      <div class="risk-next" style="margin-top:12px"><strong>\${esc(nextTitle)}</strong><span>\${esc(nextCopy)}</span></div>
    </div>
    <div class="overview-hero-max"><div class="label">MAX 6σ</div><div class="value">\${r.maxSixSigma==null?'—':fmt(r.maxSixSigma)+'%'}</div><div class="sub">\${esc(gapCopy)}</div></div>
  </div>
  \${overviewValidationHtml()}
  <div class="overview-grid"><div>
    \${anomalyCards(sum.anomalies)}
    <div class="hero-actions"><button class="btn primary" id="btnDiagnoseWorst">诊断最严重项 →</button><button class="btn cyan" data-jump="locate">去定位异常 →</button><button class="linklike" data-jump="locate">查看完整异常列表 ›</button></div>
  </div><div class="card soft risk-box">
    <div class="risk-section"><div class="risk-section-title">风险分布</div>
      \${riskDistributionRow('&lt;10%',r.acceptedCount,r.total,'accepted')}
      \${riskDistributionRow('10%~15%',r.attentionCount,r.total,'attention')}
      \${riskDistributionRow('15%~20%',r.criticalCount,r.total,'critical')}
      \${riskDistributionRow('≥20%',r.rejectedCount,r.total,'rejected')}
      <div class="small-note" style="margin-top:10px">\${r.total?\`\${r.acceptedCount} / \${r.total} 个 Item 低于 10%；风险项仅占 \${riskPct}%。\`:'暂无可计算 Item。'}</div>
    </div>
    <div class="risk-section"><div class="risk-section-title">集中位置</div><div class="risk-location-grid">
      <div class="risk-location-card"><div class="k">产品</div><div class="v">\${fp?esc(fp.value):'—'}</div><div class="s">\${fp?\`\${fp.count} / \${r.riskCount} 风险项 · \${productShare}%\`:'无明显产品聚集'}</div></div>
      <div class="risk-location-card"><div class="k">检测区域</div><div class="v">\${fg?esc(fg.value):'—'}</div><div class="s">\${fg?\`\${fg.count} / \${r.riskCount} 风险项 · \${groupShare}%\`:'无明显区域聚集'}</div></div>
    </div></div>
  </div></div>
  <div id="overviewValidationDetails" class="overview-validation-details \${state.validationExpanded?'':'hidden'}">\${validationDetailsHtml()}</div>\`;bindDynamic();
}
function filteredItems(){if(!state.before)return[];const f=state.filters;return state.before.items.filter(x=>(f.angle==='全部'||x.angle===f.angle)&&(f.station==='全部'||x.station===f.station)&&(f.category==='全部'||x.category===f.category)&&(f.imageGroup==='全部'||x.imageGroup===f.imageGroup)&&(f.product==='全部'||x.product===f.product)&&(f.status==='全部'||x.status===f.status));}
function filterSelect(key,label,items){const values=unique(items,key);return \`<div class="field"><label>\${label}</label><select data-filter="\${key}"><option>全部</option>\${values.map(v=>\`<option \${state.filters[key]===v?'selected':''}>\${esc(v)}</option>\`).join('')}</select></div>\`;}
function renderHeatmap(items){
  const withMetrics=items.filter(x=>x.metrics),products=unique(withMetrics,'product');
  const worstByName=new Map();withMetrics.forEach(x=>{const v=x.metrics.sixSigmaPercent,old=worstByName.get(x.item);if(old==null||v>old)worstByName.set(x.item,v);});
  let names=unique(withMetrics,'item');if(state.onlyAnomalyHeatmap){names=[...worstByName.entries()].filter(([,v])=>v>=10).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([name])=>name);}
  const cellMap=new Map();withMetrics.forEach(x=>{const k=\`\${x.product}|\${x.item}\`,old=cellMap.get(k);if(!old||x.metrics.sixSigmaPercent>old.metrics.sixSigmaPercent)cellMap.set(k,x);});
  return \`<div class="heatmap-card"><div class="heatmap-head"><div><div class="heatmap-title">6σ 分布矩阵（产品 × Item）</div><div class="small-note">默认只展示当前筛选范围内 MAX 6σ 最高的 12 个风险 Item；表头与产品列固定，表格内部横向滚动。</div></div><div class="compact-actions"><button class="mini-btn ghost" id="btnHeatMode">\${state.onlyAnomalyHeatmap?'显示全部 Item':'只看重点异常'}</button></div></div><div class="legend"><span><i style="background:#E7F8F6"></i>&lt;10% 完全认可</span><span><i style="background:#FFF1DD"></i>10%~&lt;20% 条件认可</span><span><i style="background:#FFF0EE"></i>≥20% 不认可</span></div><div class="heat-scroll" style="margin-top:12px"><table class="heatmap-table"><thead><tr><th>产品 \\ Item</th>\${names.map(n=>\`<th>\${esc(n)}</th>\`).join('')}</tr></thead><tbody>\${products.map(p=>\`<tr><td>\${esc(p||'—')}</td>\${names.map(n=>{const x=cellMap.get(\`\${p}|\${n}\`);if(!x)return'<td class="n">—</td>';const c=x.status==='accepted'?'g':x.status==='conditional'?'y':x.status==='rejected'?'r':'n';return \`<td class="\${c} heat-cell \${buildItemKey(x)===state.selectedKey?'selected':''}" data-select-key="\${esc(buildItemKey(x))}">\${fmt(x.metrics.sixSigmaPercent,1)}%</td>\`;}).join('')}</tr>\`).join('')}</tbody></table></div></div>\`;
}
function renderLocate(){
  const el=$('#locateContent');if(!state.before){el.innerHTML=emptyImport();bindDynamic();return;}const base=state.before.items,items=filteredItems();
  const abnormal=items.filter(x=>x.metrics&&(x.status==='conditional'||x.status==='rejected')).sort((a,b)=>b.metrics.sixSigmaPercent-a.metrics.sixSigmaPercent);
  el.innerHTML=\`<div class="filter-row">\${filterSelect('angle','角度',base)}\${filterSelect('station','乘坐',base)}\${filterSelect('category','检测类别',base)}\${filterSelect('product','产品',base)}<div class="field"><label>状态</label><select data-filter="status"><option value="全部">全部</option><option value="rejected" \${state.filters.status==='rejected'?'selected':''}>不认可</option><option value="conditional" \${state.filters.status==='conditional'?'selected':''}>条件认可</option><option value="accepted" \${state.filters.status==='accepted'?'selected':''}>完全认可</option><option value="pending" \${state.filters.status==='pending'?'selected':''}>待确认</option></select></div></div>
  <div class="locate-stack">\${renderHeatmap(items)}<div class="simple-list locate-anomaly"><h3>重点异常 · \${abnormal.length}</h3>\${abnormal.slice(0,6).map((x,i)=>\`<div class="simple-row" data-select-key="\${esc(buildItemKey(x))}"><div class="num">\${i+1}</div><div><div class="name">\${esc(x.item)}</div><div class="meta">\${esc(x.product||'')}</div></div><div class="context">\${esc([x.angle,x.station,x.category].filter(Boolean).join(' · '))}</div><div class="val">\${fmt(x.metrics.sixSigmaPercent,1)}%</div></div>\`).join('')||'<div style="padding:20px" class="small-note">当前筛选没有 ≥10% 的异常。</div>'}<div style="padding:16px 18px;display:flex;gap:12px;justify-content:flex-end"><button class="btn cyan" id="btnDiagnoseSelected" \${state.selectedKey?'':'disabled'}>诊断选中 Item</button><button class="btn" id="btnShowAllAbnormal">展开全部 Item</button></div></div></div>\`;bindDynamic();
}

function selectedItem(){if(!state.before)return null;return state.before.items.find(x=>buildItemKey(x)===state.selectedKey)||state.before.summary.anomalies[0]||state.before.items[0]||null;}
function trendSvg(item){
  const v=item.measurements.map(Number).filter(Number.isFinite);if(!v.length)return'';
  const w=720,h=340,padL=66,padR=28,padT=28,padB=48;
  const avg=item.metrics?.avg??v.reduce((a,b)=>a+b,0)/v.length;const sigma=item.metrics?.sigma||0;
  const measuredMin=Math.min(...v),measuredMax=Math.max(...v);const boundMin=Math.min(measuredMin,avg-3*sigma),boundMax=Math.max(measuredMax,avg+3*sigma);
  const rawSpan=Math.max(boundMax-boundMin,Math.abs(avg)*0.002,0.001);const lo=boundMin-rawSpan*.12,hi=boundMax+rawSpan*.12;
  const x=i=>padL+(w-padL-padR)*(v.length===1?0.5:i/(v.length-1));const y=n=>padT+(h-padT-padB)*(1-(n-lo)/(hi-lo));
  const points=v.map((n,i)=>\`\${x(i)},\${y(n)}\`).join(' ');const yAvg=y(avg),upValue=avg+3*sigma,dnValue=avg-3*sigma,up=y(upValue),dn=y(dnValue);
  const ticks=Array.from({length:5},(_,i)=>hi-(hi-lo)*i/4);
  const pointNodes=v.map((n,i)=>{const delta=n-avg;const z=sigma?delta/sigma:0;const aria=\`Run \${i+1}，测量值 \${fmt(n,4)}，相对平均值 \${delta>=0?'+':''}\${fmt(delta,4)}\`;return \`<circle class="trend-point" tabindex="0" role="img" aria-label="\${aria}" data-run="\${i+1}" data-value="\${n}" data-avg="\${avg}" data-delta="\${delta}" data-z="\${z}" cx="\${x(i)}" cy="\${y(n)}" r="5" fill="#FF9D2E" stroke="#fff" stroke-width="2"/>\`;}).join('');
  return \`<div class="trend-chart-shell" data-trend-chart><svg viewBox="0 0 \${w} \${h}" width="100%" height="340" aria-label="重复测量趋势图"><rect width="\${w}" height="\${h}" fill="#fff"/><g stroke="#DCE6EA" stroke-width="1">\${ticks.map(t=>\`<line x1="\${padL}" y1="\${y(t)}" x2="\${w-padR}" y2="\${y(t)}"/>\`).join('')}<line x1="\${padL}" y1="\${padT}" x2="\${padL}" y2="\${h-padB}"/><line x1="\${padL}" y1="\${h-padB}" x2="\${w-padR}" y2="\${h-padB}"/></g>\${ticks.map(t=>\`<text x="\${padL-10}" y="\${y(t)+4}" text-anchor="end" font-size="11" fill="#5A7489">\${fmt(t,4)}</text>\`).join('')}<line x1="\${padL}" y1="\${yAvg}" x2="\${w-padR}" y2="\${yAvg}" stroke="#24D4D3" stroke-width="2"/><line x1="\${padL}" y1="\${up}" x2="\${w-padR}" y2="\${up}" stroke="#FF9D2E" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="\${padL}" y1="\${dn}" x2="\${w-padR}" y2="\${dn}" stroke="#FF9D2E" stroke-width="1.5" stroke-dasharray="6 5"/><polyline fill="none" stroke="#0B6F8B" stroke-width="3" points="\${points}"/><line class="trend-hover-guide" x1="\${padL}" x2="\${padL}" y1="\${padT}" y2="\${h-padB}"/>\${pointNodes}\${v.map((_,i)=>\`<text x="\${x(i)}" y="\${h-17}" text-anchor="middle" font-size="11" fill="#5A7489">\${i+1}</text>\`).join('')}<text x="8" y="\${yAvg+4}" font-size="11" fill="#168F99">AVG</text><text x="8" y="\${up+4}" font-size="11" fill="#D87A16">+3σ</text><text x="8" y="\${dn+4}" font-size="11" fill="#D87A16">-3σ</text></svg><div class="trend-tooltip" role="status" aria-live="polite"><div class="tt-title">Run —</div><div class="tt-row"><span>测量值</span><b data-tt-value>—</b></div><div class="tt-row"><span>AVG</span><b data-tt-avg>—</b></div><div class="tt-row"><span>偏差</span><b class="tt-accent" data-tt-delta>—</b></div><div class="tt-row"><span>位置</span><b data-tt-z>—</b></div></div></div>\`;
}
function trendRunTable(item){
  const values=item.measurements.map(Number).filter(Number.isFinite);if(!values.length)return'';const avg=item.metrics?.avg??values.reduce((a,b)=>a+b,0)/values.length;const sigma=item.metrics?.sigma||0;
  return \`<div class="trend-run-wrap"><table class="trend-run-table" aria-label="原始 Run 数据"><thead><tr><th>Run</th>\${values.map((_,i)=>\`<th data-run-cell="\${i+1}">\${i+1}</th>\`).join('')}</tr></thead><tbody><tr><td>测量值</td>\${values.map((n,i)=>\`<td data-run-cell="\${i+1}">\${fmt(n,4)}</td>\`).join('')}</tr></tbody></table></div><div class="trend-legend"><span><i class="legend-line"></i>实测值</span><span><i class="legend-line avg"></i>AVG \${fmt(avg,4)}</span><span><i class="legend-line sigma"></i>AVG ± 3σ \${fmt(avg-3*sigma,4)} ~ \${fmt(avg+3*sigma,4)}</span></div>\`;
}
async function renderDiagnose(){
  const el=$('#diagnoseContent');const item=selectedItem();if(!item){el.innerHTML=emptyImport();bindDynamic();return;}const exp=await experienceCounts(currentAnalysisId()).catch(()=>({}));const d=diagnoseItem(item,state.before.items,exp);item._diagnostic=d;const m=item.metrics;
  const projectExperienceCount=Object.values(exp?.projectCounts||{}).reduce((a,b)=>a+Number(b||0),0);const globalExperienceCount=Object.values(exp?.globalCounts||{}).reduce((a,b)=>a+Number(b||0),0);
  const causeSelect=\`<select id="actualCause">\${Object.entries(causeOptions).map(([k,v])=>\`<option value="\${k}" \${k===d.causes[0]?.code?'selected':''}>\${esc(v)}</option>\`).join('')}</select>\`;
  el.innerHTML=\`<div style="font-size:20px;font-weight:900;margin-bottom:14px">\${esc(item.item)} · \${esc([item.product,item.angle,item.station,item.category,item.imageGroup].filter(Boolean).join(' · '))}</div><div class="metric-strip">\${[['AVG',m?.avg],['MAX',m?.max],['MIN',m?.min],['GAP',m?.gap],['σ',m?.sigma],['6σ',m?.sixSigmaPercent]].map(([k,v],i)=>\`<div class="metric \${i===5&&item.status==='rejected'?'bad':''}"><div class="m-k">\${k}</div><div class="m-v">\${v==null?'—':fmt(v,i===5?2:4)}\${i===5&&v!=null?'%':''}</div></div>\`).join('')}</div><div class="diag-layout"><div class="panel-box diag-chart-card"><div class="diag-chart-head"><h3>重复测量趋势（Run 1 ~ Run \${item.measurements.length}）</h3><span class="diag-chart-hint">鼠标悬停 / 键盘聚焦查看数据</span></div>\${trendSvg(item)}\${trendRunTable(item)}<div class="small-note" style="margin-top:10px">蓝线：实测值；Cyan：AVG；橙色虚线：AVG ± 3σ。原始 Run 数据不会被自动删除。</div></div><div class="panel-box diag-result-card"><div class="diag-title"><h3 style="margin:0">数据呈现的模式</h3><div class="diag-badge">证据强度：\${d.confidence==='high'?'强':d.confidence==='medium'?'中':'弱'}</div></div><div style="font-size:26px;font-weight:900;margin-bottom:6px">\${esc(patternMeta[d.symptom]?.label||'暂未形成明确模式')}</div><div class="small-note" style="margin-bottom:12px">\${esc(patternMeta[d.symptom]?.explain||'')}</div><div style="font-weight:900">证据</div><ul class="diagnosis-evidence">\${d.evidence.map(x=>\`<li>\${esc(x)}</li>\`).join('')}</ul><div style="font-weight:900;margin-top:16px">建议排查方向</div><div>\${d.causes.slice(0,3).map((c,i)=>\`<span class="cause-chip">\${i+1}. \${esc(c.label)}</span>\`).join('')}</div><div style="font-weight:900;margin-top:16px">优先检查</div><ol class="check-list">\${d.checks.slice(0,5).map(x=>\`<li>\${esc(x)}</li>\`).join('')}</ol></div></div><div class="panel-box experience-panel"><div class="experience-panel-head"><div><h3>现场确认 / 经验记录</h3><div class="small-note" style="margin-top:5px">确认系统判断或修正实际原因，保存后会写入本机工程经验数据，用于后续诊断候选原因排序。</div></div><div class="experience-meta">当前文件 \${projectExperienceCount} 条经验<br>本机累计 \${globalExperienceCount} 条经验</div></div><div class="experience-grid"><div class="field"><label>现场确认的实际原因</label>\${causeSelect}</div><div class="field"><label>处理备注</label><textarea id="experienceNote" maxlength="500" placeholder="例如：PMAlign 正常，实际是基准线 ROI 抓到旁边结构…"></textarea></div><div class="experience-buttons"><button class="btn cyan" id="btnCorrect" type="button">✓ 判断正确</button><button class="btn primary" id="btnSaveExperience" type="button">保存经验</button></div></div><div class="small-note experience-footnote">“判断正确”会直接记录系统第一判断；“保存经验”会记录你选择的实际原因与备注。</div></div>\`;bindDynamic();
}

function compareHtml(cmp){
  const top=[...cmp.matched].sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta)).slice(0,12);return \`<div class="compare-grid"><div class="panel-box"><h3>匹配结果 · \${cmp.matched.length} Item</h3><div class="raw-table-wrap"><table class="delta-table"><thead><tr><th>Item</th><th>Product</th><th>Before</th><th>After</th><th>变化</th><th>结论</th></tr></thead><tbody>\${top.map(x=>\`<tr><td>\${esc(x.item)}</td><td>\${esc(x.product)}</td><td>\${fmt(x.before)}%</td><td>\${fmt(x.after)}%</td><td class="\${x.delta<0?'delta-good':x.delta>0?'delta-bad':''}">\${x.delta>0?'+':''}\${fmt(x.delta)}%</td><td>\${esc(({cross_grade_improvement:'跨级改善',cross_grade_worsening:'跨级恶化',improved:'改善',worsened:'恶化',unchanged:'无明显变化'})[x.change])}</td></tr>\`).join('')}</tbody></table></div></div><div class="panel-box"><h3>调整总结</h3><div class="summary-row" style="margin-top:0"><div class="summary-cell ok"><div class="k">改善</div><div class="v" style="font-size:42px">\${cmp.summary.improved}</div></div><div class="summary-cell bad"><div class="k">恶化</div><div class="v" style="font-size:42px">\${cmp.summary.worsened}</div></div><div class="summary-cell"><div class="k">无明显变化</div><div class="v" style="font-size:42px;color:#5A7489">\${cmp.summary.unchanged}</div></div></div><ul class="reason-list"><li>跨级改善：\${cmp.summary.crossGradeImprovement} 项</li><li>跨级恶化：\${cmp.summary.crossGradeWorsening} 项</li><li>Before 独有：\${cmp.beforeOnly.length} 项</li><li>After 新增：\${cmp.afterOnly.length} 项</li></ul></div></div>\`;
}
async function renderCompare(){
  const el=$('#compareContent');if(!state.before){el.innerHTML=emptyImport();bindDynamic();return;}const projectRecords=currentRecords();
  let body=\`<div class="drop-compact" id="afterDrop" style="margin-bottom:18px"><div><div class="drop-title">\${state.after?esc(state.after.fileName):'加入调整后重复性 Excel'}</div><div class="drop-sub">自动按 Angle + Station + Category + Image Group + Product + Item 匹配</div></div><div class="compact-actions"><button class="mini-btn orange" id="btnAfterFile">选择 After</button>\${projectRecords.length?\`<select id="historyAfter" class="project-select" style="width:260px"><option value="">从历史记录选择…</option>\${projectRecords.map(r=>\`<option value="\${esc(r.id)}">\${esc(r.name||r.sourceFileName||r.id)}</option>\`).join('')}</select><button class="mini-btn ghost" id="btnLoadHistoryAfter">载入</button>\`:''}</div></div>\`;
  if(!state.after)body+=\`<div class="compare-empty"><div class="big" style="font-size:28px;font-weight:900">还没有调整后结果</div><p class="small-note">调完 VisionPro / 机构后，把新的重复性表放进来；不会覆盖当前 Before。</p></div>\`;
  else body+=compareHtml(compareRecords(state.before.items,state.after.items,{unchangedEpsilon:0.1}));el.innerHTML=body;bindDynamic();
}

const validationMetricLabel={avg:'AVG',max:'MAX',min:'MIN',gap:'GAP',sigma:'σ',sixSigmaPercent:'6σ'};
function excelFormulaFor(item,field){return item?.excelFormulas?.[field]||'';}
function colLettersToNumber(letters){let n=0;for(const ch of String(letters||'').toUpperCase())n=n*26+(ch.charCodeAt(0)-64);return n;}
function formulaLooksMisaligned(item,formula){
  const sourceCol=Number(item?.source?.col);if(!(sourceCol>0)||!formula)return false;
  const refs=[...String(formula).matchAll(/\\$?([A-Z]{1,3})\\$?\\d+/gi)].map(m=>colLettersToNumber(m[1])).filter(Boolean);
  return refs.length>0&&!refs.includes(sourceCol);
}
function formulaDisplay(formula){const f=String(formula||'').trim();return f?\`=\${f.replace(/^=/,'')}\`:'';}
function structureIssuesHtml(issues){
  const rows=issues.filter(i=>i.type!=='missing_tolerance');if(!rows.length)return'';
  return \`<div class="validation-group-title">需要确认的文件结构 · \${rows.length}</div><div class="structure-issues">\${rows.map((r,i)=>\`<div class="issue-line"><div class="issue-badge">\${i+1}</div><div><div style="font-weight:900">\${esc(r.message||r.type)}</div><div class="issue-kind">\${esc(r.sheet||'')} · \${esc(r.type)}\${r.critical?' · 关键':''}</div></div>\${r.type==='unrecognized_sheet'&&r.sheet?\`<button class="mini-btn ghost" data-ignore-sheet="\${esc(r.sheet)}">明确忽略该 Sheet</button>\`:''}</div>\`).join('')}</div>\`;
}
function mismatchHtml(item,index){
  const mismatches=item.validation?.mismatches||[];
  const misaligned=mismatches.some(m=>formulaLooksMisaligned(item,excelFormulaFor(item,m.field)));
  return \`<div class="validation-mismatch"><div class="validation-mismatch-head"><div><strong>\${index+1}. \${esc(item.product||'未命名产品')} · \${esc(item.item||'未命名 Item')}</strong><div class="validation-mismatch-meta">\${esc([item.sheet,item.angle,item.station,item.category].filter(Boolean).join(' · '))}</div></div><span class="diag-badge">\${mismatches.length} 项不一致</span></div><div class="validation-mismatch-body">\${mismatches.map(m=>{const field=validationMetricLabel[m.field]||m.field,formula=excelFormulaFor(item,m.field);return \`<div class="validation-compare-row"><div class="metric-name">\${esc(field)}</div><div class="excel-value">Excel：\${fmt(m.excel,m.field==='sixSigmaPercent'?2:4)}\${m.field==='sixSigmaPercent'?'%':''}</div><div class="local-value">本地重算：\${fmt(m.recalculated,m.field==='sixSigmaPercent'?2:4)}\${m.field==='sixSigmaPercent'?'%':''}</div></div>\${formula?\`<code class="formula-code">\${esc(formulaDisplay(formula))}</code>\`:''}\`;}).join('')}\${misaligned?'<div class="formula-warning">疑似原因：Excel 公式引用列与当前 Item 的原始 Run 数据列不一致，请优先检查公式复制/引用范围。</div>':'<div class="small-note" style="margin-top:8px">提示：原始 Run 数据已正常读取；这里表示 Excel 内已有统计值与本地按 Run 重算的结果不同，请核对 Excel 公式或缓存结果。</div>'}</div></div>\`;
}
function toleranceEditorHtml(){
  if(!state.before)return'';const missingItems=state.before.items.filter(x=>!(Number(x.tolerance)>0));const cats=unique(missingItems,'category');
  if(!missingItems.length)return \`<div class="validation-good">✓ 公差已自动读取：当前可计算 Item 的公差来自 Excel SpecU/SpecL、Tolerance 或 6σ 公式，无需手动补充。</div>\`;
  const rows=(cats.length?cats:['未识别类别']).map(c=>\`<div class="rule-row"><div><b>\${esc(c)}</b><div class="small-note">仅用于 Excel 本身没有可识别公差的 Item</div></div><input type="number" step="0.0001" min="0" data-rule-cat="\${esc(c)}" value="\${esc(state.toleranceRules[c]??'')}" placeholder="公差带宽"></div>\`).join('');
  return \`<div class="tolerance-editor"><div class="validation-callout"><strong>有 \${missingItems.length} 个 Item 无法取得公差</strong><div class="small-note">这些 Item 暂时不会给出正式 6σ 判定。请确认 Excel 公差列/公式，或在下面补充类别公差。</div></div>\${rows}<button class="btn cyan" id="btnApplyRules">补充公差并重新分析</button></div>\`;
}
function recordCenterRows(rows){
  const sorted=[...rows].sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||'')));
  if(state.recordScope!=='current')return sorted;
  const id=currentAnalysisId();return id?sorted.filter(r=>recordAnalysisId(r)===id):[];
}
function experienceParts(entry){
  const split=String(entry?.itemKey||'').split('|');
  return {angle:entry.angle||split[0]||'',station:entry.station||split[1]||'',category:entry.category||split[2]||'',imageGroup:entry.imageGroup||split[3]||'',product:entry.product||split[4]||'',item:entry.item||split[5]||''};
}
function recordStatusHtml(summary){const st=summary?.overall||'pending';return \`<span class="status-text \${statusClass[st]||'pending'}">\${esc(statusLabel[st]||st)}</span>\`;}
function renderTestRecordsTab(){
  const rows=recordCenterRows(state.records),hasCurrent=!!state.before;
  const now=new Date(),stamp=\`\${String(now.getMonth()+1).padStart(2,'0')}-\${String(now.getDate()).padStart(2,'0')} \${String(now.getHours()).padStart(2,'0')}:\${String(now.getMinutes()).padStart(2,'0')}\`,defaultRecord=\`\${currentAnalysisName()||'重复性分析'} · \${stamp}\`;
  const saveBox=hasCurrent?\`<div class="record-save-box"><div class="record-save-head"><div><h3>保存当前分析</h3><div class="small-note" style="margin-top:4px">当前文件：\${esc(state.before.fileName||currentAnalysisName())}。保存后会立即出现在下面的测试记录中。</div></div><div class="record-count">本机已保存 \${state.records.length} 条</div></div><div class="record-save-grid"><div><div class="field"><label>记录名称</label><input id="recordName" value="\${esc(defaultRecord)}" /></div><label style="display:flex;align-items:center;gap:8px;margin-top:10px;font-weight:800"><input type="checkbox" id="saveRawExcel"> 同时保留原始 Excel（会增加本地存储）</label></div><div class="record-save-actions"><button class="btn primary" id="btnSaveRecord">保存当前分析</button><button class="btn" id="btnExportBackup2">导出本地备份</button><button class="btn" id="btnImportBackup">导入备份</button></div></div></div>\`:\`<div class="record-save-box"><div class="record-save-head"><div><h3>保存当前分析</h3><div class="small-note" style="margin-top:4px">先导入一份重复性 Excel，之后可以在这里保存测试记录。</div></div><div class="record-count">本机已保存 \${state.records.length} 条</div></div><div class="record-save-actions"><button class="btn" id="btnExportBackup2">导出本地备份</button><button class="btn" id="btnImportBackup">导入备份</button></div></div>\`;
  const table=rows.length?\`<div class="record-table-wrap"><table class="record-center-table"><thead><tr><th>分析 / 记录</th><th>时间</th><th>结果</th><th>MAX 6σ</th><th>Item</th><th>操作</th></tr></thead><tbody>\${rows.map(r=>{const items=Array.isArray(r.items)?r.items:[];return \`<tr><td><div class="strong">\${esc(r.name||r.analysisName||'未命名记录')}</div><div class="muted">\${esc(r.analysisName||fileStem(r.sourceFileName)||'')} · \${esc(r.sourceFileName||'')}</div></td><td>\${r.createdAt?new Date(r.createdAt).toLocaleString():'—'}</td><td>\${recordStatusHtml(r.summary)}</td><td class="value-warn">\${Number.isFinite(Number(r.summary?.maxSixSigma))?fmt(r.summary.maxSixSigma,2)+'%':'—'}</td><td>\${items.length}</td><td><div class="actions"><button class="mini-btn ghost" data-record-load="\${esc(r.id)}">载入分析</button><button class="mini-btn ghost" data-record-after="\${esc(r.id)}" \${hasCurrent?'':'disabled'}>作为 After</button><button class="mini-btn danger" data-record-delete="\${esc(r.id)}">删除</button></div></td></tr>\`;}).join('')}</tbody></table></div>\`:\`<div class="record-empty"><strong>\${state.recordScope==='current'?'当前文件暂无测试记录':'本机还没有测试记录'}</strong><span class="small-note">保存一次分析后，会在这里看到时间、结果、MAX 6σ，并可重新载入或用于 Before / After。</span></div>\`;
  return \`\${saveBox}<div class="record-toolbar"><div><h3 style="margin:0">测试记录</h3><div class="small-note" style="margin-top:4px">默认查看本机全部记录；需要时可只筛选当前 Excel。</div></div>\${recordScopeHtml(rows.length)}</div>\${table}\`;
}
function recordScopeHtml(count){const currentDisabled=!currentAnalysisId();return \`<div class="record-scope"><button type="button" data-record-scope="all" class="\${state.recordScope==='all'?'active':''}">全部记录</button><button type="button" data-record-scope="current" class="\${state.recordScope==='current'?'active':''}" \${currentDisabled?'disabled':''}>当前文件</button><span class="record-count" style="align-self:center">当前显示 \${count} 条</span></div>\`;}
function renderExperienceTab(){
  const rows=recordCenterRows(state.experience);
  const table=rows.length?\`<div class="record-table-wrap"><table class="record-center-table"><thead><tr><th>时间 / 分析</th><th>Item</th><th>系统判断</th><th>实际原因</th><th>6σ</th><th>处理备注</th><th>操作</th></tr></thead><tbody>\${rows.map(e=>{const p=experienceParts(e),sys=causeOptions[e.systemCauseCode]||e.systemCauseCode||'—',act=causeOptions[e.actualCauseCode]||e.actualCauseCode||'—';return \`<tr><td><div class="strong">\${e.createdAt?new Date(e.createdAt).toLocaleString():'—'}</div><div class="muted">\${esc(e.analysisName||'未命名分析')}</div></td><td><div class="strong">\${esc(p.item||'未命名 Item')}</div><div class="muted">\${esc([p.product,p.angle,p.station,p.category,p.imageGroup].filter(Boolean).join(' · '))}</div></td><td class="cause-system">\${esc(sys)}</td><td class="cause-actual">\${esc(act)}</td><td class="value-warn">\${Number.isFinite(Number(e.sixSigma))?fmt(e.sixSigma,2)+'%':'—'}</td><td class="experience-note-cell">\${esc(e.note||'—')}</td><td><div class="actions"><button class="mini-btn danger" data-experience-delete="\${esc(e.id)}">删除</button></div></td></tr>\`;}).join('')}</tbody></table></div>\`:\`<div class="record-empty"><strong>\${state.recordScope==='current'?'当前文件暂无工程经验':'本机还没有工程经验'}</strong><span class="small-note">在“单点诊断”中点击“判断正确”或“保存经验”后，记录会显示在这里。</span></div>\`;
  return \`<div class="record-toolbar"><div><h3 style="margin:0">工程经验库</h3><div class="small-note" style="margin-top:4px">保存的现场确认会用于后续诊断候选原因排序，并在这里保留明细。</div></div>\${recordScopeHtml(rows.length)}</div>\${table}\`;
}
function renderRecordCenter(){
  const el=$('#recordsContent');if(!el)return;
  const body=state.recordCenterTab==='experience'?renderExperienceTab():renderTestRecordsTab();
  el.innerHTML=\`<div class="record-center-tabs"><button type="button" class="record-center-tab \${state.recordCenterTab==='records'?'active':''}" data-record-tab="records">测试记录 · \${state.records.length}</button><button type="button" class="record-center-tab \${state.recordCenterTab==='experience'?'active':''}" data-record-tab="experience">工程经验库 · \${state.experience.length}</button></div>\${body}\`;bindDynamic();
}
function recordToAnalysis(record){
  const items=Array.isArray(record?.items)?record.items:[];
  return {fileName:record?.sourceFileName||record?.analysisName||record?.name||'历史测试记录',items,issues:record?.issues||[],meta:record?.meta||{sheetCount:unique(items,'sheet').length},loadedAt:record?.createdAt||new Date().toISOString(),summary:record?.summary||summarizeAnalysis(items,record?.issues||[])};
}
async function loadRecordAsCurrent(id){const r=state.records.find(x=>x.id===id);if(!r)return;state.before=recordToAnalysis(r);state.beforeBuffer=null;state.beforeFileName=state.before.fileName;state.after=null;state.afterBuffer=null;state.afterFileName='';state.ignoredSheets.clear();const first=state.before.summary?.anomalies?.[0]||state.before.items.find(x=>x.status!=='pending')||state.before.items[0];state.selectedKey=first?buildItemKey(first):null;await renderAll();activate('overview');toast('已载入历史测试记录');}
function loadRecordAsAfter(id){const r=state.records.find(x=>x.id===id);if(!r)return;if(!state.before){toast('请先载入或导入一份 Before 分析');return;}state.after=recordToAnalysis(r);state.afterFileName=state.after.fileName;renderCompare();activate('compare');toast('已将历史记录作为 After');}
async function deleteRecordEntry(id){if(!confirm('删除这条测试记录？此操作只删除本机保存记录，不影响原 Excel。'))return;await deleteStore('records',id);await refreshLocalData();toast('测试记录已删除');}
async function deleteExperienceEntry(id){if(!confirm('删除这条工程经验？删除后将不再参与后续诊断经验排序。'))return;await deleteStore('experience',id);await refreshLocalData();await renderDiagnose();toast('工程经验已删除');}

function validationSnapshot(){
  if(!state.before)return {issues:[],mismatches:[],missingCount:0,structureCount:0,criticalStructureCount:0};
  const issues=effectiveIssues(),mismatches=state.before.items.filter(x=>x.validation?.hasMismatch),missingCount=state.before.items.filter(x=>!(Number(x.tolerance)>0)).length,structure=issues.filter(i=>i.type!=='missing_tolerance');
  return {issues,mismatches,missingCount,structureCount:structure.length,criticalStructureCount:structure.filter(i=>i.critical).length};
}
function overviewValidationHtml(){
  const v=validationSnapshot();
  if(v.missingCount||v.criticalStructureCount){const count=v.missingCount+v.criticalStructureCount;return \`<div class="overview-validation bad"><div class="overview-validation-copy">✕ 文件校验有 \${count} 项需要确认<span>部分 Item 可能无法正式判定，请先查看结构或公差问题。</span></div><button type="button" class="mini-btn ghost" id="btnValidationDetails">\${state.validationExpanded?'收起校验详情':'查看异常详情'}</button></div>\`;}
  if(v.mismatches.length||v.structureCount){const parts=[];if(v.mismatches.length)parts.push(\`\${v.mismatches.length} 个公式异常\`);if(v.structureCount)parts.push(\`\${v.structureCount} 项结构提示\`);return \`<div class="overview-validation warn"><div class="overview-validation-copy">⚠ 文件校验发现 \${parts.join('、')}<span>原始 Run 数据仍可分析，AOI LAB 以本地重算结果为准。</span></div><button type="button" class="mini-btn ghost" id="btnValidationDetails">\${state.validationExpanded?'收起校验详情':'查看异常详情'}</button></div>\`;}
  return \`<div class="overview-validation"><div class="overview-validation-copy">✓ 文件校验通过<span>结构正常 · 公差已读取 · Excel 统计结果与本地重算一致</span></div></div>\`;
}
function validationDetailsHtml(){
  if(!state.before)return'';
  const v=validationSnapshot();
  const formulaStatus=v.mismatches.length?\`\${v.mismatches.length} 个 Item 异常\`:'未发现异常';
  const structureStatus=v.structureCount?\`\${v.structureCount} 项待确认\`:'结构正常';
  const toleranceStatus=v.missingCount?\`\${v.missingCount} Item 缺公差\`:'自动读取';
  const mismatchBlock=v.mismatches.length?\`<div class="validation-callout"><strong>发现 \${v.mismatches.length} 个 Excel 公式结果异常</strong><div class="small-note">原始 Run 数据可以正常读取，但 Excel 内已有统计结果与本地重新计算结果不一致。AOI LAB 的分析结果以原始 Run 本地重算为准；需要时再核对下面的公式引用范围。</div></div><div class="validation-group-title">公式结果对比</div>\${v.mismatches.slice(0,20).map(mismatchHtml).join('')}\${v.mismatches.length>20?\`<div class="small-note" style="margin-top:10px">仅显示前 20 个异常，共 \${v.mismatches.length} 个。</div>\`:''}\`:\`<div class="validation-good">✓ Excel 统计结果与本地重算一致，未发现公式结果异常。</div>\`;
  return \`<h3>文件校验详情</h3><div class="validation-summary"><div class="validation-summary-cell \${v.structureCount?'warn':'good'}"><div class="k">文件结构</div><div class="v">\${structureStatus}</div></div><div class="validation-summary-cell \${v.missingCount?'bad':'good'}"><div class="k">公差来源</div><div class="v">\${toleranceStatus}</div></div><div class="validation-summary-cell \${v.mismatches.length?'warn':'good'}"><div class="k">Excel 公式</div><div class="v">\${formulaStatus}</div></div></div>\${toleranceEditorHtml()}\${mismatchBlock}\${structureIssuesHtml(v.issues)}\`;
}

async function reparseWithRules(){if(state.beforeBuffer)await parseAnalysis(state.beforeBuffer,state.beforeFileName,'before',{sheetMetaOverride:state.sheetOverrides,skipConfirm:true});if(state.afterBuffer)await parseAnalysis(state.afterBuffer,state.afterFileName,'after');}
function arrayBufferToBase64(buf){const bytes=new Uint8Array(buf);let s='';const chunk=0x8000;for(let i=0;i<bytes.length;i+=chunk)s+=String.fromCharCode(...bytes.subarray(i,i+chunk));return btoa(s);}
function downloadBlob(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000);}
async function exportBackup(){try{const payload=makeBackupPayload(await getAllLocalData());downloadBlob('AOI-LAB-backup.json',new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));toast('本地备份已导出');}catch(e){toast('备份失败：'+e.message);}}
async function saveCurrentRecord(){if(!state.before){toast('请先导入 Excel');return;}const name=($('#recordName')?.value||'重复性记录').trim();const keepRaw=$('#saveRawExcel')?.checked;const record={id:crypto.randomUUID(),analysisId:currentAnalysisId(),analysisName:currentAnalysisName(),name,createdAt:new Date().toISOString(),sourceFileName:state.beforeFileName,items:state.before.items,issues:effectiveIssues(),summary:state.before.summary,meta:state.before.meta||{}};if(keepRaw&&state.beforeBuffer)record.rawExcelBase64=arrayBufferToBase64(state.beforeBuffer);await saveRecord(record);state.recordCenterTab='records';state.recordScope='all';await refreshLocalData();toast('测试记录已保存，可在记录中心查看');}
async function saveExperienceEntry(correct=false){const item=selectedItem();if(!item||!item._diagnostic)return;const code=correct?item._diagnostic.causes[0]?.code:$('#actualCause')?.value;const entry={id:crypto.randomUUID(),analysisId:currentAnalysisId(),analysisName:currentAnalysisName(),itemKey:buildItemKey(item),createdAt:new Date().toISOString(),systemCauseCode:item._diagnostic.causes[0]?.code,actualCauseCode:code,note:$('#experienceNote')?.value||'',sixSigma:item.metrics?.sixSigmaPercent,sheet:item.sheet||'',angle:item.angle||'',station:item.station||'',category:item.category||'',imageGroup:item.imageGroup||'',product:item.product||'',item:item.item||''};await saveExperience(entry);await refreshLocalData();toast('工程经验已保存，可在记录中心 → 工程经验库查看');await renderDiagnose();}

function bindDynamic(){
  $('#emptyChoose')?.addEventListener('click',()=>$('#beforeFileInput').click());$('#btnDemo')?.addEventListener('click',loadDemo);
  $$('[data-jump]').forEach(b=>b.addEventListener('click',()=>activate(b.dataset.jump)));
  $$('[data-select-key]').forEach(b=>b.addEventListener('click',()=>{state.selectedKey=b.dataset.selectKey;renderLocate();renderDiagnose();}));
  $$('[data-trend-chart]').forEach(chart=>{
    const tip=chart.querySelector('.trend-tooltip'),guide=chart.querySelector('.trend-hover-guide');
    const clear=()=>{chart.querySelectorAll('.trend-point').forEach(p=>p.classList.remove('active'));chart.querySelectorAll('[data-run-cell]').forEach(c=>c.classList.remove('active'));guide?.classList.remove('show');tip?.classList.remove('show');};
    const show=(point,event)=>{if(!tip||!point)return;chart.querySelectorAll('.trend-point').forEach(p=>p.classList.toggle('active',p===point));const run=point.dataset.run;chart.querySelectorAll('[data-run-cell]').forEach(c=>c.classList.toggle('active',c.dataset.runCell===run));if(guide){guide.setAttribute('x1',point.getAttribute('cx'));guide.setAttribute('x2',point.getAttribute('cx'));guide.classList.add('show');}const value=Number(point.dataset.value),avg=Number(point.dataset.avg),delta=Number(point.dataset.delta),z=Number(point.dataset.z);tip.querySelector('.tt-title').textContent=\`Run \${run}\`;tip.querySelector('[data-tt-value]').textContent=fmt(value,4);tip.querySelector('[data-tt-avg]').textContent=fmt(avg,4);tip.querySelector('[data-tt-delta]').textContent=\`\${delta>=0?'+':''}\${fmt(delta,4)}\`;tip.querySelector('[data-tt-z]').textContent=Math.abs(z)<0.005?'≈ AVG':\`AVG \${z>=0?'+':'-'} \${fmt(Math.abs(z),1)}σ\`;const box=chart.getBoundingClientRect(),pr=point.getBoundingClientRect();const px=event?.clientX??(pr.left+pr.width/2),py=event?.clientY??pr.top;const left=Math.max(8,Math.min(box.width-190,px-box.left+12));const top=Math.max(88,Math.min(box.height-8,py-box.top-10));tip.style.left=\`\${left}px\`;tip.style.top=\`\${top}px\`;tip.classList.add('show');};
    chart.querySelectorAll('.trend-point').forEach(point=>{point.addEventListener('mouseenter',e=>show(point,e));point.addEventListener('mousemove',e=>show(point,e));point.addEventListener('mouseleave',clear);point.addEventListener('focus',()=>show(point));point.addEventListener('blur',clear);});
  });
  $$('[data-filter]').forEach(s=>s.addEventListener('change',()=>{state.filters[s.dataset.filter]=s.value;renderLocate();}));
  $('#btnHeatMode')?.addEventListener('click',()=>{state.onlyAnomalyHeatmap=!state.onlyAnomalyHeatmap;renderLocate();});
  $('#btnDiagnoseSelected')?.addEventListener('click',()=>activate('diagnose'));
  $('#btnDiagnoseWorst')?.addEventListener('click',()=>{const top=state.before?.summary?.anomalies?.[0];if(top){state.selectedKey=buildItemKey(top);}activate('diagnose');});
  $('#btnShowAllAbnormal')?.addEventListener('click',()=>{state.onlyAnomalyHeatmap=false;renderLocate();toast('已展开全部 Item；可结合状态筛选继续缩小范围');});
  $('#btnAfterFile')?.addEventListener('click',()=>$('#afterFileInput').click());
  const afterDrop=$('#afterDrop');if(afterDrop){afterDrop.addEventListener('dragover',e=>{e.preventDefault();afterDrop.classList.add('drag')});afterDrop.addEventListener('dragleave',()=>afterDrop.classList.remove('drag'));afterDrop.addEventListener('drop',e=>{e.preventDefault();afterDrop.classList.remove('drag');loadFile(e.dataTransfer.files[0],'after')});}
  $('#btnLoadHistoryAfter')?.addEventListener('click',()=>{const id=$('#historyAfter').value;if(!id)return;const r=state.records.find(x=>x.id===id);if(r){state.after={fileName:r.sourceFileName||r.name,items:r.items,issues:r.issues||[],summary:r.summary||summarizeAnalysis(r.items,[]),meta:{sheetCount:0},loadedAt:r.createdAt};state.afterFileName=state.after.fileName;renderCompare();toast('已从历史记录载入 After');}});
  $('#btnApplyRules')?.addEventListener('click',async()=>{$$('[data-rule-cat]').forEach(i=>{const v=Number(i.value);if(v>0)state.toleranceRules[i.dataset.ruleCat]=v;else delete state.toleranceRules[i.dataset.ruleCat];});await reparseWithRules();toast('公差规则已应用');});
  $$('[data-ignore-sheet]').forEach(b=>b.addEventListener('click',()=>{state.ignoredSheets.add(b.dataset.ignoreSheet);updateSummary();renderAll();toast(\`已明确忽略 Sheet：\${b.dataset.ignoreSheet}\`);}));
  $('#btnValidationDetails')?.addEventListener('click',()=>{state.validationExpanded=!state.validationExpanded;renderOverview();});
  $('#btnSaveRecord')?.addEventListener('click',saveCurrentRecord);$('#btnExportBackup2')?.addEventListener('click',exportBackup);$('#btnImportBackup')?.addEventListener('click',()=>$('#backupFileInput').click());
  $$('[data-record-tab]').forEach(b=>b.addEventListener('click',()=>{state.recordCenterTab=b.dataset.recordTab;renderRecordCenter();}));
  $$('[data-record-scope]').forEach(b=>b.addEventListener('click',()=>{if(b.disabled)return;state.recordScope=b.dataset.recordScope;renderRecordCenter();}));
  $$('[data-record-load]').forEach(b=>b.addEventListener('click',()=>loadRecordAsCurrent(b.dataset.recordLoad)));
  $$('[data-record-after]').forEach(b=>b.addEventListener('click',()=>loadRecordAsAfter(b.dataset.recordAfter)));
  $$('[data-record-delete]').forEach(b=>b.addEventListener('click',()=>deleteRecordEntry(b.dataset.recordDelete)));
  $$('[data-experience-delete]').forEach(b=>b.addEventListener('click',()=>deleteExperienceEntry(b.dataset.experienceDelete)));
  $('#btnCorrect')?.addEventListener('click',()=>saveExperienceEntry(true));$('#btnSaveExperience')?.addEventListener('click',()=>saveExperienceEntry(false));
}

function loadDemo(){
  const mk=(product,item,group,vals,tol=.2)=>({sheet:'0°乘坐1SMT',angle:'0°',station:'乘坐1',category:'SMT',imageGroup:group,product,item,measurements:vals,tolerance:tol,toleranceSource:'demo'});const base=[10,10.005,9.998,10.004,10.001,10.003,10.002,10.004,9.999,10.003,10.001,10.002];const raw=[];
  for(let p=1;p<=10;p++)for(let i=1;i<=12;i++){const v=base.map((x,j)=>x+(i%3)*.0008+(p%2)*.0005);if(i===7&&p<=6)v[6]+=0.035;if(i===3&&p===4)v[3]+=0.045;raw.push(mk(\`产品\${p}#\`,\`TPX\${i}\`,i<=8?'HJTPX':'SMTX',v,.12));}
  const items=analyzeParsedItems(raw);state.before={fileName:'AOI_LAB_示例重复性.xlsx',items,issues:[],meta:{sheetCount:1},loadedAt:new Date().toISOString()};state.before.summary=summarizeAnalysis(items,[]);state.beforeFileName=state.before.fileName;state.selectedKey=buildItemKey(state.before.summary.anomalies[0]||items[0]);renderAll();toast('已加载离线示例数据');
}

async function renderAll(){updateSummary();renderHeader();renderOverview();renderLocate();await renderDiagnose();await renderCompare();renderRecordCenter();}

async function init(){
  $('#btnSheetConfirm')?.addEventListener('click',confirmSheetImport);$('#btnSheetCancel')?.addEventListener('click',cancelSheetImport);$('#btnSheetReselect')?.addEventListener('click',reselectSheetConfirm);$('#btnSheetConfirmClose')?.addEventListener('click',cancelSheetImport);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.pendingImport)cancelSheetImport();});
  $$('.tab').forEach(t=>t.addEventListener('click',()=>activate(t.dataset.panel)));$('#btnBeforeFile').addEventListener('click',()=>$('#beforeFileInput').click());$('#beforeFileInput').addEventListener('change',e=>loadFile(e.target.files[0],'before'));$('#afterFileInput').addEventListener('change',e=>loadFile(e.target.files[0],'after'));
  const drop=$('#beforeDrop');drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('drag')});drop.addEventListener('dragleave',()=>drop.classList.remove('drag'));drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('drag');loadFile(e.dataTransfer.files[0],'before')});
  $('#btnBack').addEventListener('click',()=>{if(history.length>1)history.back();else toast('独立 HTML 模式下没有上一页；整合进 AOI LAB 后此按钮返回工具箱。');});$('#btnExportBackup').addEventListener('click',exportBackup);$('#footerDataManage').addEventListener('click',()=>activate('records'));$('#btnRecords').addEventListener('click',()=>{state.recordCenterTab='records';state.recordScope='all';renderRecordCenter();activate('records');});$('#btnHelp').addEventListener('click',()=>{if(window.__AOI_REPEATABILITY_HELP__)window.__AOI_REPEATABILITY_HELP__();else alert('重复性分析：直接导入 .xlsx，文件名作为当前分析名称。导入后会自动检查结构、公差与 Excel 公式；只有发现问题时才在总览提示并可展开详情。测试记录和工程经验统一在记录中心查看。');});
  $('#backupFileInput').addEventListener('change',async e=>{try{const file=e.target.files[0];if(!file)return;const p=JSON.parse(await file.text());await importBackupPayload(p);await refreshLocalData();toast('备份已恢复');}catch(err){toast('导入备份失败：'+err.message);}});
  await refreshLocalData();renderAll();
}
init();

})(window.AOI);
<\/script>
</body>
</html>
`,v=`
:host { display:block; width:100%; min-width:0; color:var(--ink); }
.repeatability-embed { min-width:0; color:var(--ink); font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif; }
.repeatability-embed .topbar,
.repeatability-embed .footer-strip { display:none !important; }
.repeatability-embed #btnBack { display:none !important; }
.repeatability-embed #btnHelp { display:none !important; }
.repeatability-embed .page {
  max-width:none !important;
  width:100%;
  margin:0 !important;
}
.repeatability-embed .page-header { align-items:flex-start; }
.repeatability-embed .embed-header-actions {
  display:flex;
  align-items:center;
  justify-content:flex-end;
  gap:10px;
  flex-wrap:wrap;
}
.repeatability-embed .embed-header-actions .toolbar { display:flex; }
.repeatability-embed .embed-header-actions .tool-btn {
  color:var(--ink);
  border-color:var(--ink);
  background:#fff;
}
.repeatability-embed .embed-header-actions .tool-btn.primary { background:var(--orange); }
@media (max-width: 760px) {
  .repeatability-embed .page-header { flex-direction:column; }
  .repeatability-embed .embed-header-actions { width:100%; justify-content:flex-start; }
}
`;function y(i){return new Proxy(document,{get(r,e){if(e==="getElementById")return a=>i.getElementById(a);if(e==="querySelector")return a=>i.querySelector(a);if(e==="querySelectorAll")return a=>i.querySelectorAll(a);const t=Reflect.get(r,e,r);return typeof t=="function"?t.bind(r):t}})}function w(i,r){const e=window,t=i.shadowRoot??i.attachShadow({mode:"open"});t.replaceChildren();const a=new DOMParser().parseFromString(h,"text/html"),s=Array.from(a.querySelectorAll("style")).map(n=>n.textContent||"").join(`
`),l=Array.from(a.querySelectorAll("script")).map(n=>n.textContent||"").join(`
`);a.querySelectorAll("script").forEach(n=>n.remove());const m=document.createElement("style");m.textContent=`${s.replace(/:root\s*\{/g,":host {")}
${v}`;const c=document.createElement("div");c.className="repeatability-embed",c.innerHTML=a.body.innerHTML;const u=c.querySelector(".page-header"),g=c.querySelector(".toolbar"),f=c.querySelector("#btnBack");if(u&&f){const n=document.createElement("div");n.className="embed-header-actions",g&&n.append(g),n.append(f),u.append(n)}t.append(m,c),e.__AOI_REPEATABILITY_ROOT__=t,e.__AOI_REPEATABILITY_BACK__=r,e.__AOI_EMBEDDED__=!0;const b=n=>{var d,x;(x=(d=n.target)==null?void 0:d.closest)!=null&&x.call(d,"#btnBack")&&(n.preventDefault(),n.stopImmediatePropagation(),r())};return t.addEventListener("click",b,!0),new Function("document",l)(y(t)),()=>{t.removeEventListener("click",b,!0),e.__AOI_REPEATABILITY_ROOT__===t&&delete e.__AOI_REPEATABILITY_ROOT__,e.__AOI_REPEATABILITY_BACK__===r&&delete e.__AOI_REPEATABILITY_BACK__,delete e.__AOI_EMBEDDED__,t.replaceChildren()}}function $({onBack:i}){const r=p.useRef(null),[e,t]=p.useState(null);return p.useEffect(()=>{let a=!1,s;return queueMicrotask(()=>{if(!(a||!r.current))try{s=w(r.current,i)}catch(l){console.error("Repeatability workbench failed to initialize",l),t(l instanceof Error?l.message:String(l))}}),()=>{a=!0,s==null||s()}},[i]),e?o.jsx("section",{className:"repeatability-tool-host",children:o.jsxs("div",{className:"repeatability-load-error",role:"alert",children:[o.jsx("strong",{children:"重复性分析加载失败"}),o.jsx("span",{children:e}),o.jsx("div",{style:{marginTop:16},children:o.jsx("button",{className:"tool-panel-close",type:"button",onClick:i,children:"返回工作台"})})]})}):o.jsx("section",{className:"repeatability-tool-host",children:o.jsx("div",{ref:r})})}export{$ as default};
