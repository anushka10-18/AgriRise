import React from "react";

// --- Simple auth utilities (demo) ---
function loadUsers() {
  try {
    const s = localStorage.getItem('agririse_users') || '[]';
    return JSON.parse(s);
  } catch (e) { return []; }
}
function saveUsers(users) {
  localStorage.setItem('agririse_users', JSON.stringify(users));
}
function findUserByEmail(email) {
  return loadUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
}
function saveCurrentUser(user) {
  localStorage.setItem('agririse_current_user', JSON.stringify(user));
}
function loadCurrentUser() {
  try { return JSON.parse(localStorage.getItem('agririse_current_user')); } catch(e){ return null; }
}
function logoutUser() {
  localStorage.removeItem('agririse_current_user');
}

function UnifiedRegister({ onDone }) {
  const [role, setRole] = React.useState('farmer'); // chosen role
  const [form, setForm] = React.useState({
    name: '', company: '', contact: '', email: '', phone: '', village: '', location: '', qty: '', capacity: '', password: ''
  });
  const [err, setErr] = React.useState('');

  function change(e){
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function clearForm() {
    setForm({
      name: '', company: '', contact: '', email: '', phone: '', village: '', location: '', qty: '', capacity: '', password: ''
    });
    setErr('');
  }

  function handleSubmit(e){
    e.preventDefault();
    setErr('');
    // Basic validation
    if (!form.email || !form.password) { setErr('Email and password required'); return; }
    if (!form.email.includes('@')) { setErr('Enter a valid email'); return; }
    if (form.password.length < 6) { setErr('Password must be at least 6 characters'); return; }
    if (findUserByEmail(form.email)) { setErr('Email already registered'); return; }

    const users = loadUsers();
    const timestamp = Date.now();
    if (role === 'farmer') {
      const newUser = {
        id: timestamp,
        role: 'farmer',
        name: form.name || 'Farmer',
        email: form.email,
        phone: form.phone,
        village: form.village,
        wasteKg: Number(form.qty) || 0,
        password: form.password
      };
      users.push(newUser);
      saveUsers(users);
      saveCurrentUser({ id: newUser.id, role: newUser.role, name: newUser.name, email: newUser.email });
      onDone && onDone(newUser);
      alert('Farmer registered (demo). Logged in as ' + newUser.name);
      clearForm();
      return;
    } else {
      const newUser = {
        id: timestamp,
        role: 'business',
        company: form.company || 'Business',
        contact: form.contact,
        email: form.email,
        location: form.location,
        capacityKg: Number(form.capacity) || 0,
        password: form.password
      };
      users.push(newUser);
      saveUsers(users);
      saveCurrentUser({ id: newUser.id, role: newUser.role, name: newUser.company, email: newUser.email });
      onDone && onDone(newUser);
      alert('Business registered (demo). Logged in as ' + newUser.company);
      clearForm();
      return;
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Register</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>Role</label>
          <select name="role-select" value={role} onChange={e => setRole(e.target.value)}>
            <option value="farmer">Farmer</option>
            <option value="business">Business</option>
          </select>

          {role === 'farmer' && (
            <>
              <label>Full name</label>
              <input name="name" value={form.name} onChange={change} placeholder="Name" />

              <label>Email</label>
              <input name="email" value={form.email} onChange={change} placeholder="Email" />

              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={change} placeholder="Phone (optional)" />

              <label>Village</label>
              <input name="village" value={form.village} onChange={change} placeholder="Village" />

              <label>Estimated waste (kg)</label>
              <input name="qty" type="number" value={form.qty} onChange={change} placeholder="e.g., 100" />
            </>
          )}

          {role === 'business' && (
            <>
              <label>Company / Unit name</label>
              <input name="company" value={form.company} onChange={change} placeholder="Company name" />

              <label>Contact person / phone</label>
              <input name="contact" value={form.contact} onChange={change} placeholder="Contact person or phone" />

              <label>Email</label>
              <input name="email" value={form.email} onChange={change} placeholder="Email" />

              <label>Location / City</label>
              <input name="location" value={form.location} onChange={change} placeholder="Location" />

              <label>Buying capacity (kg/day)</label>
              <input name="capacity" type="number" value={form.capacity} onChange={change} placeholder="e.g., 1000" />
            </>
          )}

          <label>Password</label>
          <input name="password" type="password" value={form.password} onChange={change} placeholder="Password (min 6 chars)" />

          {err && <div className="auth-err">{err}</div>}

          <button type="submit" className="auth-cta">Register & Login</button>

          <div className="auth-footer">
            <small>Already registered? <button type="button" className="link-btn" onClick={()=> onDone && onDone('go-login')}>Login</button></small>
          </div>
        </form>
      </div>
    </div>
  );
}


function LoginPage({ onLogin }) {
  const [form, setForm] = React.useState({ email:'', password:'', role:'farmer' });
  const [err, setErr] = React.useState('');
  function change(e){ setForm({...form, [e.target.name]: e.target.value}); }

  function handleSubmit(e){
    e.preventDefault();
    setErr('');
    const user = findUserByEmail(form.email);
    if (!user) { setErr('No account with this email'); return; }
    if (user.password !== form.password) { setErr('Incorrect password'); return; }
    if (user.role !== form.role) { setErr('Please select correct role'); return; }
    saveCurrentUser({ id: user.id, role: user.role, name: user.name || user.company, email: user.email });
    onLogin && onLogin(user);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>Username</label>
          <input name="email" value={form.email} onChange={change} placeholder="Email" />

          <label>Password</label>
          <input name="password" type="password" value={form.password} onChange={change} placeholder="Password" />

          <label>Role</label>
          <select name="role" value={form.role} onChange={change}>
            <option value="farmer">Farmer</option>
            <option value="business">Business</option>
          </select>

          {err && <div className="auth-err">{err}</div>}

          <button type="submit" className="auth-cta">Login</button>

          <div className="auth-footer">
            <span>Don't have an account? </span>
            <button type="button" className="link-btn" onClick={()=> onLogin && onLogin('go-register')}>Register</button>
          </div>
        </form>
      </div>
    </div>
  );
}


function Profile({ onLogout }) {
  const [user, setUser] = React.useState(loadCurrentUser());
  React.useEffect(()=>{ setUser(loadCurrentUser()); }, []);
  if (!user) return <div className="card"><h3>Not logged in</h3></div>;

  // load full user details from users DB
  const full = loadUsers().find(u => u.id === user.id) || user;

  return (
    <div className="card">
      <h3>Profile</h3>
      <div><strong>{full.name || full.company}</strong> ({full.role})</div>
      <div className="muted">{full.email}</div>
      {full.role === 'farmer' && (
        <>
          <div style={{marginTop:8}}>Village: {full.village || '—'}</div>
          <div>Estimated waste: {full.wasteKg || 0} kg</div>
        </>
      )}
      {full.role === 'business' && (
        <>
          <div style={{marginTop:8}}>Location: {full.location || '—'}</div>
          <div>Capacity: {full.capacityKg || 0} kg/day</div>
        </>
      )}
      <div style={{marginTop:12}}>
        <button className="primary" onClick={() => { logoutUser(); onLogout && onLogout(); }}>Logout</button>
      </div>
    </div>
  );
}


const mockFarmers = [
  { id: 1, name: "Ramesh (Village A)", wasteKg: 120, location: "Village A" },
  { id: 2, name: "Sita (Village B)", wasteKg: 80, location: "Village B" }
];

const mockBuyers = [
  { id: 1, name: "Biofuel Co.", category: "Biofuel" },
  { id: 2, name: "Compost Unit", category: "Compost" }
];

function Header({ onNav }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo">
          <img src="/src/logo.png" alt="AgriRise Logo" />
        </div>
        <div className="brandText">
          <div className="title">AgriRise</div>
          <div className="subtitle">Waste → Wealth</div>
        </div>
      </div>
      <nav className="nav">
        <button onClick={() => onNav("home")}>Home</button>
        <button onClick={() => onNav("market")}>Marketplace</button>
        <button onClick={() => onNav("insurance")}>Insurance</button>
        <button onClick={() => onNav("orders")}>Orders</button>
        
        <button onClick={() => onNav('login')}>Login</button>
        <button onClick={() => onNav("register")}>Register</button>
      </nav>
      



    </header>
  );
}

function Hero({ onGetStarted }) {
  return (
    <section className="hero section-animate">
      <div className="heroLeft">
        <h1 className="heroTitle">AgriRise — Turn Farm Waste into Income</h1>
        <p className="heroSub">A community platform that converts crop residues into value, offers micro-insurance, and supplies eco-friendly farm inputs.</p>
        <div className="controls">
          <button className="primary cta" onClick={onGetStarted}>Get Started</button>
          <a className="link" href="#how">How it works</a>
        </div>
        
      </div>
      <div className="heroRight small-anim">
        <img src="/src/logo.png" alt="AgriRise emblem" className="heroLogo" />
      </div>
    </section>
  );
}

function ProblemSolution() {
  return (
    <section className="ps section-animate">
      <h2>Problem → Our Solution</h2>
      <div className="psGrid">
        <div className="psCard small-anim">
          <div className="psIcon">🔥</div>
          <h4>Pollution from burning</h4>
          <p>Crop residue is often burned, harming air quality and health.</p>
          <div className="psAction">We convert residue into biofuel & compost.</div>
        </div>
        <div className="psCard small-anim">
          <div className="psIcon">💰</div>
          <h4>Low farmer income</h4>
          <p>Farmers lose value by discarding waste.</p>
          <div className="psAction">Marketplace connects farmers to buyers.</div>
        </div>
        <div className="psCard small-anim">
          <div className="psIcon">🛡️</div>
          <h4>Risk & uncertainty</h4>
          <p>Limited access to affordable crop insurance increases vulnerability.</p>
          <div className="psAction">Micro-insurance bundled with waste sales.</div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="how section-animate">
      <h2>How it works — 3 simple steps</h2>
      <div className="howGrid">
        <div className="howCard small-anim">
          <div className="howStep">1</div>
          <h4>List Waste</h4>
          <p>Farmers list crop residues on the Marketplace with quantity & pickup info.</p>
        </div>
        <div className="howCard small-anim">
          <div className="howStep">2</div>
          <h4>Buyers Purchase</h4>
          <p>Biofuel/compost buyers view listings, place orders, and arrange pickup.</p>
        </div>
        <div className="howCard small-anim">
          <div className="howStep">3</div>
          <h4>Earn & Insure</h4>
          <p>Proceeds credited to farmers; micro-insurance enrolls them automatically.</p>
        </div>
      </div>
    </section>
  );
}

function Marketplace() {
  const [listed, setListed] = React.useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = fd.get("name");
    const type = fd.get("type");
    const qty = fd.get("qty");
    setListed(prev => [...prev, { name, type, qty }]);
    e.target.reset();
    alert('Listed (demo)');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Marketplace</h2>

        <div style={{display:'flex', gap:16, alignItems:'flex-start', flexWrap:'wrap'}}>
          <form onSubmit={handleSubmit} className="auth-form" style={{flex:'1 1 320px', maxWidth:420}}>
            <label>Farmer name</label>
            <input name="name" placeholder="Name" required />

            <label>Waste type</label>
            <input name="type" placeholder="Paddy straw" required />

            <label>Quantity (kg)</label>
            <input name="qty" type="number" placeholder="e.g., 100" required />

            <button className="auth-cta" type="submit">List Waste</button>
          </form>

          <div style={{flex:'1 1 300px', maxWidth:420}}>
            <h4 style={{marginTop:0}}>Buyers (nearby)</h4>
            <ul className="list" style={{marginTop:8}}>
              {mockBuyers.map(b => (
                <li key={b.id} className="list-item">
                  <div>
                    <div className="bold">{b.name}</div>
                    <div className="muted">{b.category}</div>
                  </div>
                  <button className="primary" onClick={()=>alert(`Contacting ${b.name} (demo)`)}>Contact</button>
                </li>
              ))}
            </ul>

            <div style={{marginTop:12}}>
              <button className="link" onClick={()=>{ 
                // export sample CSV of listings (demo)
                const csv = ['name,type,qty', ...listed.map(l=>`${l.name},${l.type},${l.qty}`)].join('\\n');
                const blob = new Blob([csv], {type:'text/csv'}); const url = URL.createObjectURL(blob);
                const a = document.createElement('a'); a.href = url; a.download = 'listings.csv'; a.click();
              }}>Export listings CSV</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


function Insurance() {
  const [quote, setQuote] = React.useState(null);
  const getQuote = (amount) => {
    const premium = Math.max(50, Math.round(amount * 0.012));
    setQuote(premium);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Micro-Insurance (Demo)</h2>

        <form className="auth-form" onSubmit={(e)=>{e.preventDefault(); alert('Insurance purchase (demo)');}}>
          <label>Farmer / Business Email</label>
          <input name="email" placeholder="Email" />

          <label>Sum insured</label>
          <select onChange={e => getQuote(Number(e.target.value))} defaultValue="10000">
            <option value="10000">₹10,000</option>
            <option value="25000">₹25,000</option>
            <option value="50000">₹50,000</option>
          </select>

          {quote !== null && <div style={{marginTop:8}} className="auth-err">Estimated Premium: <strong>₹{quote} / year</strong></div>}

          <button className="auth-cta" type="submit" style={{marginTop:14}}>Buy (Demo)</button>

          <div style={{marginTop:12, color:'var(--muted)'}}>Premiums shown are demo values for Villagethon presentation.</div>
        </form>
      </div>
    </div>
  );
}


function Orders() {
  const [orders] = React.useState([
    { id: 1, farmer: "Ramesh", qty: "100kg", buyer: "Biofuel Co.", status: "Pending" }
  ]);

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Orders / Transactions</h2>

        <div style={{overflowX:'auto', marginTop:10}}>
          <table className="orders" style={{width:'100%', borderCollapse:'collapse'}}>
            <thead>
              <tr>
                <th style={{textAlign:'left', padding:8}}>Farmer</th>
                <th style={{textAlign:'left', padding:8}}>Qty</th>
                <th style={{textAlign:'left', padding:8}}>Buyer</th>
                <th style={{textAlign:'left', padding:8}}>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td style={{padding:8}}>{o.farmer}</td>
                  <td style={{padding:8}}>{o.qty}</td>
                  <td style={{padding:8}}>{o.buyer}</td>
                  <td style={{padding:8}}>{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{marginTop:14}}>
          <button className="link" onClick={()=>alert('Download statement (demo)')}>Download CSV</button>
        </div>
      </div>
    </div>
  );
}



// Chatbot floating widget (collapsed bottom-right → expands to right column)
// ChatbotWidget — improved assistant-like demo
function ChatbotWidget() {
  const { t } = typeof useLang === 'function' ? useLang() : { t: (k)=>k }; // use i18n if available
  const [open, setOpen] = React.useState(false);
  const [history, setHistory] = React.useState([
    { who: "bot", text: "Hi — I'm AgriRise Assistant. I can help with selling waste, insurance, marketplace flows, and demo questions. Ask me anything." }
  ]);
  const [q, setQ] = React.useState("");
  const boxRef = React.useRef(null);
  React.useEffect(() => { const el = boxRef.current; if (el) el.scrollTop = el.scrollHeight; }, [history, open]);

  // --- small helper: push message
  function pushMessage(who, text) {
    setHistory(h => [...h, { who, text }]);
  }

  // --- assistant-style reply builder (persona + helpfulness)
  function assistantReplyFor(userText) {
    const text = userText.trim().toLowerCase();

    // Shortcut suggestions (quick buttons)
    const suggestions = [
      "How to list waste",
      "Get insurance quote",
      "Export listings CSV",
      "Register as farmer"
    ];

    // small intent matching
    if (/sell|list|listing|how to list|how do i list|post waste/.test(text)) {
      return {
        reply: "To list waste: open Marketplace → 'List Waste', enter name, waste type and quantity, then click 'List Waste'. Would you like a quick step-by-step?",
        followups: ["Show me step-by-step", "Open Marketplace"]
      };
    }

    if (/insurance|premium|quote|insur/i.test(text)) {
      return {
        reply: "Micro-insurance (demo) shows estimated premiums based on the sum insured. Go to Insurance, choose amount and click 'Get Quote'. Ask me to estimate for a specific sum (like ₹25000).",
        followups: ["Estimate for ₹25000", "How to buy insurance?"]
      };
    }

    if (/price|buyer|buy|biofuel|compost|who buys/.test(text)) {
      return {
        reply: "Buyers include local biofuel units and compost producers. On Marketplace you can see nearby buyers and contact them. Want me to show a buyer message template you can send?",
        followups: ["Show buyer message template", "How to contact buyer"]
      };
    }

    if (/login|sign in|register|sign up|create account/.test(text)) {
      return {
        reply: "Use the Register button to create an account (choose Farmer or Business). After registering you'll be logged in automatically. Do you want a registration checklist?",
        followups: ["Registration checklist", "Open Register"]
      };
    }

    if (/help|what can you do|features|demo/.test(text)) {
      return {
        reply: "I can guide you through listing waste, getting an insurance quote, registering users, and exporting CSVs. Ask me 'How to list', 'Get insurance quote', or 'Register as farmer'.",
        followups: suggestions
      };
    }

    if (/hi|hello|hey|thank/.test(text)) {
      return {
        reply: "Hello! 👋 How can I help you today? You can ask about listing waste, insurance, or account setup.",
        followups: suggestions
      };
    }

    // fallback: give a friendly, step-by-step help + offer clarifying question
    return {
      reply: "I can help with that. Could you tell me briefly: is this about (1) listing waste, (2) buying as a business, or (3) insurance? Reply with the number or ask in detail.",
      followups: ["1 — listing waste", "2 — buying", "3 — insurance"]
    };
  }

  // --- send message handler (connected to UI)
  async function sendMessage() {
    if (!q.trim()) return;
    const userText = q.trim();
    pushMessage("user", userText);
    setQ("");

    // show typing indicator
    pushMessage("bot", "…"); // placeholder
    // delay slightly to feel natural
    await new Promise(res => setTimeout(res, 450));

    // remove typing placeholder
    setHistory(h => {
      // drop the last '…' placeholder
      const last = h[h.length - 1];
      if (last && last.who === "bot" && last.text === "…") return h.slice(0, h.length - 1);
      return h;
    });

    // --- local assistant reply
    const result = assistantReplyFor(userText);

    // Format answer in a friendly, step-by-step tone
    let botText = result.reply;

    // Add short extra clarification / step bullets where relevant
    if (result.followups && result.followups.length) {
      botText += "\n\nQuick options: " + result.followups.join(" • ");
    }

    pushMessage("bot", botText);

    // OPTIONAL: If you want more advanced responses, you can call an LLM here.
    // See commented example below.
  }

  return (
    <>
      <div className={`chat-widget-panel ${open ? "open" : ""}`} role="dialog" aria-hidden={!open}>
        <div className="chat-widget-header">
          <div style={{display:'flex', alignItems:'center', gap:10}}>
            <img src="/src/logo.png" alt="logo" style={{height:28}} />
            <div style={{fontWeight:700}}>AgriRise Assistant</div>
          </div>
          <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
        </div>

        <div ref={boxRef} className="chat-widget-body" style={{display:'flex', flexDirection:'column'}}>
          {history.map((m,i) => (
            <div key={i} className={`chat-msg ${m.who}`} style={{marginBottom:8}}>
              {m.text.split("\n").map((line, idx) => <div key={idx} style={{whiteSpace:'pre-wrap'}}>{line}</div>)}
            </div>
          ))}
        </div>

        <div className="chat-widget-footer">
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") sendMessage(); }}
            placeholder={ t ? t('auth.username') : "Ask about selling, insurance, or accounts..." }
            aria-label="Chat input"
          />
          <button className="chat-send" onClick={sendMessage}>Send</button>
        </div>
      </div>

      <button
        className={`chat-widget-toggle ${open ? "open" : ""}`}
        onClick={() => setOpen(o => !o)}
        aria-label="Open chat"
      >
        💬
      </button>
    </>
  );
}



function Dashboard() {
  return (
    <div className="grid-3">
      <div className="card">
        <div className="muted">Total Waste Listed</div>
        <div className="large">{mockFarmers.reduce((s,f)=>s+f.wasteKg,0)} kg</div>
      </div>
      <div className="card">
        <div className="muted">Registered Farmers</div>
        <div className="large">{mockFarmers.length}</div>
      </div>
      <div className="card">
        <div className="muted">Nearby Buyers</div>
        <div className="large">{mockBuyers.length}</div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = React.useState("home");

  return (
    <div className="app">
      <Header onNav={setView} />
      <main className="container">
        {view === "home" && <> <div className="card section-animate" style={{textAlign:"center", marginBottom:"20px"}}>
    <h2>👋 Welcome to AgriRise!</h2>
    <p>Turning farm waste into wealth, securing farmers, and supplying sustainable inputs for industries.</p>
  </div>

  <Hero onGetStarted={() => setView("market")} />
  <ProblemSolution />
  <HowItWorks />
  <div className="grid-2">
    <div className="card">
      <h3>Why AgriRise?</h3>
      <p>Turn waste into income, access micro-insurance, and buy eco-inputs — all in local languages.</p>
    </div>
    <div className="card">
      <h3>Impact</h3>
      <ul>
        <li>Reduce crop burning</li>
        <li>Increase farmer income</li>
        <li>Supply sustainable raw materials</li>
      </ul>
    </div>
  </div> </>}
        {view === "market" && <Marketplace />}
        {view === "insurance" && <Insurance />}
        {view === "orders" && <Orders />}
       

        {/* 👇 Add your Login / Register / Profile routes here */}
        {view === "login" && <LoginPage onLogin={(u)=> {
          if (u === 'go-register') { setView('choose-register'); return; }
          // if u is user object, navigate to profile or marketplace
          setView('profile');
        }} />}

        {view === "register-farmer" && <FarmerRegister onDone={(user)=> setView('profile')} />}
        {view === "register-business" && <BusinessRegister onDone={(user)=> setView('profile')} />}

        {view === "choose-register" && (
          <div className="grid-2">
            <div className="card">
              <h3>Register as Farmer</h3>
              <p>List waste and earn extra income.</p>
              <button className="primary" onClick={()=>setView('register-farmer')}>Farmer Register</button>
            </div>
            <div className="card">
              <h3>Register as Business</h3>
              <p>Buy sustainable raw materials from farmers.</p>
              <button className="primary" onClick={()=>setView('register-business')}>Business Register</button>
            </div>
          </div>
        )}

        {view === "login" && <LoginPage onLogin={(u)=> {
  if (u === 'go-register') { setView('register'); return; }
  setView('profile');
}} />}

{view === "register" && <UnifiedRegister onDone={(res)=> {
  if (res === 'go-login') { setView('login'); return; }
  setView('profile'); // after register, go to profile
}} />}

{view === "profile" && <Profile onLogout={() => setView('home')} />}


        <footer className="footer">AgriRise — Villagethon 2025 • Prototype demo</footer>
          return (
    <div className="app">
      <Header onNav={setView} />
      <main className="container">
        { /* ... your view conditional rendering ... */ }
      </main>

      {/* add chatbot widget so it's always available */}
      <ChatbotWidget />
    </div>
  );

      </main>
    </div>
  );
}
