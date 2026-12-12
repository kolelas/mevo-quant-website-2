import React from 'react';
import {createRoot} from 'react-dom/client';
import {Activity,ArrowRight,ArrowUpRight,BarChart3,Check,ChevronDown,Cloud,Headphones,LineChart,Network,Play,Search,ShieldCheck,Sparkles,Workflow,Zap,Cpu,Code2,Target,LayoutDashboard,ArrowLeftRight,Users,ChartNoAxesCombined,FileText,FlaskConical,Bot,Settings2,ScrollText,Bell,LifeBuoy,Crown,Clock3,MoreHorizontal,CandlestickChart,Shield,Gauge,Server,Database,SlidersHorizontal,Pause,Square,ChevronRight,X,Plus} from 'lucide-react';
import './styles.css';

const CHARTING_PATH='/products/charting';
const productPath=(id)=>id==='charting'?CHARTING_PATH:'/products/'+id;

const products=[
{id:'quant-lab',name:'Quant Lab',tag:'Research & Validation',state:'In development',icon:BarChart3,desc:'Backtest, optimize and analyze strategies with quantitative research and validation tools.',features:['Historical Backtesting','Time-Based Optimization','Monte Carlo & Walk-Forward']},
{id:'strategy-lab',name:'Strategy Lab',tag:'Strategy Development',state:'Planned',icon:Workflow,desc:'Build strategies, Expert Advisors and indicators visually, with AI assistance or directly in code.',features:['Visual Strategy Builder','AI-Assisted Development','EA & Indicator Builder']},
{id:'trade-copiers',name:'Trade Copiers',tag:'Trade distribution',state:'Planned',icon:Network,desc:'A product family for reliable trade copying, from individual traders to advanced operations.',features:['Starter Edition','Pro Edition','Institutional Edition']},
{id:'screeners',name:'Market Screeners',tag:'Market discovery',state:'Planned',icon:Search,desc:'Find and monitor opportunities across the markets you follow.',features:['Forex Screener','Crypto Screener','Stock Screener']},
{id:'expert-advisors',name:'Expert Advisors',tag:'Trading automation',state:'Planned',icon:Cpu,desc:'A growing library of automated trading systems with clear specifications and risk information.',features:['Directional EAs','Grid EAs','Product Documentation']},
{id:'indicators',name:'Indicators',tag:'Technical tools',state:'Planned',icon:Activity,desc:'Technical, quantitative and proprietary indicators for supported trading platforms.',features:['Trend & Momentum','Volatility & Volume','Price Action Tools']},
{id:'signals',name:'Trading Signals',tag:'Market intelligence',state:'Planned',icon:Zap,desc:'Market signals presented with methodology, risk context and transparent performance history.',features:['Forex Signals','Crypto Signals','Stock Signals']},
{id:'charting',name:'MEVO Charting',tag:'Visual analysis',state:'Available preview',icon:LineChart,desc:'Explore the interactive charting and technical-analysis workspace in preview.',features:['Interactive Charts','Technical Analysis','Multi-Timeframe Tools']}
];

