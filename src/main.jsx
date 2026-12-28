import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, ChevronDown,
  ChevronLeft, ChevronRight, CircleHelp, Command, CreditCard, Download,
  LayoutDashboard, LifeBuoy, Menu, Moon, MoreHorizontal, Package, Search,
  Settings, ShieldCheck, ShoppingBag, Sparkles, Sun, Users, Wallet, X,
  TrendingUp, Zap, Filter, Plus, ExternalLink
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
  BarChart, Bar, PieChart, Pie, Cell
} from "recharts";
import "./style.css";

const salesData = [
  { month: "Jan", revenue: 18500, expenses: 11200 },
  { month: "Feb", revenue: 22400, expenses: 13900 },
  { month: "Mar", revenue: 19800, expenses: 12100 },
  { month: "Apr", revenue: 28700, expenses: 15800 },
  { month: "May", revenue: 26300, expenses: 15100 },
  { month: "Jun", revenue: 34100, expenses: 17900 },
  { month: "Jul", revenue: 31800, expenses: 18300 },
  { month: "Aug", revenue: 39200, expenses: 20100 },
  { month: "Sep", revenue: 36500, expenses: 19400 },
  { month: "Oct", revenue: 44800, expenses: 22600 },
  { month: "Nov", revenue: 42100, expenses: 21900 },
  { month: "Dec", revenue: 52680, expenses: 24700 }
];
const channels = [
  { name: "Website", value: 48, color: "#6658e8" },
  { name: "Marketplace", value: 28, color: "#20b8a6" },
  { name: "Social media", value: 16, color: "#f3a64a" },
  { name: "Other", value: 8, color: "#cbd2e1" }
];
const initialOrders = [
  { id: "#NP-1048", customer: "Olivia Rhye", email: "olivia.r@example.com", product: "Growth plan", date: "Dec 27, 2026", amount: "$249.00", status: "Completed", initials: "OR", color: "lavender" },
  { id: "#NP-1047", customer: "Phoenix Baker", email: "phoenix@example.com", product: "Starter plan", date: "Dec 27, 2026", amount: "$89.00", status: "Processing", initials: "PB", color: "mint" },
  { id: "#NP-1046", customer: "Lana Steiner", email: "lana@example.com", product: "Enterprise plan", date: "Dec 26, 2026", amount: "$499.00", status: "Completed", initials: "LS", color: "peach" },
  { id: "#NP-1045", customer: "Demi Wilkinson", email: "demi@example.com", product: "Growth plan", date: "Dec 26, 2026", amount: "$249.00", status: "Pending", initials: "DW", color: "blue" },
  { id: "#NP-1044", customer: "Candice Wu", email: "candice@example.com", product: "Starter plan", date: "Dec 25, 2026", amount: "$89.00", status: "Completed", initials: "CW", color: "pink" }
];
const navGroups = [
  { label: "WORKSPACE", items: [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Analytics", icon: Activity },
    { name: "Orders", icon: ShoppingBag, count: "8" },
    { name: "Products", icon: Package },
    { name: "Customers", icon: Users }
  ]},
  { label: "MANAGE", items: [
    { name: "Payments", icon: Wallet },
    { name: "Reports", icon: TrendingUp },
    { name: "AI Insights", icon: Sparkles, special: true }
  ]}
];
const money = n => "$" + n.toLocaleString("en-US");

