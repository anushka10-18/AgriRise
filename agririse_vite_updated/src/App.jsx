
import React from "react";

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
          <img src="/src/assets/logo.png" alt="AgriRise Logo" />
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
        <button onClick={() => onNav("chat")}>Chatbot</button>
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
        <div className="impactRow">
          <div className="impactCard small-anim">
            <div className="impactNum">1200<small>kg</small></div>
            <div className="impactLabel">Waste listed</div>
          </div>
          <div className="impactCard small-anim">
            <div className="impactNum">350<small>+</small></div>
            <div className="impactLabel">Farmers joined</div>
          </div>
          <div className="impactCard small-anim">
            <div className="impactNum">₹1.2L</div>
            <div className="impactLabel">Income distributed</div>
          </div>
        </div>
      </div>
      <div className="heroRight small-anim">
        <img src="/src/assets/logo.png" alt="AgriRise emblem" className="heroLogo" />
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
    alert("Listed (demo)");
  };
  return (
    <div className="grid-2">
      <div className="card">
        <h3>List Waste for Sale</h3>
        <form onSubmit={handleSubmit} className="stack">
          <input name="name" placeholder="Farmer name" required />
          <input name="type" placeholder="Waste type (paddy straw)" required />
          <input name="qty" placeholder="Quantity (kg)" type="number" required />
          <button className="primary">List Waste</button>
        </form>
      </div>

      <div className="card">
        <h3>Buyers (nearby)</h3>
        <ul className="list">
          {mockBuyers.map(b => (
            <li key={b.id} className="list-item">
              <div>
                <div className="bold">{b.name}</div>
                <div className="muted">{b.category}</div>
              </div>
              <button className="secondary">Contact</button>
            </li>
          ))}
        </ul>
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
    <div className="card">
      <h3>Micro-Insurance (demo)</h3>
      <p>Select sum insured and see estimated premium (demo numbers).</p>
      <div className="row">
        <select onChange={e => getQuote(Number(e.target.value))}>
          <option value="10000">₹10,000</option>
          <option value="25000">₹25,000</option>
          <option value="50000">₹50,000</option>
        </select>
        <button onClick={() => getQuote(10000)} className="primary">Get Quote</button>
      </div>
      {quote !== null && <div className="muted">Premium: <strong>₹{quote} / year</strong> (demo)</div>}
    </div>
  );
}

function Orders() {
  const [orders] = React.useState([
    { id: 1, farmer: "Ramesh", qty: "100kg", buyer: "Biofuel Co.", status: "Pending" }
  ]);
  return (
    <div className="card">
      <h3>Orders / Transactions</h3>
      <table className="orders">
        <thead><tr><th>Farmer</th><th>Qty</th><th>Buyer</th><th>Status</th></tr></thead>
        <tbody>
          {orders.map(o => <tr key={o.id}><td>{o.farmer}</td><td>{o.qty}</td><td>{o.buyer}</td><td>{o.status}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

function Chatbot() {
  const [history, setHistory] = React.useState([
    { who: "bot", text: "Hello! Ask me about schemes, insurance or selling waste." }
  ]);
  const [q, setQ] = React.useState("");
  const send = () => {
    if (!q) return;
    setHistory(h => [...h, { who: "user", text: q }]);
    let resp = "Sorry, I don't have that info in demo.";
    const lq = q.toLowerCase();
    if (lq.includes("pm kisan")) resp = "PM-Kisan: Direct cash transfer to eligible farmers. Check eligibility on govt portal.";
    if (lq.includes("insurance")) resp = "Micro-insurance is available from ₹120/yr (demo). We help you compare plans.";
    if (lq.includes("sell")) resp = "List your crop residue in Marketplace -> List Waste for Sale.";
    setTimeout(() => setHistory(h => [...h, { who: "bot", text: resp }]), 700);
    setQ("");
  };
  return (
    <div className="card chatbot">
      <h3>Smart Chatbot (demo)</h3>
      <div className="chat-window">
        {history.map((m,i) => <div key={i} className={`msg ${m.who}`}>{m.text}</div>)}
      </div>
      <div className="chat-input">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Ask about schemes, insurance, selling..." />
        <button className="primary" onClick={send}>Send</button>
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
        {view === "home" && <>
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
          </div>
        </>}
        {view === "market" && <Marketplace />}
        {view === "insurance" && <Insurance />}
        {view === "orders" && <Orders />}
        {view === "chat" && <Chatbot />}
        <footer className="footer">AgriRise — Villagethon 2025 • Prototype demo</footer>
      </main>
    </div>
  );
}