function Logo(){return <a className="logo" href="/"><span className="logo-mark"><i/><i/><i/></span><span className="logo-type">MEVO <b>QUANT</b><small>RESEARCH · DEVELOP · OPTIMIZE</small></span></a>}
function Header(){return <header className="site-header"><div className="nav"><Logo/><nav><a className="active" href="/">Home</a><a href="/products/quant-lab">Quant Lab</a><a href="/products/strategy-lab">Strategy Lab</a><a href="/products" className="products-nav">Products <ChevronDown size={13}/></a><a href={CHARTING_PATH} className="chart-nav">Charting Terminal</a><a href="/features">Features</a><a href="/pricing">Pricing</a><a href="/resources">Resources <ChevronDown size={13}/></a></nav><div className="navright"><a className="signin" href="/login">Sign In</a><a className="btn" href="/get-started">Get Started <ArrowRight size={15}/></a></div></div></header>}
function Bull(){return <div className="bull-art" aria-label="Abstract purple and cyan geometric bull with rising market chart"><svg viewBox="0 0 1000 360" role="img"><defs><linearGradient id="bullGlow" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a92cff"/><stop offset=".48" stopColor="#3b55ff"/><stop offset="1" stopColor="#14e7f5"/></linearGradient><linearGradient id="bullFill" x1="0" y1="0" x2="1" y2=".8"><stop stopColor="#3b0a9d"/><stop offset=".45" stopColor="#073b9d"/><stop offset="1" stopColor="#00a9d5"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g opacity=".72" strokeWidth="2"><path d="M10 320H990" stroke="#20dff2"/><path d="M30 315L120 300 195 286 265 268 340 250 415 230 500 195 585 168 670 135 750 106 840 70 970 24" fill="none" stroke="#a33dff" strokeWidth="5" filter="url(#glow)"/>{Array.from({length:24},(_,i)=><g key={i} transform={`translate(${30+i*41},${292-i*10.5})`}><path d="M0 -34V30" stroke={i%2?'#18dff3':'#ad37ff'} strokeWidth="2"/><rect x="-5" y="-23" width="10" height="30" rx="2" fill={i%2?'#20dff3':'#a83cff'}/></g>)}</g><g filter="url(#glow)" stroke="url(#bullGlow)" strokeWidth="4" strokeLinejoin="round"><path d="M420 150L390 112Q366 73 395 34Q350 57 349 108Q355 145 393 168L365 190Q332 209 325 247L300 292 365 291 408 251 456 270 516 254 565 291 627 288 596 242 632 215 677 228 715 274 773 278 735 216 767 173 818 152 786 131 737 143 696 120 647 126 614 91 570 104 535 75 500 98 463 92 443 123Z" fill="url(#bullFill)" fillOpacity=".92"/><path d="M414 151L450 125 482 151 465 190 422 190Z M482 151L535 112 568 147 535 184 465 190Z M568 147L614 132 647 166 608 202 535 184Z M422 190L465 190 489 231 456 270 408 251Z M465 190L535 184 551 224 489 231Z M535 184L608 202 596 242 551 224Z M608 202L647 166 696 174 677 228 632 215Z" fill="none" stroke="#7eeeff" strokeOpacity=".8"/><path d="M420 150Q385 118 371 77Q359 37 402 14Q386 64 441 92 M695 126Q729 85 783 88Q757 111 748 145" fill="none" stroke="#bd4aff" strokeWidth="8"/><path d="M464 126L490 115 512 129 493 147Z" fill="#edbaff" stroke="#fff"/><path d="M495 144L512 151 500 163" fill="none" stroke="#fff" strokeWidth="3"/><path d="M383 190L337 218 302 251M614 238L657 273 694 310M735 208L784 246 838 259" fill="none" stroke="#19e9f6" strokeWidth="6"/></g><g fill="#fff" opacity=".8">{Array.from({length:22},(_,i)=><circle key={i} cx={390+(i*47)%430} cy={35+(i*31)%245} r={i%4===0?3:1.5}/>)}</g></svg></div>}
function QuantPreview(){return <div className="screen-window"><div className="window-bar"><span>◉ ◉ ◉</span><b>MEVO QUANT LAB</b><span>⌕　⌁　⋯</span></div><div className="screen-layout"><aside><i/><i/><i/><i/><i/></aside><div className="screen-content"><small>STRATEGY PERFORMANCE</small><b>Equity curve</b><div className="equity"><svg viewBox="0 0 390 130" preserveAspectRatio="none"><path d="M0 113 24 101 47 108 69 88 91 94 115 72 139 79 162 53 186 64 209 38 233 49 256 28 280 40 303 17 327 25 351 8 390 3" fill="none" stroke="#d78aff" strokeWidth="3"/><path d="M0 113 24 101 47 108 69 88 91 94 115 72 139 79 162 53 186 64 209 38 233 49 256 28 280 40 303 17 327 25 351 8 390 3V130H0Z" fill="#9e50e9" opacity=".2"/></svg></div><div className="screen-widgets"><div><small>PROFIT FACTOR</small><b>—</b><span>PREVIEW UI</span></div><div><small>WIN RATE</small><b>—</b><span>PREVIEW UI</span></div><div className="mini-bars">{Array.from({length:12},(_,i)=><i key={i} style={{height:(15+(i*23)%40)+'px'}}/>)}</div></div></div></div></div>}
function StrategyPreview(){return <div className="screen-window strategy-window"><div className="window-bar"><span>◉ ◉ ◉</span><b>STRATEGY BUILDER</b><span>⌕　⌁　⋯</span></div><div className="builder"><aside><i>⌂</i><i>◈</i><i>⌘</i><i>⌁</i></aside><div className="flowchart"><div className="flow-node purple">Trend Filter <small>EMA 50 &gt; EMA 200</small></div><span>↓</span><div className="flow-node blue">Entry Condition <small>RSI &gt; 30</small></div><span>↓</span><div className="flow-node cyan">Confirmation <small>Price above midpoint</small></div><span>↓</span><div className="flow-node green">Buy Signal</div></div></div></div>}
function ProductCard({p,variant}){const I=p.icon;return <article className={'feature-card '+variant}><div className="feature-copy"><div className="feature-heading"><I className="feature-icon"/><div><h2>{p.name.toUpperCase()}</h2><strong>{p.tag}</strong></div></div><p>{p.desc}</p><ul>{p.features.map(f=><li key={f}><Check/>{f}</li>)}</ul><a className="card-cta" href={productPath(p.id)}>Explore {p.name} <ArrowRight size={15}/></a></div><div className="product-screen">{variant==='quant'?<QuantPreview/>:<StrategyPreview/>}</div></article>}
function Footer(){return <footer className="site-footer"><div className="footer-top"><Logo/><p>Research, develop and validate trading technology through one connected ecosystem.</p><div className="socials"><a href="/resources" aria-label="Video channel">▶</a><a href="/resources" aria-label="Community">◉</a><a href="/resources" aria-label="Social">𝕏</a><a href="/resources" aria-label="Professional network">in</a></div></div><div className="footer-links"><div><b>Products</b><a href="/products/quant-lab">Quant Lab</a><a href="/products/strategy-lab">Strategy Lab</a><a href="/products/trade-copiers">Trade Copiers</a><a href="/products/screeners">Market Screeners</a><a href="/products/expert-advisors">Expert Advisors</a><a href="/products/indicators">Indicators</a><a href="/products/signals">Trading Signals</a><a href={CHARTING_PATH}>MEVO Charting · Open terminal</a></div><div><b>Platform</b><a href="/features">Features</a><a href="/pricing">Pricing</a><a href="/get-started">MEVO Account</a><a href="/resources">Integrations</a><a href="/resources">Release Notes</a></div><div><b>Resources</b><a href="/resources">Documentation</a><a href="/resources">Tutorials</a><a href="/resources">MEVO Academy</a><a href="/resources">FAQs</a><a href="/resources">Support</a></div><div><b>Company</b><a href="/company">About MEVO</a><a href="/contact">Contact</a><a href="/legal/privacy">Privacy</a><a href="/legal/terms">Terms</a><a href="/legal/risk">Risk Disclaimer</a></div></div><div className="footer-bottom"><small>© 2026 MEVO QUANT. All rights reserved.</small><small>Trading involves risk. No product or strategy guarantees profits.</small></div></footer>}
function Home(){const caps=[[Zap,'AI-Powered','Development'],[BarChart3,'Professional','Analytics'],[ShieldCheck,'Institutional-Grade','Reliability'],[Cloud,'Connected','Product Ecosystem'],[Headphones,'Expert','Support']];return <><main className="home"><section className="hero"><div className="hero-copy"><small className="eyebrow">TRADING TECHNOLOGY, CONNECTED</small><h1>The Complete Quantitative Trading <em>Ecosystem</em></h1><h2>Research. Develop. Optimize. Trade with Confidence.</h2><p>From quantitative research to AI-assisted strategy development, MEVO QUANT brings the tools, technology and workflow together.</p><div className="hero-actions"><a className="btn large" href="/products">Explore Our Tools <ArrowRight/></a><a className="demo-btn" href="/resources"><span><Play size={13} fill="currentColor"/></span>Explore the Platform</a></div></div><Bull/></section><section className="feature-grid"><ProductCard p={products[0]} variant="quant"/><ProductCard p={products[1]} variant="strategy"/></section><section className="capabilities">{caps.map(([I,a,b])=><div className="capability" key={a}><I/><span>{a}{b&&<><br/>{b}</>}</span></div>)}</section><section className="chart-banner"><div className="chart-icon"><LineChart/></div><div className="chart-title"><h2>MEVO CHARTING <small>Preview available</small></h2><p>Open the interactive charting workspace for simulated market analysis and technical studies.</p></div><ul><li><Check/>Advanced Charting & Drawing Tools</li><li><Check/>Multi-Timeframe Analysis</li><li><Check/>Designed to connect with the MEVO ecosystem</li></ul><a className="card-cta" href={CHARTING_PATH}>Open Charting Terminal <ArrowRight size={15}/></a></section>
<section className="ecosystem-section"><div className="section-heading"><small>THE WIDER ECOSYSTEM</small><h2>More tools. One connected <em>destination.</em></h2><p>Explore the products planned across trade execution, market discovery, automation and analysis.</p></div><div className="ecosystem-grid">{products.slice(2,7).map(p=>{const I=p.icon;return <a className="ecosystem-card" href={'/products/'+p.id} key={p.id}><span className="eco-icon"><I/></span><small>{p.state}</small><h3>{p.name}</h3><p>{p.desc}</p><b>Explore product <ArrowUpRight size={14}/></b></a>})}</div><div className="center-action"><a className="btn" href="/products">Explore All Products <ArrowRight size={15}/></a></div></section>
<section className="workflow-section"><div className="section-heading"><small>ONE RESEARCH WORKFLOW</small><h2>Build. Test. Refine. <em>Validate.</em></h2><p>Strategy Lab and Quant Lab are independent products designed to work together through a structured strategy workflow.</p></div><div className="workflow-grid"><div className="workflow-step"><span>01</span><Code2/><h3>Develop in Strategy Lab</h3><p>Create a strategy visually, with AI assistance or directly in code. Develop EAs and indicators as your workflow requires.</p></div><div className="workflow-step"><span>02</span><Target/><h3>Research in Quant Lab</h3><p>Bring structured strategy definitions into a dedicated research environment for historical testing and analysis.</p></div><div className="workflow-step"><span>03</span><BarChart3/><h3>Optimize and validate</h3><p>Evaluate parameter sets, robustness and out-of-sample behaviour before deciding what to refine next.</p></div></div></section>
<section className="ai-section"><div className="ai-art"><div className="ai-orbit"><Sparkles/><span/><i/><b/></div></div><div className="ai-copy"><small>AI-ASSISTED WORKFLOWS</small><h2>Human direction.<br/><em>Intelligent assistance.</em></h2><p>Use AI to help translate ideas into strategy logic, explain code, identify development issues and support quantitative research. You remain in control of the design and decisions.</p><div className="ai-points"><span><Check/>Natural-language strategy drafting</span><span><Check/>Code explanation and debugging support</span><span><Check/>Research and validation assistance</span></div><a className="card-cta" href="/products/strategy-lab">Discover Strategy Lab <ArrowRight size={15}/></a></div></section>
<section className="tools-section"><div className="section-heading"><small>BUILT AROUND TRADING WORKFLOWS</small><h2>A flexible toolkit for <em>serious development.</em></h2><p>Technical building blocks can be combined into custom strategies, research workflows and trading tools.</p></div><div className="tool-pills"><span>EMA & SMA</span><span>RSI</span><span>CCI</span><span>MACD</span><span>Bollinger Bands</span><span>ATR</span><span>VWAP</span><span>ADX</span><span>Volume Analysis</span><span>Price Action</span><span>Risk Management</span><span>Multi-Timeframe Logic</span></div></section>
<section className="pricing-cta"><div><small>ACCESS THE MEVO ECOSYSTEM</small><h2>Choose the tools that fit <em>your workflow.</em></h2><p>Individual product subscriptions, licences and bundles will be introduced as products become available.</p></div><a className="btn large" href="/pricing">View Pricing <ArrowRight/></a></section></main><Footer/></>}
function Products(){return <main className="inner"><div className="innerhero"><small>PRODUCT DIRECTORY</small><h1>Explore the <em>MEVO ecosystem.</em></h1><p>Independent trading technology products, connected by a shared platform foundation.</p></div><div className="catalogue">{products.map(p=>{const I=p.icon;return <a className="catalogue-card" href={'/products/'+p.id} key={p.id}><I/><small>{p.state}</small><h3>{p.name}</h3><p>{p.desc}</p><b>Explore product <ArrowUpRight size={14}/></b></a>})}</div></main>}
function Detail({id}){const p=products.find(x=>x.id===id)||products[0],I=p.icon;return <main className="inner"><a href="/products" className="back">← All products</a><div className="detail"><div><small>{p.tag}</small><h1>{p.name}</h1><p>{p.desc}</p><label>{p.state}</label></div><I size={80}/></div><section className="detail-features"><h2>Designed for a more capable workflow.</h2><div className="detail-grid">{p.features.map((f,i)=><div key={f}><small>0{i+1}</small><h3>{f}</h3><p>Planned capability — implementation and availability will be confirmed during development.</p></div>)}</div></section></main>}
function Simple({title,desc}){return <main className="inner simple"><small>MEVO QUANT</small><h1>{title}</h1><p>{desc}</p><div className="simplebox"><Sparkles/><div><h3>This section is part of the website foundation.</h3><p>Detailed content and live functionality will be added in the relevant milestone. No unimplemented service is represented as operational.</p></div></div><a className="btn" href="/products">Explore products <ArrowRight/></a></main>}

function CopierDemo(){
  const [section,setSection]=React.useState('Dashboard');
  const [symbol,setSymbol]=React.useState('XAUUSD');
  const [timeframe,setTimeframe]=React.useState('M15');
  const [demoPaused,setDemoPaused]=React.useState(false);
  const [emergencyStopped,setEmergencyStopped]=React.useState(false);
  const [showRisk,setShowRisk]=React.useState(false);
  const [simulationCount,setSimulationCount]=React.useState(12);
  const symbols=['XAUUSD','EURUSD','GBPUSD','BTCUSD','USDJPY'];
  const frames=['M1','M5','M15','M30','H1','H4','D1'];
  const navItems=[
    {label:'Dashboard',icon:LayoutDashboard},
    {label:'Trade Copier',icon:ArrowLeftRight},
    {label:'Accounts',icon:Users},
    {label:'Risk Manager',icon:ShieldCheck},
    {label:'Analytics',icon:ChartNoAxesCombined},
    {label:'Reports',icon:FileText},
    {label:'Simulation Lab',icon:FlaskConical,badge:'NEW'},
    {label:'AI Assistant',icon:Bot},
    {label:'Settings',icon:Settings2},
    {label:'Audit Logs',icon:ScrollText},
    {label:'Notifications',icon:Bell,badge:'3'},
    {label:'Support',icon:LifeBuoy}
  ];
  const candles=Array.from({length:39},(_,i)=>{
    const base=148-Math.sin(i*.37)*38-i*.72+Math.cos(i*.91)*13;
    const open=base+Math.sin(i*1.73)*9;
    const close=base+Math.cos(i*1.19)*10;
    return {x:24+i*19,open,close,high:Math.min(open,close)-(7+(i%4)*2),low:Math.max(open,close)+(7+(i%5)*2)};
  });
  const vwapPoints=candles.map(c=>(c.x+5)+','+(c.close+16)).join(' ');
  const activity=[
    ['19:42:14','New Order','XAUUSD','0.50','50 accounts','Success','12ms'],
    ['19:42:12','Position Modify','XAUUSD','0.50','50 accounts','Success','11ms'],
    ['19:42:10','Close Position','EURUSD','0.20','50 accounts','Success','14ms'],
    ['19:42:07','New Order','BTCUSD','0.10','50 accounts','Success','13ms'],
    ['19:42:05','Position Modify','GBPUSD','0.30','50 accounts','Success','16ms']
  ];
  const groups=[['VIP Traders','12','98.9%'],['Standard','18','97.5%'],['FTMO Prop','10','99.1%'],['Retail','8','98.3%']];
  const brokers=[['IC Markets','99.4%','0.18','Excellent'],['Exness','98.9%','0.21','Excellent'],['Switch Markets','97.8%','0.32','Good']];
  const subpages={
    'Trade Copier':{intro:'Distribution architecture preview',cards:[['Master profile','XAUUSD · Sample source','01'],['Follower allocation','48 of 50 sample profiles','96%'],['Routing groups','4 named demo groups','04']]},
    'Accounts':{intro:'Account directory · fictional records only',cards:[['Connected profiles','48 sample records','48'],['Paused profiles','1 sample record','01'],['Disconnected profiles','1 sample record','01']]},
    'Risk Manager':{intro:'Read-only risk governance layout preview',cards:[['Daily threshold','Illustrative policy value','1.00%'],['Overall threshold','Illustrative policy value','5.00%'],['Exposure ceiling','Illustrative policy value','8.00%']]},
    'Analytics':{intro:'Performance and execution analytics preview',cards:[['Delivery ratio','Synthetic sample metric','98.7%'],['Average response','Synthetic sample metric','12ms'],['Execution quality','Synthetic sample metric','99.2%']]},
    'Reports':{intro:'Reporting centre · sample report catalogue',cards:[['Daily activity','Fictional event summary','PDF'],['Account health','Fictional account summary','CSV'],['Execution review','Fictional quality summary','PDF']]},
    'Simulation Lab':{intro:'Offline visual simulation workspace',cards:[['Preview runs','Local interface counter',String(simulationCount)],['Scenarios','Illustrative test profiles','06'],['Data source','Synthetic event stream','LOCAL']]},
    'AI Assistant':{intro:'Product guidance workspace · no live trading recommendations',cards:[['System overview','Explains interface modules','READY'],['Configuration help','Describes preview settings','READY'],['Audit summaries','Summarises fictional records','READY']]},
    'Settings':{intro:'Workspace appearance and preview preferences',cards:[['Theme','Institutional midnight','ACTIVE'],['Workspace','Demo environment','LOCAL'],['Notifications','Visual preference preview','ON']]},
    'Audit Logs':{intro:'Append-only activity record preview',cards:[['UI events','Sample interface activity','124'],['Policy notices','Fictional status records','08'],['Export history','No files generated','00']]},
    'Notifications':{intro:'System message centre · sample alerts',cards:[['Service status','All demo services available','INFO'],['Account notice','Two fictional profiles need review','2'],['Build notice','Preview environment active','NEW']]},
    'Support':{intro:'Help and documentation workspace',cards:[['Product guide','Navigation and module overview','OPEN'],['Release notes','Preview build notes','OPEN'],['Contact support','Support channels not configured','SOON']]}
  };
  return <div className="tc-app">
    <aside className="tc-sidebar">
      <a className="tc-brand" href="/"><span className="tc-brand-mark"><i/><i/><i/></span><span>MEVO <b>TRADE COPIER</b><small>EXECUTE · MANAGE · PROTECT</small></span></a>
      <div className="tc-workspace"><div className="tc-workspace-icon"><Network size={16}/></div><div><small>ACTIVE WORKSPACE</small><b>Institutional Preview</b><span><i/> Demo environment</span></div><ChevronDown size={14}/></div>
      <div className="tc-nav-label">CONTROL CENTRE</div>
      <nav className="tc-nav">{navItems.map(item=>{const Icon=item.icon;return <button key={item.label} className={section===item.label?'active':''} onClick={()=>setSection(item.label)}><Icon size={17}/><span>{item.label}</span>{item.badge&&<em>{item.badge}</em>}</button>})}</nav>
      <div className="tc-sidebar-spacer"/>
      <div className="tc-plan-card"><div className="tc-plan-top"><Crown size={25}/><span><b>Institutional</b><small>PREVIEW ACCESS</small></span></div><div className="tc-plan-status"><i/> Interface unlocked</div><div className="tc-plan-line"/></div>
      <a className="tc-back-link" href="/products"><ArrowRight size={13}/> Back to MEVO Platform</a>
      <div className="tc-sidebar-foot"><span className="tc-footer-symbol">M</span><span><b>MEVO TECH</b><small>Trade Smarter. Trade Safer.</small></span></div>
    </aside>
    <main className="tc-main">
      <header className="tc-header">
        <div className="tc-heading"><small>MEVO / PRODUCTS / TRADE COPIER PRO</small><h1>{section==='Dashboard'?'Institutional Control Centre':section}</h1></div>
        <div className="tc-header-right">
          <div className="tc-service"><i/><span><b>Service Online</b><small>DEMO INTERFACE</small></span></div>
          <div className="tc-time"><Clock3 size={17}/><span><b>Server Time</b><small>19:42:17 (GMT+2)</small></span></div>
          <div className="tc-profile"><div className="tc-avatar">A</div><span><b>Admin Preview</b><small>Workspace Owner</small></span><ChevronDown size={14}/></div>
        </div>
      </header>
      <div className="tc-content">
        <div className="tc-demo-ribbon"><span><ShieldCheck size={14}/> SIMULATED ENVIRONMENT</span><p>All values, accounts, events and metrics shown here are fictional interface samples. No accounts are connected and no transactions are performed.</p><b>PREVIEW BUILD</b></div>
        {section==='Dashboard'?<>
          <div className="tc-marketbar">
            <div className="tc-symbols">{symbols.map((s,i)=><button key={s} onClick={()=>setSymbol(s)} className={symbol===s?'selected':''}><span className={'tc-symbol-icon symbol-'+i}>{['✦','€','£','₿','¥'][i]}</span>{s}</button>)}</div>
            <div className="tc-market-meta"><span className="tc-market-quote"><small>{symbol} · DEMO QUOTE</small><b>{symbol==='XAUUSD'?'4,272.90':symbol==='EURUSD'?'1.08425':symbol==='GBPUSD'?'1.27140':symbol==='BTCUSD'?'97,420.00':'149.825'}</b><em>+0.04% ▲</em></span><div className="tc-timeframes">{frames.map(f=><button key={f} onClick={()=>setTimeframe(f)} className={timeframe===f?'active':''}>{f}</button>)}</div></div>
          </div>
          <section className="tc-top-grid">
            <article className="tc-panel tc-chart-panel">
              <div className="tc-panel-heading"><div><small><CandlestickChart size={14}/> MARKET OVERVIEW</small><h2>{symbol} <span>{timeframe}</span></h2></div><div className="tc-chart-tools"><span><i className="legend-price"/> Price</span><span><i className="legend-vwap"/> VWAP</span><span><i className="legend-band"/> ±1σ</span><button aria-label="Chart options"><MoreHorizontal size={16}/></button></div></div>
              <div className="tc-chart-stats"><span>O 4,271.12</span><span>H 4,273.45</span><span>L 4,269.80</span><span>C 4,272.90</span><b>+1.78 (+0.04%)</b><em>ILLUSTRATIVE DATA</em></div>
              <div className="tc-chart-wrap"><svg className="tc-candle-chart" viewBox="0 0 820 245" preserveAspectRatio="none" role="img" aria-label="Illustrative candlestick and VWAP chart">
                {[34,78,122,166,210].map(y=><g key={y}><path d={'M0 '+y+'H820'} className="tc-grid-line"/><text x="790" y={y-5} className="tc-axis-label">{(4300-(y*0.85)).toFixed(0)}</text></g>)}
                <path d="M0 160 C100 145 130 112 220 126 S340 95 420 109 S560 55 650 82 S740 55 790 48" className="tc-band-line"/>
                <path d="M0 195 C100 175 130 151 220 163 S340 128 420 140 S560 95 650 119 S740 90 790 83" className="tc-band-line lower"/>
                {candles.map((c,i)=>{const green=c.close<c.open;return <g key={i} className={green?'up':'down'}><line x1={c.x+5} x2={c.x+5} y1={c.high} y2={c.low} className="tc-wick"/><rect x={c.x} y={Math.min(c.open,c.close)} width="10" height={Math.max(5,Math.abs(c.open-c.close))} rx="1.5" className="tc-candle"/></g>})}
                <polyline points={vwapPoints} className="tc-vwap-line"/>
                <path d="M0 210H820" className="tc-axis-base"/>
              </svg><div className="tc-price-flag">{symbol==='XAUUSD'?'4,272.90':'1.08425'}</div></div>
              <div className="tc-chart-xaxis"><span>16:00</span><span>17:00</span><span>18:00</span><span>19:00</span><span>20:00</span><span>21:00</span></div>
            </article>
            <article className="tc-panel tc-master-panel">
              <div className="tc-panel-heading"><div><small><Network size={14}/> MASTER VS FOLLOWERS</small><h2>Account allocation</h2></div><span className="tc-mini-tag">SAMPLE</span></div>
              <div className="tc-account-hero"><div className="tc-account-icon master"><Crown size={23}/></div><div><small>MASTER ACCOUNT</small><b>{symbol} <em>▲</em></b><strong>+2.48%</strong></div><div className="tc-mini-spark purple"><svg viewBox="0 0 100 42"><path d="M0 36L12 29 22 33 33 22 44 26 56 13 68 18 80 7 100 2" /></svg></div></div>
              <div className="tc-divider-glow"/>
              <div className="tc-account-hero follower"><div className="tc-account-icon followers"><Users size={22}/></div><div><small>FOLLOWER ACCOUNTS</small><b>48 / 50</b><strong>96.0% Connected</strong></div><div className="tc-mini-spark cyan"><svg viewBox="0 0 100 42"><path d="M0 35L12 31 22 34 33 24 44 27 56 15 68 19 80 7 100 2"/></svg></div></div>
              <div className="tc-follower-progress"><span style={{width:'96%'}}/></div><div className="tc-follower-caption"><span>48 Active</span><span>2 Attention</span></div>
              <div className="tc-master-foot"><span><i/> Allocation preview stable</span><button onClick={()=>setSection('Accounts')}>View accounts <ArrowUpRight size={13}/></button></div>
            </article>
            <article className="tc-panel tc-risk-panel">
              <div className="tc-panel-heading"><div><small><ShieldCheck size={14}/> RISK OVERVIEW</small><h2>Exposure governance</h2></div><span className="tc-risk-pill"><i/> NORMAL</span></div>
              <div className="tc-risk-main"><div className="tc-risk-donut"><div><b>0.72%</b><small>Current risk</small></div></div><div className="tc-risk-bars"><div><span>Daily Limit</span><b>1.00%</b><i><em style={{width:'72%'}}/></i></div><div><span>Overall DD</span><b>5.00%</b><i><em style={{width:'25%'}}/></i></div><div><span>Max Exposure</span><b>8.00%</b><i><em style={{width:'43%'}}/></i></div></div></div>
              <div className="tc-risk-foot"><span><Shield size={13}/> Policy display only</span><button onClick={()=>setSection('Risk Manager')}>Risk details <ArrowUpRight size={13}/></button></div>
            </article>
          </section>
          <section className="tc-mid-grid">
            <article className="tc-panel tc-activity-panel">
              <div className="tc-panel-heading"><div><small><Zap size={14}/> COPIER ACTIVITY</small><h2>Recent event stream</h2></div><div className="tc-stream-status"><i className={demoPaused?'paused':''}/>{demoPaused?'Paused':'Live preview'} <span>Last update: 19:42:16</span></div><button className="tc-view-logs" onClick={()=>setSection('Audit Logs')}>View logs <ArrowUpRight size={13}/></button></div>
              <div className="tc-table-scroll"><table className="tc-table"><thead><tr><th>TIME</th><th>MASTER EVENT</th><th>SYMBOL</th><th>VOLUME</th><th>FOLLOWERS</th><th>STATUS</th><th>LATENCY</th></tr></thead><tbody>{activity.map((row,i)=><tr key={i}><td>{row[0]}</td><td>{row[1]}</td><td className={'asset asset-'+row[2].toLowerCase()}>{row[2]}</td><td>{row[3]}</td><td>{row[4]}</td><td><span className="tc-success"><Check size={11}/>{row[5]}</span></td><td>{row[6]}</td></tr>)}</tbody></table></div>
            </article>
            <div className="tc-right-stack">
              <article className="tc-panel tc-quality-panel"><div className="tc-panel-heading"><div><small><Gauge size={14}/> EXECUTION QUALITY</small><h2>Service metrics</h2></div><span className="tc-mini-tag">LAST 24H</span></div><div className="tc-gauges"><div className="tc-gauge green"><div><b>98.7%</b></div><span>Fill Rate</span></div><div className="tc-gauge blue"><div><b>12ms</b></div><span>Avg Latency</span></div><div className="tc-gauge purple"><div><b>0.24</b></div><span>Avg Slippage</span></div><div className="tc-gauge orange"><div><b>99.2%</b></div><span>Success Rate</span></div></div></article>
              <article className="tc-panel tc-groups-panel"><div className="tc-panel-heading"><div><small><Users size={14}/> ACCOUNT GROUPS</small><h2>Distribution groups</h2></div><button onClick={()=>setSection('Accounts')}>View all <ArrowUpRight size={12}/></button></div><div className="tc-group-list">{groups.map(g=><div key={g[0]}><span className="tc-group-icon"><Network size={13}/></span><span className="tc-group-name"><b>{g[0]}</b><i><em style={{width:g[2]}}/></i></span><strong>{g[2]}</strong></div>)}</div></article>
            </div>
          </section>
          <section className="tc-bottom-grid">
            <article className="tc-panel tc-broker-panel"><div className="tc-panel-heading"><div><small><Crown size={14}/> BROKER PERFORMANCE</small><h2>Provider overview</h2></div><span className="tc-mini-tag">TOP 3</span></div><div className="tc-broker-table"><div className="tc-broker-row head"><span>Broker</span><span>Execution Quality</span><span>Slippage</span><span>Status</span></div>{brokers.map((b,i)=><div className="tc-broker-row" key={b[0]}><b><i className={'broker-mark broker-'+i}>{['IC','EX','S'][i]}</i>{b[0]}</b><span><i className="tc-broker-dot"/> {b[1]}</span><span>{b[2]}</span><strong className={i===2?'good':'excellent'}><Check size={11}/>{b[3]}</strong></div>)}</div></article>
            <article className="tc-panel tc-infra-panel"><div className="tc-panel-heading"><div><small><Cloud size={14}/> INFRASTRUCTURE HEALTH</small><h2>Platform services</h2></div><span className="tc-mini-tag green-tag">DEMO</span></div><div className="tc-infra-content"><div className="tc-infra-list"><div><Server size={13}/><span>API Services</span><b>Online</b></div><div><Zap size={13}/><span>Message Queue</span><b>Healthy</b></div><div><Database size={13}/><span>Database</span><b>Healthy</b></div><div><ShieldCheck size={13}/><span>Failover Ready</span><b>Ready</b></div></div><div className="tc-health-emblem"><ShieldCheck size={38}/><b>All Systems</b><span>Operational</span></div></div></article>
            <article className="tc-panel tc-actions-panel"><div className="tc-panel-heading"><div><small><Zap size={14}/> QUICK ACTIONS</small><h2>Preview controls</h2></div><span className="tc-mini-tag">LOCAL ONLY</span></div><div className="tc-action-grid"><button className={demoPaused?'paused-action':''} onClick={()=>setDemoPaused(v=>!v)}><span className="action-icon play-icon">{demoPaused?<Play size={18}/>:<Pause size={18}/>}</span><b>{demoPaused?'Resume':'Pause'} Preview</b><small>Demo event stream</small></button><button className={emergencyStopped?'stop-active':''} onClick={()=>setEmergencyStopped(v=>!v)}><span className="action-icon stop-icon"><Square size={17}/></span><b>{emergencyStopped?'Reset Demo Stop':'Emergency Stop'}</b><small>Interface state only</small></button><button onClick={()=>setShowRisk(true)}><span className="action-icon settings-icon"><SlidersHorizontal size={18}/></span><b>Risk Settings</b><small>Read-only preview</small></button><button onClick={()=>setSimulationCount(v=>v+1)}><span className="action-icon simulation-icon"><FlaskConical size={18}/></span><b>Run Simulation</b><small>{simulationCount} local previews</small></button></div></article>
          </section>
          <footer className="tc-footer"><span>MEVO TRADE COPIER PRO <i/> INSTITUTIONAL INTERFACE</span><span>BUILD 0.9.4 · SIMULATED DATA ONLY · GMT+2</span></footer>
        </>:<section className="tc-subpage">
          <div className="tc-subpage-heading"><div><small>MEVO / TRADE COPIER PRO / {section.toUpperCase()}</small><h2>{section}</h2><p>{subpages[section]?.intro||'Preview workspace'}</p></div><span className="tc-mini-tag">INTERFACE PREVIEW</span></div>
          <div className="tc-subpage-cards">{(subpages[section]?.cards||[]).map(c=><article className="tc-panel" key={c[0]}><small>{c[0].toUpperCase()}</small><h3>{c[2]}</h3><p>{c[1]}</p><span className="tc-subpage-status"><i/> Preview record</span></article>)}</div>
          <article className="tc-panel tc-subpage-detail"><div className="tc-panel-heading"><div><small><ShieldCheck size={14}/> MODULE STATUS</small><h2>{section} workspace</h2></div><span className="tc-mini-tag">DEMO ONLY</span></div><p>This module is part of the institutional terminal design. The current build uses fictional preview data only; account connectivity, external services and transaction processing are not enabled.</p><button onClick={()=>setSection('Dashboard')}>Return to dashboard <ArrowRight size={14}/></button></article>
          <footer className="tc-footer"><span>MEVO TRADE COPIER PRO <i/> INSTITUTIONAL INTERFACE</span><span>BUILD 0.9.4 · SIMULATED DATA ONLY · GMT+2</span></footer>
        </section>}
      </div>
    </main>
    {showRisk&&<div className="tc-modal-backdrop" onClick={()=>setShowRisk(false)}><section className="tc-modal" onClick={e=>e.stopPropagation()}><button className="tc-modal-close" onClick={()=>setShowRisk(false)}><X size={18}/></button><small>RISK GOVERNANCE / PREVIEW ONLY</small><h2>Risk settings</h2><p>Read-only representation of the control surface shown in the reference design. Values below are illustrative and are not connected to a trading account or execution service.</p><div className="tc-modal-control"><span>Daily threshold <b>1.00%</b></span><input type="range" disabled value="35" readOnly/></div><div className="tc-modal-control"><span>Overall threshold <b>5.00%</b></span><input type="range" disabled value="60" readOnly/></div><div className="tc-modal-control"><span>Exposure ceiling <b>8.00%</b></span><input type="range" disabled value="45" readOnly/></div><div className="tc-modal-note"><ShieldCheck size={15}/> Preview only · No settings are applied.</div><button className="tc-modal-done" onClick={()=>setShowRisk(false)}>Close preview</button></section></div>}
  </div>
}

function ChartingTerminal(){
  const [symbol,setSymbol]=React.useState('XAUUSD');
  const [tf,setTf]=React.useState('15m');
  const [chartType,setChartType]=React.useState('Candles');
  const [activeIndicators,setActiveIndicators]=React.useState(['VWAP','EMA 50']);
  const [activeTool,setActiveTool]=React.useState('Crosshair');
  const [rightTab,setRightTab]=React.useState('Watchlist');
  const [leftTab,setLeftTab]=React.useState('Chart');
  const [showStudies,setShowStudies]=React.useState(false);
  const [showSearch,setShowSearch]=React.useState(false);
  const [query,setQuery]=React.useState('');
  const [saved,setSaved]=React.useState(false);
  const [layout,setLayout]=React.useState('1 chart');
  const [alert,setAlert]=React.useState(false);
  const symbols=[{s:'XAUUSD',n:'Gold / US Dollar',p:'2,684.32',d:'+0.42%',up:true},{s:'EURUSD',n:'Euro / US Dollar',p:'1.08426',d:'+0.18%',up:true},{s:'GBPUSD',n:'Pound / US Dollar',p:'1.27180',d:'−0.12%',up:false},{s:'USDJPY',n:'US Dollar / Yen',p:'149.820',d:'+0.26%',up:true},{s:'BTCUSD',n:'Bitcoin / US Dollar',p:'97,420.50',d:'+1.84%',up:true},{s:'US500',n:'S&P 500 Index',p:'6,042.80',d:'−0.31%',up:false}];
  const candles=Array.from({length:52},(_,i)=>{const base=58+Math.sin(i*.44)*12+Math.cos(i*.17)*9+i*.32;const o=base+Math.sin(i*1.7)*5;const c=base+Math.cos(i*1.31)*5;return {x:40+i*13.3,o:Math.min(o,c),c:Math.max(o,c),top:Math.max(o,c)+3+(i%4)*1.4,bottom:Math.min(o,c)-3-(i%3)*1.8,up:c>=o};});
  const toggleIndicator=(name)=>setActiveIndicators(v=>v.includes(name)?v.filter(x=>x!==name):[...v,name]);
  const selected=symbols.find(x=>x.s===symbol)||symbols[0];
  const shownSymbols=symbols.filter(x=>(x.s+' '+x.n).toLowerCase().includes(query.toLowerCase()));
  return <div className="chart-app">
    <aside className="chart-sidebar">
      <a className="chart-logo" href="/"><span className="chart-logo-mark"><i/><i/><i/></span><span>MEVO <b>QUANT</b><small>CHARTING TERMINAL</small></span></a>
      <div className="chart-profile"><span className="chart-profile-avatar">M</span><div><b>Workspace Alpha</b><small>PERSONAL WORKSPACE</small></div><ChevronDown size={13}/></div>
      <div className="chart-side-label">WORKSPACE</div>
      <button className={leftTab==='Chart'?'selected':''} onClick={()=>setLeftTab('Chart')}><CandlestickChart/> Chart <em>01</em></button>
      <button className={leftTab==='Watchlists'?'selected':''} onClick={()=>{setLeftTab('Watchlists');setRightTab('Watchlist')}}><LayoutDashboard/> Watchlists</button>
      <button className={leftTab==='Alerts'?'selected':''} onClick={()=>{setLeftTab('Alerts');setAlert(true)}}><Bell/> Alerts <span className="chart-count">2</span></button>
      <button className={leftTab==='Layouts'?'selected':''} onClick={()=>setLeftTab('Layouts')}><Workflow/> Layouts</button>
      <div className="chart-side-label">TOOLS</div>
      <button onClick={()=>setShowStudies(true)}><Activity/> Indicators</button>
      <button onClick={()=>setActiveTool('Trend line')}><Target/> Drawing tools</button>
      <button onClick={()=>setSaved(v=>!v)}><ShieldCheck/> Saved analysis <span className="chart-count">{saved?'1':'0'}</span></button>
      <div className="chart-sidebar-bottom"><div className="chart-storage"><div><Database size={14}/><b>Workspace storage</b></div><div className="chart-storage-bar"><i/></div><small>Demo workspace · Local preview</small></div><a href="/products">← Back to MEVO products</a><div className="chart-side-user"><span>MK</span><div><b>MEVO Workspace</b><small>Preview environment</small></div><MoreHorizontal size={16}/></div></div>
    </aside>
    <main className="chart-main">
      <header className="chart-topbar"><div className="chart-breadcrumb"><span>WORKSPACE</span><ChevronRight size={12}/><b>CHARTING</b><ChevronRight size={12}/><strong>{symbol}</strong></div><div className="chart-top-actions"><span className="chart-market-status"><i/> MARKET DATA PREVIEW</span><button onClick={()=>setSaved(v=>!v)}>{saved?<Check size={14}/>:<ShieldCheck size={14}/>} {saved?'Saved':'Save layout'}</button><button onClick={()=>setAlert(true)}><Bell size={14}/> Create alert</button><span className="chart-avatar">MK</span></div></header>
      <div className="chart-workspace">
        <div className="chart-titlebar"><div><small>MARKET ANALYSIS / SPOT FX & METALS</small><h1>Advanced Charting <span>PREVIEW</span></h1></div><div className="chart-title-meta"><span><i/> Demo data</span><span>Workspace updated just now</span></div></div>
        <div className="chart-disclaimer"><ShieldCheck size={14}/><span><b>SIMULATED MARKET VIEW</b> · Illustrative prices and chart history only. No live feed, brokerage connection or order execution.</span><button onClick={()=>setAlert(false)}>Preview mode</button></div>
        <section className="chart-market-toolbar">
          <button className="chart-symbol-select" onClick={()=>setShowSearch(v=>!v)}><span className="chart-symbol-glyph">{symbol==='BTCUSD'?'₿':symbol==='XAUUSD'?'Au':symbol==='US500'?'S':'€'}</span><span><b>{symbol}</b><small>{selected.n}</small></span><ChevronDown size={14}/></button>
          <div className="chart-toolbar-divider"/>
          <div className="chart-timeframes">{['1m','5m','15m','30m','1h','4h','1D','1W'].map(x=><button key={x} className={tf===x?'active':''} onClick={()=>setTf(x)}>{x}</button>)}</div>
          <div className="chart-toolbar-divider"/>
          <div className="chart-type-select">{['Candles','Line','Area'].map(x=><button key={x} className={chartType===x?'active':''} onClick={()=>setChartType(x)} title={x}>{x==='Candles'?<CandlestickChart size={15}/>:x==='Line'?<LineChart size={15}/>:<Activity size={15}/>}</button>)}</div>
          <div className="chart-toolbar-divider"/>
          <button className="chart-toolbar-btn" onClick={()=>setShowStudies(true)}><Activity size={15}/> Indicators</button>
          <button className="chart-toolbar-btn chart-hide-small" onClick={()=>setActiveTool('Crosshair')}><Target size={15}/> Compare</button>
          <div className="chart-toolbar-spacer"/>
          <button className="chart-toolbar-btn chart-hide-small" onClick={()=>setLayout(layout==='1 chart'?'2 charts':'1 chart')}><LayoutDashboard size={15}/> {layout}</button>
          <button className="chart-icon-btn" onClick={()=>setSaved(v=>!v)} title="Save chart"><ShieldCheck size={15}/></button>
          <button className="chart-icon-btn" onClick={()=>setAlert(true)} title="Create alert"><Bell size={15}/></button>
        </section>
        {showSearch&&<div className="chart-symbol-pop"><div className="chart-searchbox"><Search size={15}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search symbol or market"/></div>{shownSymbols.map(x=><button key={x.s} onClick={()=>{setSymbol(x.s);setShowSearch(false);setQuery('')}}><b>{x.s}</b><span>{x.n}</span><strong className={x.up?'positive':'negative'}>{x.p}</strong></button>)}</div>}
        <div className="chart-terminal-grid">
          <div className="chart-tools-rail">{[['Crosshair',Target],['Trend line',Activity],['Horizontal line',MoreHorizontal],['Measure',SlidersHorizontal],['Text note',FileText]].map(([name,I])=><button key={name} className={activeTool===name?'active':''} onClick={()=>setActiveTool(name)} title={name}><I size={17}/></button>)}<div/><button onClick={()=>setActiveTool('Zoom')} title="Zoom"><Search size={16}/></button><button onClick={()=>setActiveTool('Settings')} title="Chart settings"><Settings2 size={16}/></button></div>
          <section className="chart-canvas-panel">
            <div className="chart-canvas-head"><div><div className="chart-instrument-name"><span className="chart-instrument-icon">{symbol==='XAUUSD'?'Au':symbol==='BTCUSD'?'₿':symbol==='US500'?'S':'€'}</span><b>{symbol}</b><small>{selected.n}</small><span className="chart-market-tag">SPOT</span></div><div className="chart-ohlc"><span>O <b>2,679.18</b></span><span>H <b>2,688.45</b></span><span>L <b>2,676.90</b></span><span>C <b className="positive">2,684.32</b></span><span className="positive">+5.14 (+0.19%)</span></div></div><button className="chart-more-btn"><MoreHorizontal size={17}/></button></div>
            <div className="chart-legend"><span className="legend-price">{symbol} · {chartType.toUpperCase()} · {tf}</span>{activeIndicators.map(x=><span key={x} className={x==='VWAP'?'legend-vwap':'legend-ema'}>{x} <button onClick={()=>toggleIndicator(x)}>×</button></span>)}</div>
            <div className="chart-svg-wrap"><svg viewBox="0 0 790 440" preserveAspectRatio="none" className="chart-svg">
              {Array.from({length:8},(_,i)=><g key={'g'+i}><line x1="0" y1={22+i*54} x2="748" y2={22+i*54} className="chart-gridline"/><text x="784" y={26+i*54} className="chart-axis-text">{(2702-i*5.5).toFixed(2)}</text></g>)}
              {Array.from({length:9},(_,i)=><line key={'v'+i} x1={30+i*88} y1="0" x2={30+i*88} y2="410" className="chart-gridline vertical"/>)}
              {activeIndicators.includes('VWAP')&&<path d="M0 266 C65 260 90 248 140 256 S230 240 275 250 S355 218 410 228 S490 208 550 217 S640 190 748 188" className="chart-vwap"/>}
              {activeIndicators.includes('EMA 50')&&<path d="M0 320 C80 305 105 295 170 301 S280 280 340 278 S440 267 500 264 S620 250 748 226" className="chart-ema"/>}
              {chartType==='Candles'?candles.map((c,i)=><g key={i} className={c.up?'candle-up':'candle-down'}><line x1={c.x} x2={c.x} y1={410-c.top*3.45} y2={410-c.bottom*3.45} className="chart-wick"/><rect x={c.x-3.6} y={410-c.c*3.45} width="7.2" height={Math.max(3,(c.c-c.o)*3.45)} rx="1" className="chart-candle"/></g>):<path d="M0 276 C50 285 75 250 125 258 S200 220 250 240 S330 193 380 213 S455 175 510 193 S590 148 645 160 S710 128 748 120" className={chartType==='Area'?'chart-area-line':'chart-price-line'}/>}
              <line x1="0" y1="182" x2="748" y2="182" className="chart-current-line"/><rect x="750" y="171" width="40" height="22" rx="3" className="chart-price-label"/><text x="770" y="186" textAnchor="middle" className="chart-price-label-text">2684</text>
              <text x="10" y="18" className="chart-watermark">MEVO CHARTING · {symbol}</text>
            </svg><div className="chart-crosshair-label">{activeTool} tool selected</div></div>
            <div className="chart-time-axis"><span>08:00</span><span>09:00</span><span>10:00</span><span>11:00</span><span>12:00</span><span>13:00</span><span>14:00</span><span>15:00</span><span>16:00</span></div>
            <div className="chart-volume"><div className="chart-volume-title">VOLUME <span>Tick volume · illustrative</span></div><div className="chart-volume-bars">{Array.from({length:48},(_,i)=><i key={i} className={i%3===0?'down':''} style={{height:(12+(i*17)%39)+'px'}}/>)}</div></div>
            <div className="chart-bottom-tools"><span><Activity size={12}/> {activeTool} active</span><span>Auto scale · Logarithmic off</span><span>UTC+2</span></div>
          </section>
          <aside className="chart-right-panel">
            <div className="chart-right-tabs">{['Watchlist','Details','News'].map(x=><button key={x} className={rightTab===x?'active':''} onClick={()=>setRightTab(x)}>{x}</button>)}</div>
            {rightTab==='Watchlist'?<><div className="chart-watch-head"><b>Market watch</b><button onClick={()=>setShowSearch(true)}><Plus size={14}/></button></div><div className="chart-watch-columns"><span>SYMBOL</span><span>LAST</span><span>CHANGE</span></div><div className="chart-watch-list">{symbols.map(x=><button key={x.s} className={symbol===x.s?'selected':''} onClick={()=>setSymbol(x.s)}><span><b>{x.s}</b><small>{x.n}</small></span><strong>{x.p}</strong><em className={x.up?'positive':'negative'}>{x.d}</em></button>)}</div><div className="chart-watch-summary"><span>WATCHLIST TOTAL</span><b>06 MARKETS</b></div></>:rightTab==='Details'?<div className="chart-detail-panel"><small>INSTRUMENT OVERVIEW</small><h3>{symbol}</h3><p>{selected.n}</p>{[['Last price',selected.p],['Session change',selected.d],['Market status','Preview session'],['Asset class',symbol==='XAUUSD'?'Metals':symbol==='BTCUSD'?'Crypto':'FX / Index'],['Data source','Synthetic sample']].map(([a,b])=><div key={a}><span>{a}</span><b>{b}</b></div>)}</div>:<div className="chart-news-panel"><small>MARKET BRIEFING</small><h3>News feed preview</h3><p>News headlines and event context will be connected in a later data-provider milestone.</p><article><b>Economic calendar</b><span>Sample event · 14:30 UTC+2</span></article><article><b>Market briefing</b><span>Illustrative update · 11:00 UTC+2</span></article></div>}
            <div className="chart-right-lower"><div className="chart-right-lower-title"><b>Quick analysis</b><span>DEMO</span></div><div><span>Trend bias</span><b className="positive">Bullish</b></div><div><span>Volatility</span><b>Moderate</b></div><div><span>Session</span><b>London / NY</b></div></div>
          </aside>
        </div>
        <section className="chart-bottom-grid"><article className="chart-bottom-card"><small>MARKET SNAPSHOT</small><div className="chart-snapshot-row"><b>{symbol}</b><strong>{selected.p}</strong><em className={selected.up?'positive':'negative'}>{selected.d}</em></div><span>Illustrative snapshot · Not a live quote</span></article><article className="chart-bottom-card"><small>ACTIVE STUDIES</small><div className="chart-study-chips">{activeIndicators.map(x=><button key={x} onClick={()=>toggleIndicator(x)}>{x} <b>×</b></button>)}<button className="add-study" onClick={()=>setShowStudies(true)}>+ Add study</button></div><span>Studies are visual overlays in this demo.</span></article><article className="chart-bottom-card"><small>WORKSPACE STATUS</small><div className="chart-workspace-state"><i/> Local preview ready <span>·</span> No broker connection</div><span>Chart layout · {layout}</span></article></section>
        <footer className="chart-footer"><span>MEVO CHARTING <i/> ANALYSIS WORKSPACE</span><span>BUILD 0.1.0 · SIMULATED DATA ONLY · UTC+2</span></footer>
      </div>
    </main>
    {showStudies&&<div className="chart-modal-backdrop" onClick={()=>setShowStudies(false)}><section className="chart-modal" onClick={e=>e.stopPropagation()}><button className="chart-modal-close" onClick={()=>setShowStudies(false)}><X size={17}/></button><small>CHART CONFIGURATION</small><h2>Indicators & studies</h2><p>Choose the overlays shown on the sample chart. This preview does not calculate from live market data.</p>{['VWAP','EMA 50','EMA 200','Bollinger Bands','RSI panel','MACD panel'].map(x=><label key={x}><span>{x}</span><input type="checkbox" checked={activeIndicators.includes(x)} onChange={()=>toggleIndicator(x)}/></label>)}<button className="chart-modal-apply" onClick={()=>setShowStudies(false)}>Apply to chart</button></section></div>}
    {alert&&<div className="chart-modal-backdrop" onClick={()=>setAlert(false)}><section className="chart-modal" onClick={e=>e.stopPropagation()}><button className="chart-modal-close" onClick={()=>setAlert(false)}><X size={17}/></button><small>ALERT CENTRE / PREVIEW</small><h2>Chart alerts</h2><p>Alert configuration is shown as a design preview. No notifications or external triggers are active.</p><div className="chart-alert-preview"><Bell size={17}/><div><b>{symbol} price level alert</b><small>Illustrative condition · Not armed</small></div><span>PREVIEW</span></div><button className="chart-modal-apply" onClick={()=>setAlert(false)}>Close preview</button></section></div>}
  </div>
}

class ChartingErrorBoundary extends React.Component{
  constructor(props){super(props);this.state={error:null};}
  static getDerivedStateFromError(error){return {error};}
  componentDidCatch(error,info){console.error('MEVO Charting render failure:',error,info);}
  render(){
    if(this.state.error){
      return <main style={{minHeight:'100vh',background:'#080b1c',color:'#eef2ff',padding:'48px',fontFamily:'Inter,Arial,sans-serif'}}>
        <div style={{maxWidth:'900px',margin:'0 auto',border:'1px solid #493b78',background:'#11152b',padding:'28px'}}>
          <div style={{color:'#a78bfa',fontSize:'12px',letterSpacing:'2px',fontWeight:700}}>MEVO QUANT · CHARTING DIAGNOSTICS</div>
          <h1 style={{fontSize:'28px',margin:'16px 0'}}>Charting failed to initialize</h1>
          <p style={{color:'#bac4df'}}>The page caught a React rendering exception instead of failing silently. This diagnostic is temporary and does not connect to live market data.</p>
          <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',background:'#080b1c',border:'1px solid #303956',padding:'18px',color:'#fca5a5'}}>{String(this.state.error?.stack||this.state.error)}</pre>
          <a href="/" style={{display:'inline-block',marginTop:'18px',color:'#67e8f9'}}>← Return to MEVO website</a>
        </div>
      </main>;
    }
    return this.props.children;
  }
}

function App(){const path=location.pathname.replace(/\/$/,'')||'/';if(path==='/products/trade-copiers')return <CopierDemo/>;if(path===CHARTING_PATH)return <ChartingErrorBoundary><ChartingTerminal/></ChartingErrorBoundary>;const page=path==='/products'?<Products/>:path.startsWith('/products/')?<Detail id={path.split('/')[2]}/>:path==='/pricing'?<Simple title="Plans built around your workflow." desc="Subscription, product licence and bundle options will be published when entitlements and commercial terms are finalised."/>:path==='/resources'?<Simple title="Knowledge for better decisions." desc="Documentation, tutorials, MEVO Academy, FAQs and product updates will live here."/>:path==='/features'?<Simple title="Tools for the complete workflow." desc="Explore research, development, validation and connected trading technology across the MEVO ecosystem."/>:path==='/company'?<Simple title="Technology for a connected trading workflow." desc="MEVO QUANT is building an ecosystem of research, strategy development and trading technology products."/>:path==='/contact'?<Simple title="Connect with MEVO." desc="Contact and support channels will be published as the customer platform is prepared."/>:path==='/login'||path==='/get-started'?<Simple title="Your MEVO account." desc="Secure registration, sign-in and customer dashboard functionality are scheduled for the account infrastructure milestone."/>:path.startsWith('/legal/')?<Simple title="Legal information" desc="Formal policy documents will be published before commercial launch."/>:<Home/>;return <><Header/>{page}{path==='/'?null:<Footer/>}</>}
createRoot(document.getElementById('root')).render(<App/>);