function App() {
  const [active, setActive] = useState("Overview");
  const [range, setRange] = useState("Last 12 months");
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [orders, setOrders] = useState(initialOrders);
  const [showAll, setShowAll] = useState(false);
  const [toast, setToast] = useState("");
  const [aiExpanded, setAiExpanded] = useState(false);

  const filteredOrders = useMemo(() => orders.filter(o =>
    [o.id, o.customer, o.email, o.product, o.status].join(" ").toLowerCase().includes(query.toLowerCase())
  ), [orders, query]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.__npToast);
    window.__npToast = window.setTimeout(() => setToast(""), 2600);
  };

  const changeStatus = (id) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: o.status === "Pending" ? "Processing" : o.status === "Processing" ? "Completed" : "Pending" } : o));
    notify("Order status updated");
  };

  const downloadReport = () => {
    const rows = [["Order ID","Customer","Email","Product","Date","Amount","Status"], ...orders.map(o => [o.id,o.customer,o.email,o.product,o.date,o.amount,o.status])];
    const csv = rows.map(row => row.map(v => `"${String(v).replaceAll('"','""')}"`).join(",")).join("\\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "novapulse-orders.csv";
    link.click();
    URL.revokeObjectURL(link.href);
    notify("Your CSV report has been downloaded");
  };

  const title = active === "Overview" ? "Good evening, Alex" : active;
  const subtitle = active === "Overview" ? "Here's what's happening with your business today." : `Explore your ${active.toLowerCase()} performance and manage your business.`;

  return (
    <div className={dark ? "app-shell dark" : "app-shell"}>
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Command size={19} strokeWidth={2.5}/></div>
          <span>nova<span className="brand-light">pulse</span></span>
          <button className="mobile-close icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={19}/></button>
        </div>
        <button className="workspace-switch">
          <div className="workspace-avatar">S</div>
          <span className="workspace-copy"><b>Studio North</b><small>Business workspace</small></span>
          <ChevronDown size={16}/>
        </button>
        <nav className="navigation">
          {navGroups.map(group => <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map(item => {
              const Icon = item.icon;
              return <button key={item.name} className={`nav-item ${active === item.name ? "active" : ""}`} onClick={() => {setActive(item.name);setMenuOpen(false);}}>
                <Icon size={18}/><span>{item.name}</span>
                {item.special && <span className="new-pill">NEW</span>}
                {item.count && <span className="nav-count">{item.count}</span>}
              </button>;
            })}
          </div>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><LifeBuoy size={17}/></div>
            <b>Need a hand?</b>
            <p>Visit our help center for tips and guides.</p>
            <button onClick={() => notify("Help center demo link")}>Open help center <ExternalLink size={13}/></button>
          </div>
          <button className="nav-item" onClick={() => notify("Settings are part of this demo")}><Settings size={18}/><span>Settings</span></button>
          <div className="profile-row">
            <div className="profile-avatar">AJ</div>
            <div className="profile-copy"><b>Alex Johnson</b><small>alex@studionorth.co</small></div>
            <MoreHorizontal size={19}/>
          </div>
        </div>
      </aside>

      {menuOpen && <div className="mobile-scrim" onClick={() => setMenuOpen(false)} />}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
            <div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{active}</b></div>
          </div>
          <div className="topbar-actions">
            <div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search anything..." /><kbd>⌘ K</kbd></div>
            <button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
            <div className="notice-wrap">
              <button className="icon-button notification-button" onClick={() => setNoticeOpen(!noticeOpen)} aria-label="Notifications"><Bell size={18}/><i/></button>
              {noticeOpen && <div className="notification-pop"><b>Notifications</b><p><span className="notice-dot"/> Your weekly report is ready.</p><p><span className="notice-dot teal"/> 3 new orders received today.</p><small>Just now · Demo notifications</small></div>}
            </div>
            <button className="top-avatar">AJ</button>
          </div>
        </header>

        <div className="content-wrap">
          <section className="page-heading">
            <div><div className="eyebrow"><span className="live-dot"/> YOUR BUSINESS AT A GLANCE</div><h1>{title}<span className="wave">✦</span></h1><p>{subtitle}</p></div>
            <div className="heading-actions">
              <button className="button secondary" onClick={downloadReport}><Download size={16}/> Export</button>
              <button className="button primary" onClick={() => notify("New report creation started")}><Plus size={16}/> Create report</button>
            </div>
          </section>

          {active !== "Overview" && <div className="section-notice"><Sparkles size={17}/><span><b>{active} preview:</b> This portfolio dashboard uses sample business data. Navigate between sections to explore the interface.</span></div>}

          <section className="metric-grid">
            <Metric title="Total revenue" value="$52,680" change="+12.8%" icon={Wallet} tone="purple" note="vs. previous month" />
            <Metric title="Total orders" value="1,284" change="+8.2%" icon={ShoppingBag} tone="teal" note="vs. previous month" />
            <Metric title="Active customers" value="8,549" change="+5.4%" icon={Users} tone="orange" note="vs. previous month" />
            <Metric title="Conversion rate" value="4.82%" change="-0.6%" down icon={Activity} tone="blue" note="vs. previous month" />
          </section>

          <section className="analytics-grid">
            <div className="panel revenue-panel">
              <div className="panel-heading">
                <div><h2>Revenue overview</h2><p>Track your income and expenses over time</p></div>
                <select value={range} onChange={e => setRange(e.target.value)} className="select-control"><option>Last 12 months</option><option>Last 6 months</option><option>Last 30 days</option></select>
              </div>
              <div className="chart-legend"><span><i className="legend-dot revenue-dot"/> Revenue <b>$52,680</b></span><span><i className="legend-dot expense-dot"/> Expenses <b>$24,700</b></span></div>
              <div className="revenue-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={range === "Last 6 months" ? salesData.slice(6) : range === "Last 30 days" ? salesData.slice(11) : salesData} margin={{top:12,right:8,left:0,bottom:0}}>
                    <defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7668ee" stopOpacity={0.2}/><stop offset="100%" stopColor="#7668ee" stopOpacity={0}/></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--grid)"/>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill:"var(--muted)",fontSize:11}} dy={10}/>
                    <YAxis axisLine={false} tickLine={false} tick={{fill:"var(--muted)",fontSize:11}} tickFormatter={v => `$${v/1000}k`} width={43}/>
                    <Tooltip contentStyle={{background:"var(--tooltip)",border:"1px solid var(--border)",borderRadius:12,color:"var(--text)",fontSize:12}} formatter={v => money(v)}/>
                    <Area type="monotone" dataKey="revenue" stroke="#7668ee" strokeWidth={2.7} fill="url(#revenueFill)" activeDot={{r:5,strokeWidth:0}}/>
                    <Area type="monotone" dataKey="expenses" stroke="#22b8a6" strokeWidth={2} strokeDasharray="5 4" fill="transparent" activeDot={{r:4,strokeWidth:0}}/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="panel channels-panel">
              <div className="panel-heading"><div><h2>Sales channels</h2><p>Where your customers find you</p></div><button className="more-button" onClick={() => notify("Channel options opened")}><MoreHorizontal size={19}/></button></div>
              <div className="donut-wrap">
                <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={channels} dataKey="value" nameKey="name" innerRadius={66} outerRadius={91} paddingAngle={4} stroke="none" startAngle={90} endAngle={-270}>{channels.map(c => <Cell key={c.name} fill={c.color}/>)}</Pie><Tooltip formatter={v => `${v}%`}/></PieChart></ResponsiveContainer>
                <div className="donut-center"><b>100%</b><span>Total sales</span></div>
              </div>
              <div className="channel-list">{channels.map(c => <div className="channel-row" key={c.name}><span><i style={{background:c.color}}/>{c.name}</span><b>{c.value}%</b></div>)}</div>
            </div>
          </section>

          <section className="bottom-grid">
            <div className="panel orders-panel">
              <div className="panel-heading orders-heading"><div><h2>Recent orders</h2><p>You have {orders.length} sample transactions in this demo</p></div><div className="orders-tools"><button className="filter-button" onClick={() => setShowAll(!showAll)}><Filter size={15}/>{showAll ? "Show less" : "View all"}</button><button className="more-button" onClick={downloadReport}><Download size={17}/></button></div></div>
              <div className="table-scroll"><table><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>PRODUCT</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th></th></tr></thead>
                <tbody>{(showAll ? filteredOrders : filteredOrders.slice(0,5)).map(o => <tr key={o.id}><td className="order-id">{o.id}</td><td><div className="customer-cell"><div className={`customer-avatar ${o.color}`}>{o.initials}</div><div><b>{o.customer}</b><small>{o.email}</small></div></div></td><td>{o.product}</td><td>{o.date}</td><td className="amount-cell">{o.amount}</td><td><button className={`status status-${o.status.toLowerCase()}`} onClick={() => changeStatus(o.id)} title="Click to cycle order status">{o.status}</button></td><td><button className="row-more" onClick={() => notify(`${o.id} · ${o.customer}`)}><MoreHorizontal size={17}/></button></td></tr>)}</tbody>
              </table>{filteredOrders.length === 0 && <div className="empty-state">No orders match your search.</div>}</div>
              <div className="table-footer"><span>Showing {Math.min(filteredOrders.length, showAll ? filteredOrders.length : 5)} of {filteredOrders.length} orders</span><div><button disabled><ChevronLeft size={15}/></button><button className="current-page">1</button><button onClick={() => setShowAll(true)}><ChevronRight size={15}/></button></div></div>
            </div>
            <div className="panel insights-panel">
              <div className="insight-title"><div className="ai-icon"><Sparkles size={17}/></div><div><h2>AI business insights</h2><p>Powered by Nova AI <span className="beta-pill">BETA</span></p></div></div>
              <div className="insight-highlight"><div className="insight-spark"><Zap size={16}/></div><div><b>Revenue is trending up!</b><p>Your revenue increased by 12.8% compared to last month.</p></div></div>
              <div className="insight-item"><span className="insight-bullet purple-bullet"/><div><b>Best-performing channel</b><p>Your website drives 48% of total sales. Consider investing in SEO.</p></div></div>
              <div className="insight-item"><span className="insight-bullet teal-bullet"/><div><b>Customer opportunity</b><p>Repeat customers are growing. Try a loyalty campaign to improve retention.</p></div></div>
              {aiExpanded && <div className="insight-item extra-insight"><span className="insight-bullet orange-bullet"/><div><b>Suggested next step</b><p>Review abandoned carts and send a targeted follow-up offer this week.</p></div></div>}
              <button className="insight-link" onClick={() => setAiExpanded(!aiExpanded)}>{aiExpanded ? "Show fewer insights" : "View all insights"} <ArrowUpRight size={15}/></button>
              <small className="demo-disclaimer">Demo insights generated from sample data — no live AI connection.</small>
            </div>
          </section>
          <footer className="footer"><span>© 2026 NovaPulse. Built for smarter business decisions.</span><span><ShieldCheck size={14}/> All systems operational <i className="footer-live"/></span></footer>
        </div>
      </main>
      {toast && <div className="toast"><span className="toast-check">✓</span>{toast}</div>}
    </div>
  );
}

function Metric({title,value,change,down,icon:Icon,tone,note}) {
  return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className={`metric-icon ${tone}`}><Icon size={18}/></div></div><div className="metric-value">{value}</div><div className="metric-bottom"><span className={`metric-change ${down ? "negative" : ""}`}>{down ? <ArrowDownRight size={14}/> : <ArrowUpRight size={14}/>} {change}</span><span>{note}</span></div><div className={`metric-decoration ${tone}`}/></div>;
}

createRoot(document.getElementById("root")).render(<App/>);
