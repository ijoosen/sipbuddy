import { useEffect, useRef, useState } from 'react';

type IconName = 'home' | 'tracking' | 'progress' | 'bottle' | 'family' | 'bell' | 'settings' | 'arrow' | 'plus' | 'check' | 'drop' | 'battery' | 'bluetooth' | 'clock' | 'close' | 'logout';
function Icon({ name, className = 'w-5 h-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z" /></>,
    tracking: <><path d="M4 5h16M4 12h16M4 19h16" /><circle cx="8" cy="5" r="2" fill="currentColor" /><circle cx="16" cy="12" r="2" fill="currentColor" /><circle cx="9" cy="19" r="2" fill="currentColor" /></>,
    progress: <><path d="M4 4v16h17M9 15v-4m5 4V7m5 8V3" /></>,
    bottle: <><path d="M9 3h6v4l3 4v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l3-4ZM9 6h6M6 13h12" /></>,
    family: <><circle cx="9" cy="7" r="3" /><path d="M3 21v-3a6 6 0 0 1 12 0v3m2-17a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 5v2" /></>,
    bell: <><path d="M5 16h14l-2-3V9A5 5 0 0 0 7 9v4Zm5 4h4" /></>,
    settings: <><path d="m10 3-1 3-3 1-3 3 2 3-1 4 4 1 2 3h4l2-3 4-1-1-4 2-3-3-3-3-1-1-3Z" /><circle cx="12" cy="12" r="3" /></>,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    plus: <path d="M12 5v14M5 12h14" />,
    check: <path d="m5 12 4 4L19 6" />,
    drop: <path d="M12 3S5 11 5 15a7 7 0 0 0 14 0c0-4-7-12-7-12Z" />,
    battery: <><rect x="2" y="6" width="17" height="12" rx="3" /><path d="M22 10v4M6 10v4m4-4v4m4-4v4" /></>,
    bluetooth: <path d="m7 7 10 10-5 4V3l5 4L7 17" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    logout: <><path d="M10 4H4v16h6m-1-8h12m-4-4 4 4-4 4" /></>,
  };
  return <svg className={`${className} shrink-0`} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
const officialLogo = '/sipbuddy-official-logo.png';
function BrandLogo({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <svg viewBox="0 0 240 100" role="img" aria-label="Official SipBuddy logo unavailable" className={`block max-w-full h-auto ${className}`}><rect width="240" height="100" fill="white" /><text x="120" y="55" textAnchor="middle" fill="#15364a" fontSize="14">Official logo unavailable</text></svg>
    : <img src={officialLogo} alt="SipBuddy official logo with three blue rays" width={1460} height={604} className={`block max-w-full h-auto object-contain ${className}`} onError={() => setFailed(true)} />;
}
function Bottle({ small = false }: { small?: boolean }) {
  const [logoFailed, setLogoFailed] = useState(false);
  return <svg viewBox="0 0 200 320" className={small ? 'h-36 w-24' : 'h-64 w-40 md:h-72 md:w-44'} role="img" aria-label="Blue SipBuddy smart bottle with yellow carry loop">
    <defs><linearGradient id="body" x1="0" x2="1"><stop stopColor="#1478c8" /><stop offset=".45" stopColor="#50bbfc" /><stop offset="1" stopColor="#168fe0" /></linearGradient><linearGradient id="lid"><stop stopColor="#ffbd21" /><stop offset="1" stopColor="#ffdf70" /></linearGradient></defs>
    <ellipse cx="100" cy="300" rx="63" ry="10" fill="#15364a" fillOpacity=".12" />
    <path d="M128 45c0-40 44-27 36 5l-15 39" fill="none" stroke="#ffc42e" strokeWidth="12" />
    <rect x="65" y="23" width="70" height="38" rx="14" fill="url(#lid)" /><path d="M65 48h70v26H65Z" fill="#124d78" />
    <path d="M63 67h74l18 31v168q0 25-25 25H70q-25 0-25-25V98Z" fill="url(#body)" />
    <path d="M57 111v147q0 19 16 20" fill="none" stroke="#a6e0ff" strokeWidth="5" strokeOpacity=".6" strokeLinecap="round" />
    <rect x="46" y="135" width="108" height="90" rx="5" fill="#208bd4" fillOpacity=".6" />
    <path d="M100 146s-19 22-19 33a19 19 0 0 0 38 0c0-11-19-33-19-33Z" fill="#ddf5f5" />
    <path d="m91 180 6 5 12-13" fill="none" stroke="#168fe0" strokeWidth="4" strokeLinecap="round" />
    {logoFailed
      ? <text x="100" y="214" textAnchor="middle" fill="white" fontSize="14">Logo unavailable</text>
      : <image href={officialLogo} x="52" y="190" width="96" height="40" preserveAspectRatio="xMidYMid meet" onError={() => setLogoFailed(true)} />}
    <rect x="68" y="266" width="64" height="5" rx="2.5" fill="#b9f8e5" />
  </svg>;
}
type Drink = { amount: number; time: string };
type Child = { id: number; name: string; age: number; goal: number; avatar: string; bottle: string; connected: boolean; led: boolean; drinks: Drink[]; lastSync?: string };
function readSaved<T,>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}
type LocationState = { sipbuddy: true; page: string; screen: string; modal: string };
const initial: Child[] = [
  { id: 1, name: 'Emma', age: 8, goal: 1200, avatar: '👧🏻', bottle: "Emma’s Ocean Buddy", connected: true, led: true, drinks: [{ amount: 150, time: '08:15' }, { amount: 200, time: '10:30' }, { amount: 150, time: '12:45' }, { amount: 150, time: '14:20' }] },
  { id: 2, name: 'Oliver', age: 6, goal: 1000, avatar: '👦🏽', bottle: "Oliver’s Blue Buddy", connected: false, led: true, drinks: [{ amount: 200, time: '09:00' }, { amount: 150, time: '11:15' }] },
];
const nav: { name: string; icon: IconName; description: string }[] = [
  { name: 'Home', icon: 'home', description: 'A little sip. A healthier day.' },
  { name: 'Tracking', icon: 'tracking', description: 'Every little sip, automatically tracked.' },
  { name: 'Progress', icon: 'progress', description: 'Small habits. Big steps forward.' },
  { name: 'Bottle', icon: 'bottle', description: 'A smart little companion for every adventure.' },
  { name: 'Family', icon: 'family', description: 'Healthy habits are better together.' },
];
const button = 'min-h-11 rounded-xl px-5 py-3 font-bold text-sm inline-flex items-center justify-center gap-2 transition hover:brightness-95 focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60';
const input = 'w-full min-h-12 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#168FE0]';
function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) { return <section className={`rounded-3xl border border-[#e8eef2] bg-white p-6 ${className}`}>{children}</section>; }
function Toggle({ value, onChange, label }: { value: boolean; onChange: () => void; label: string }) { return <button aria-label={label} aria-pressed={value} onClick={onChange} className="min-h-11 min-w-12 flex items-center focus-visible:ring-2 rounded-xl cursor-pointer"><span className={`w-11 h-6 rounded-full p-1 transition ${value ? 'bg-[#168FE0]' : 'bg-slate-300'}`}><span className={`block h-4 w-4 bg-white rounded-full transition ${value ? 'translate-x-5' : ''}`} /></span></button>; }
function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const old = document.activeElement as HTMLElement;
    const el = ref.current;
    const overlay = el?.parentElement;
    const siblings = Array.from(overlay?.parentElement?.children || []).filter(node => node !== overlay) as HTMLElement[];
    const previousInert = siblings.map(node => node.inert);
    siblings.forEach(node => { node.inert = true; });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    el?.querySelector<HTMLElement>('input, button')?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') close.current();
      if (e.key === 'Tab') {
        const items = el?.querySelectorAll<HTMLElement>('button, input, select, a[href]');
        if (!items?.length) return;
        const first = items[0], last = items[items.length - 1];
        if (!el?.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('keydown', key);
      siblings.forEach((node, i) => { node.inert = previousInert[i]; });
      document.body.style.overflow = overflow;
      old?.focus();
    };
  }, []);
  return <div className="fixed inset-0 bg-[#15364a]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div ref={ref} role="dialog" aria-modal="true" aria-labelledby="modal-title" className="bg-[#f8fafc] rounded-3xl p-6 w-full max-w-md max-h-[90dvh] overflow-y-auto shadow-xl"><div className="flex items-center justify-between mb-5"><h2 id="modal-title" className="text-xl font-extrabold">{title}</h2><button className={button + ' px-3'} aria-label="Close dialog" onClick={onClose}><Icon name="close" /></button></div>{children}</div></div>;
}
export default function App() {
  const [children, setChildren] = useState<Child[]>(() => { try { return JSON.parse(localStorage.getItem('sipbuddy-children') || 'null') || initial; } catch { return initial; } });
  const [parent, setParent] = useState(() => { try { return JSON.parse(localStorage.getItem('sipbuddy-parent') || 'null') || { name: 'Charlotte', email: 'charlotte.wilson@email.com' }; } catch { return { name: 'Charlotte', email: 'charlotte.wilson@email.com' }; } });
  const [selected, setSelected] = useState(() => readSaved('sipbuddy-selected', 1)), [page, setPage] = useState('Home');
  const [modal, setModal] = useState(''), [editing, setEditing] = useState<Child | null>(null);
  const [toast, setToast] = useState(''), [period, setPeriod] = useState('Weekly');
  const [screen, setScreenState] = useState(() => readSaved('sipbuddy-screen', 'app'));
  const [remember, setRemember] = useState(() => Boolean(readSaved('sipbuddy-remembered-email', '')));
  const setOnboarding = (_value: boolean) => { /* Onboarding is determined by the active screen. */ };
  const setScreen = (value: string) => {
    setModal('');
    setToast('');
    setSearch('idle');
    if (value === 'app') setPage('Home');
    setScreenState(value);
  };
  const routeRef = useRef('');
  useEffect(() => {
    const restore = (event: PopStateEvent) => {
      const state = event.state as LocationState | null;
      if (!state?.sipbuddy) return;
      routeRef.current = JSON.stringify(state);
      setPage(state.page);
      setScreenState(state.screen);
      setModal(state.modal);
      setToast('');
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);
  useEffect(() => {
    const state: LocationState = { sipbuddy: true, page, screen, modal };
    const signature = JSON.stringify(state);
    if (routeRef.current === signature) return;
    const previous = routeRef.current ? JSON.parse(routeRef.current) as LocationState : null;
    if (!previous || (previous.modal && !modal)) window.history.replaceState(state, '');
    else window.history.pushState(state, '');
    routeRef.current = signature;
  }, [page, screen, modal]);
  const [invites, setInvites] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem('sipbuddy-invites') || '[]'); } catch { return []; } });
  const [preferences, setPreferences] = useState<Record<string, boolean>>(() => { try { return JSON.parse(localStorage.getItem('sipbuddy-preferences') || 'null') || { 'Hydration notifications': true, 'Bottle connection alerts': true, 'Synchronization alerts': false, 'Share anonymous analytics': false }; } catch { return {}; } });
  const [search, setSearch] = useState('idle');
  const child = children.find(c => c.id === selected) || children[0];
  const sync = child.lastSync || (child.drinks.length ? `Today, ${child.drinks[child.drinks.length - 1].time}` : '—');
  const setSync = (_time: string) => {
    const now = new Date();
    const timestamp = `${now.toLocaleDateString()} ${now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
    setChildren(cs => cs.map(c => c.id === child.id ? { ...c, lastSync: timestamp } : c));
  };
  const total = child.drinks.reduce((sum, d) => sum + d.amount, 0), percent = Math.round(total / child.goal * 100);
  const week = [950, 1150, 1200, 900, 1300, 1100, total].map(v => Math.round(v * (child.id === 1 ? 1 : .8)));
  week[6] = total;
  const update = (change: Partial<Child>) => setChildren(cs => cs.map(c => c.id === child.id
    ? { ...c, ...change, ...(change.connected === true ? { lastSync: `${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}` } : {}) }
    : c));
  useEffect(() => { try { localStorage.setItem('sipbuddy-children', JSON.stringify(children)); localStorage.setItem('sipbuddy-parent', JSON.stringify(parent)); localStorage.setItem('sipbuddy-invites', JSON.stringify(invites)); localStorage.setItem('sipbuddy-preferences', JSON.stringify(preferences)); } catch { /* local storage may be unavailable */ } }, [children, parent, invites, preferences]);
  useEffect(() => {
    try {
      localStorage.setItem('sipbuddy-selected', JSON.stringify(child.id));
      localStorage.setItem('sipbuddy-screen', JSON.stringify(screen === 'app' ? 'app' : 'welcome'));
    } catch { /* Continue in memory when browser storage is unavailable. */ }
  }, [child.id, screen]);
  function submitAccount(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || parent.name).trim();
    const email = String(data.get('email')).trim().toLowerCase();
    if (!name) { setToast('Please enter a name.'); return; }
    if (screen === 'forgot') {
      setScreen('login'); setToast('Demo reset requested. No email has been sent.'); return;
    }
    if (screen === 'register' && data.get('password') !== data.get('confirm')) {
      setToast('Passwords do not match.'); return;
    }
    setParent({ name, email });
    if (screen === 'login') {
      try {
        if (remember) localStorage.setItem('sipbuddy-remembered-email', JSON.stringify(email));
        else localStorage.removeItem('sipbuddy-remembered-email');
      } catch { /* No credentials are persisted. */ }
      setScreen('app');
    } else if (screen === 'register') setScreen('profile');
    else { setEditing(null); setScreen('child'); }
  }
  function submitInvite(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get('email')).trim().toLowerCase();
    if (email === parent.email.trim().toLowerCase() || invites.some(v => v.trim().toLowerCase() === email)) {
      setToast('This person is already in your circle.'); return;
    }
    setInvites(v => [...v, email]);
    setModal(''); setToast('Demo invitation saved. No email was sent.');
  }
  function submitParent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name')).trim();
    if (!name) { setToast('Please enter a name.'); return; }
    setParent({ name, email: String(data.get('email')).trim().toLowerCase() });
    setModal(''); setToast('Parent profile saved locally.');
  }
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 4500); return () => clearTimeout(t); } }, [toast]);
  function simulate() {
    if (!child.connected) { setToast('Connect this bottle to receive simulated drinks.'); return; }
    const time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    update({ drinks: [...child.drinks, { amount: [100, 125, 150][Math.floor(Math.random() * 3)], time }] });
    setSync(`Today, ${time}`); setToast('A new simulated sip just arrived. Looking good!');
  }
  const go = (p: string) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  function saveChild(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const data = new FormData(e.currentTarget);
    const values = { name: String(data.get('name')).trim(), age: Number(data.get('age')), goal: Number(data.get('goal')), avatar: String(data.get('avatar')), bottle: String(data.get('bottle')).trim() };
    if (!values.name || !values.bottle) { setToast('Please enter a name and bottle name.'); return; }
    if (editing) setChildren(cs => cs.map(c => c.id === editing.id ? { ...c, ...values } : c));
    else { const id = Date.now(); setChildren(cs => [...cs, { id, ...values, connected: false, led: true, drinks: [] }]); setSelected(id); }
    setModal(''); setToast('Child profile saved on this device.');
    if (screen === 'child') setScreen('connect');
  }
  function weeklyChart() {
    const max = Math.max(...week, child.goal) * 1.12;
    return <div role="img" aria-label={`Weekly intake: ${week.join(', ')} milliliters. Daily goal ${child.goal} milliliters.`} className="relative mt-7 pl-11">
      <div className="absolute inset-y-0 left-0 flex flex-col justify-between text-xs text-slate-600 pb-8"><span>{Math.round(max)} ml</span><span>{Math.round(max / 2)}</span><span>0</span></div>
      <div className="relative h-40 flex items-end gap-3 md:gap-5 border-b border-slate-100">
        <div className="absolute inset-x-0 border-t-2 border-dashed border-[#e5b431]" style={{ bottom: `${child.goal / max * 100}%` }} />
        {week.map((v, i) => <div key={i} className="flex-1 h-full flex items-end z-10"><div title={`${v} ml`} className={`w-full max-w-10 mx-auto rounded-t-lg ${i === 6 ? 'bg-[#168fe0]' : 'bg-[#bde8f7]'}`} style={{ height: `${Math.max(2, v / max * 100)}%` }} /></div>)}
      </div><div className="flex gap-3 md:gap-5 pt-3 text-xs text-slate-600">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((v, i) => <span className={`flex-1 text-center ${i === 6 ? 'font-extrabold text-[#0878be]' : ''}`} key={i}>{v}</span>)}</div>
    </div>;
  }
  function history(limit?: number) {
    return <div className="divide-y divide-slate-100">{[...child.drinks].reverse().slice(0, limit).map((d, i) => <div key={i} className="flex items-center gap-3 py-4"><span className="w-10 h-10 bg-[#eef8fd] rounded-2xl text-[#168fe0] grid place-items-center"><Icon name="drop" /></span><div className="flex-1"><p className="text-sm font-extrabold">{d.amount} ml <span className="font-medium text-slate-600">of water</span></p><p className="text-xs text-slate-600 mt-1">Bottle detected · Demo</p></div><span className="text-sm text-slate-600">{d.time}</span></div>)}{!child.drinks.length && <p className="py-8 text-sm text-slate-600">No sips yet. Connect the bottle and simulate a drink to get started.</p>}</div>;
  }
  const childForm = <form onSubmit={saveChild} className="space-y-4">
    <label className="block text-sm font-bold">Child’s name<input className={input + ' mt-2'} name="name" defaultValue={editing?.name} required placeholder="e.g. Emma" /></label>
    <div className="grid grid-cols-2 gap-3"><label className="text-sm font-bold">Age<input className={input + ' mt-2'} name="age" type="number" min="1" max="17" defaultValue={editing?.age || 8} required /></label><label className="text-sm font-bold">Daily goal (ml)<input className={input + ' mt-2'} name="goal" type="number" min="100" max="4000" step="50" defaultValue={editing?.goal || 1200} required /></label></div>
    <label className="block text-sm font-bold">Avatar<select className={input + ' mt-2'} name="avatar" defaultValue={editing?.avatar || '👧🏻'}>{['👧🏻', '👦🏽', '👧🏾', '👦🏻', '🦊', '🐼'].map(a => <option key={a}>{a}</option>)}</select></label>
    <label className="block text-sm font-bold">Assigned bottle name<input className={input + ' mt-2'} name="bottle" defaultValue={editing?.bottle || 'My SipBuddy'} required /></label>
    <button className={button + ' bg-[#168fe0] text-white w-full'}>Save child profile</button>
  </form>;
  if (screen !== 'app') return <main className="min-h-dvh bg-[#edf8fb] text-[#15364a] font-sans flex items-center justify-center p-5"><div className="max-w-md w-full rounded-[32px] bg-white p-8 shadow-xl shadow-blue-100">
    <div className="flex justify-center items-center mb-6"><BrandLogo className="w-60" /></div>
    {screen === 'welcome' ? <><div className="flex justify-center py-3"><Bottle /></div><h1 className="text-3xl font-extrabold text-center">Little sips.<br />Lifelong healthy habits.</h1><p className="text-center text-slate-600 my-4">Smart hydration for healthy habits. A little peace of mind for you, a healthier day for them.</p><button onClick={() => setScreen('register')} className={button + ' w-full bg-[#168fe0] text-white mt-4'}>Create account</button><button className={button + ' w-full mt-2 bg-slate-100'} onClick={() => setScreen('login')}>Log in</button><button className={button + ' w-full text-[#0878be] mt-2'} onClick={() => setScreen('app')}>Explore the demo</button></>
    : screen === 'child' ? <><h1 className="text-2xl font-extrabold mb-5">Meet your little sipper</h1>{childForm}</>
    : screen === 'connect' ? <><div className="flex justify-center"><Bottle /></div><h1 className="text-2xl font-extrabold text-center">Meet your SipBuddy</h1><p className="text-sm text-slate-600 text-center my-4">Bluetooth simulation · No hardware needed</p><p className="text-center font-bold my-4">{search === 'found' ? 'SipBuddy Ocean found nearby' : search === 'error' ? 'Couldn’t find a bottle. Please try again.' : child.connected ? 'Your bottle is connected!' : 'Let’s find your bottle.'}</p><button className={button + ' w-full bg-[#168fe0] text-white'} onClick={() => { if (search === 'found') { update({ connected: true }); setSearch('connected'); } else setSearch('found'); }}>{search === 'found' ? 'Connect bottle' : child.connected ? 'Search again' : 'Search for bottle'}</button><button className={button + ' w-full mt-2 bg-slate-100'} onClick={() => { setScreen('app'); setOnboarding(false); }}>Continue to dashboard</button><button className={button + ' w-full text-slate-600'} onClick={() => { setSearch('error'); update({ connected: false }); }}>Test connection error</button></>
    : <><h1 className="text-2xl font-extrabold mb-2">{screen === 'register' ? 'Welcome to the family' : screen === 'profile' ? 'A little about you' : screen === 'forgot' ? 'Reset your password' : 'Welcome back'}</h1><p className="text-sm text-slate-600 mb-6">Local prototype only. Do not use a real password.</p><form key={screen} className="space-y-4" onSubmit={submitAccount}>
      {(screen === 'register' || screen === 'profile') && <label className="block text-sm font-bold">Full name<input className={input + ' mt-2'} name="name" autoComplete="name" required defaultValue={screen === 'profile' ? parent.name : ''} /></label>}
      <label className="block text-sm font-bold">Email address<input className={input + ' mt-2'} name="email" type="email" autoComplete="email" required defaultValue={screen === 'profile' ? parent.email : screen === 'login' ? readSaved('sipbuddy-remembered-email', '') : ''} /></label>
      {(screen === 'register' || screen === 'login') && <label className="block text-sm font-bold">Password<input className={input + ' mt-2'} name="password" type="password" minLength={6} required autoComplete="off" /></label>}
      {screen === 'register' && <><label className="block text-sm font-bold">Confirm password<input className={input + ' mt-2'} name="confirm" type="password" minLength={6} required autoComplete="off" /></label><label className="flex items-center gap-2 text-sm min-h-11"><input type="checkbox" required />I agree to the prototype terms and privacy notice.</label></>}
      {screen === 'login' && <div className="flex justify-between text-sm items-center"><label className="flex gap-2 min-h-11 items-center"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />Remember me</label><button type="button" className="text-[#0878be] min-h-11" onClick={() => setScreen('forgot')}>Forgot password?</button></div>}
      <button className={button + ' w-full bg-[#168fe0] text-white'}>{screen === 'register' ? 'Create account' : screen === 'profile' ? 'Continue' : screen === 'forgot' ? 'Request reset' : 'Log in to demo'}</button>
    </form><button className={button + ' w-full mt-3'} onClick={() => setScreen('welcome')}>Back to welcome</button></>}
    {toast && <p role="status" className="bg-[#ddf5f5] rounded-xl p-3 text-sm mt-4">{toast}</p>}
  </div></main>;
  return <div className="min-h-dvh bg-[#f7f9fc] text-[#15364a] font-sans overflow-x-hidden">
    <aside className="hidden lg:flex fixed inset-y-0 left-0 w-60 xl:w-64 border-r border-[#e8eef2] bg-white flex-col p-7 z-30">
      <a href="#" aria-label="SipBuddy home" onClick={e => { e.preventDefault(); go('Home'); }} className="flex items-center min-h-11 rounded-lg focus-visible:ring-2"><BrandLogo className="w-46" /></a>
      <p className="text-xs text-slate-600 mt-1 ml-1">Little sips. Big possibilities.</p>
      <div className="mt-12 mb-4 text-xs tracking-[.15em] text-slate-600 font-bold pl-4">YOUR SPACE</div>
      <nav className="space-y-2">{nav.map(n => <button key={n.name} onClick={() => go(n.name)} aria-current={page === n.name ? 'page' : undefined} className={`flex items-center w-full gap-3 min-h-12 px-4 rounded-xl text-sm font-bold cursor-pointer focus-visible:ring-2 ${page === n.name ? 'bg-[#eaf6ff] text-[#0878be]' : 'text-slate-600 hover:bg-slate-50'}`}><Icon name={n.icon} />{n.name}{page === n.name && <span className="w-1.5 h-1.5 bg-[#168fe0] rounded-full ml-auto" />}</button>)}</nav>
      <div className="mt-auto"><div className="rounded-2xl bg-[#eff9f8] p-4 mb-5"><span className="flex text-[#268070] mb-2"><Icon name="drop" /></span><p className="font-extrabold text-sm">Every sip matters.</p><p className="text-xs text-slate-600 mt-2 leading-5">You’re helping build healthy habits, one day at a time.</p></div><button className={button + ' text-slate-600 w-full justify-start px-3'} onClick={() => go('Settings')}><Icon name="settings" />Settings</button><div className="flex gap-3 items-center border-t border-slate-100 pt-5 mt-3"><span className="bg-[#fce2d2] rounded-full h-10 w-10 grid place-items-center font-bold">{parent.name.slice(0, 1)}</span><div className="min-w-0"><p className="font-bold text-sm truncate">{parent.name}</p><p className="text-xs text-slate-600">Parent account</p></div></div></div>
    </aside>
    <div className="lg:ml-60 xl:ml-64">
      <header className="min-h-21 px-5 md:px-9 xl:px-12 border-b border-[#e8eef2] bg-white flex items-center justify-between gap-3">
        <div className="hidden md:block"><p className="text-sm font-bold">A healthy habit starts with a little sip <span className="text-[#168fe0]">♡</span></p><p className="text-xs text-slate-600 mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p></div>
        <div className="md:hidden min-w-0 flex items-center"><BrandLogo className="w-40" /></div>
        <div className="flex gap-3 items-center"><span className="hidden md:flex text-xs font-semibold bg-[#fff8df] px-3 py-2 rounded-full text-[#805e00] gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-[#c18b00]" />Demo mode</span><button aria-label="View notifications" className={button + ' relative px-3 bg-[#f7f9fc]'} onClick={() => setModal('notifications')}><Icon name="bell" /><span className="absolute top-2 right-3 w-1.5 h-1.5 rounded-full bg-[#ff5056]" /></button><button aria-label="Open account settings" onClick={() => go('Settings')} className="min-h-11 w-11 rounded-full bg-[#fce2d2] font-bold cursor-pointer">{parent.name.slice(0, 1)}</button></div>
      </header>
      <main className="max-w-[1420px] mx-auto px-5 md:px-9 xl:px-12 pt-8 md:pt-9 pb-28 lg:pb-10">
        <div className="flex flex-wrap justify-between gap-5 items-center mb-7"><div><p className="text-sm text-slate-600 mb-1">{page === 'Home' ? 'LET’S MAKE TODAY A HEALTHY ONE' : 'YOUR SIPBUDDY SPACE'}</p><h1 className="text-3xl md:text-[34px] tracking-tight font-extrabold">{page === 'Home' ? `Hey, ${parent.name.split(' ')[0]}!` : page === 'Bottle' ? 'Meet your bottle' : page === 'Family' ? 'Your little sip squad' : page === 'Settings' ? 'Settings' : page === 'Tracking' ? 'Every sip counts' : 'Growing healthy habits'}{page === 'Home' && <span className="text-[#edb31f]"> ☀</span>}</h1><p className="text-sm text-slate-600 mt-2">{nav.find(n => n.name === page)?.description || 'Make SipBuddy feel like you.'}</p></div>
        <label className="flex items-center gap-3 bg-white border border-[#e4eaf0] rounded-2xl px-3 min-h-15"><span className="text-2xl w-9 h-9 grid place-items-center bg-[#fff2db] rounded-full">{child.avatar}</span><div><span className="text-xs text-slate-600 block">You’re viewing</span><select aria-label="Selected child profile" value={child.id} onChange={e => setSelected(Number(e.target.value))} className="font-extrabold text-sm bg-transparent min-h-7 pr-4 outline-none">{children.map(c => <option key={c.id} value={c.id}>{c.name}’s day</option>)}</select></div></label></div>
        {page === 'Home' && <>
          <div className="grid xl:grid-cols-[1.75fr_1fr] gap-6">
            <section className="relative rounded-[28px] bg-[#168fe0] bg-gradient-to-br from-[#239de9] to-[#1176cf] text-white overflow-hidden px-6 md:px-8 py-7 min-h-79">
              <div className="absolute rounded-full w-80 h-80 border-[40px] border-white/5 -right-25 -top-20" /><div className="relative z-10 w-[66%]"><span className="text-xs tracking-widest font-bold text-white">TODAY’S HYDRATION</span><h2 className="text-2xl font-extrabold mt-3">{child.name} is doing great!</h2><p className="text-sm text-white mt-2 leading-6 max-w-70">Little sips are adding up to a happy, hydrated day.</p><div className="flex items-baseline gap-2 mt-6"><strong className="text-5xl tracking-tight font-extrabold">{total}</strong><span className="text-sm">/ {child.goal.toLocaleString()} ml</span></div><div className="w-full max-w-75 h-3 bg-[#086cb7] rounded-full mt-5 overflow-hidden"><div style={{ width: `${Math.min(percent, 100)}%` }} className="h-full rounded-full bg-[#ffc42e] transition-all duration-700" /></div><div className="flex justify-between max-w-75 mt-3 text-xs gap-2"><span><b>{percent}%</b> of daily goal</span><span>{Math.max(0, child.goal - total)} ml to go</span></div></div>
              <div className="absolute -right-2 md:right-3 top-9 rotate-10"><Bottle /></div><span className="absolute right-6 top-6 text-[#ffdc6b] text-2xl">✧</span>
            </section>
            <Card className="bg-[#f0fafa] border-[#dceeed] flex flex-col justify-between"><div className="flex items-center gap-2 text-[#28796d] text-xs font-bold tracking-wider"><span className="w-2 h-2 rounded-full bg-[#3ba590]" />A LITTLE ENCOURAGEMENT</div><div className="flex gap-4 items-center mt-5"><span className="grid place-items-center rounded-full w-16 h-16 shrink-0 bg-[#fff1b8] text-3xl text-[#866000]">☀</span><h3 className="font-extrabold text-xl leading-7">Healthy habits,<br />one sip at a time.</h3></div><p className="text-sm text-slate-600 leading-6 mt-4">{percent >= 100 ? `${child.name} reached today’s goal. What a wonderful achievement!` : `${child.name} is ${percent}% of the way there. A little encouragement goes a long way!`}</p><div className="mt-4 pt-4 border-t border-[#dceeed] text-xs text-[#28796d] font-bold">You’re doing a great job, too.</div></Card>
          </div>
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mt-6">{[
            { icon: 'drop' as IconName, label: 'Drinks today', value: String(child.drinks.length), sub: 'Little moments, big impact', color: 'bg-[#eaf5ff] text-[#0878be]' },
            { icon: 'clock' as IconName, label: 'Last drink', value: child.drinks[child.drinks.length - 1]?.time || '—', sub: `${child.drinks[child.drinks.length - 1]?.amount || 0} ml of goodness`, color: 'bg-[#fff7df] text-[#8a6700]' },
            { icon: 'battery' as IconName, label: 'Bottle battery', value: '82%', sub: 'Ready for more adventures', color: 'bg-[#e9f7ee] text-[#287a4c]' },
            { icon: 'bluetooth' as IconName, label: 'Bottle status', value: child.connected ? 'Connected' : 'Offline', sub: child.connected ? 'All synced and up to date' : 'Automatic tracking paused', color: 'bg-[#f0eefe] text-[#6c55a7]' },
          ].map(s => <Card key={s.label} className="!p-5"><div className="flex gap-2 items-center"><span className={`w-9 h-9 rounded-xl grid place-items-center ${s.color}`}><Icon name={s.icon} className="w-4 h-4" /></span><span className="text-xs text-slate-600 font-semibold">{s.label}</span></div><p className="text-2xl font-extrabold mt-4">{s.value}</p><p className="text-xs text-slate-600 mt-1.5">{s.sub}</p></Card>)}</div>
          <div className="grid xl:grid-cols-[1.25fr_1fr] gap-6 mt-6">
            <Card><div className="flex justify-between items-center"><div><h2 className="font-extrabold text-lg">A week of little wins</h2><p className="text-xs text-slate-600 mt-1">Building a healthy rhythm, day by day.</p></div><button className={button + ' text-[#0878be] px-2'} onClick={() => go('Progress')}>View progress<Icon name="arrow" className="w-4 h-4" /></button></div>{weeklyChart()}<div className="flex flex-wrap gap-4 mt-5 text-xs text-slate-600"><span className="flex gap-2 items-center"><i className="w-2 h-2 rounded-full bg-[#168fe0]" />Water intake</span><span className="flex gap-2 items-center"><i className="w-4 border-t-2 border-dashed border-[#d7a522]" />Daily goal · {child.goal.toLocaleString()} ml</span></div></Card>
            <Card><div className="flex items-center justify-between"><div><h2 className="text-lg font-extrabold">Today’s little sips</h2><p className="text-xs text-slate-600 mt-1">Automatically recorded by SipBuddy.</p></div><span className="rounded-full bg-[#eaf7f0] text-[#287a4c] text-xs font-bold px-3 py-1.5">Demo data</span></div>{history(3)}<button className={button + ' w-full text-[#0878be] bg-[#f0f8ff] mt-1'} onClick={() => go('Tracking')}>See all drinking moments<Icon name="arrow" className="w-4 h-4" /></button></Card>
          </div>
          <div className="mt-7"><h2 className="font-extrabold text-lg mb-4">A little shortcut</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{nav.slice(1).map(n => <button key={n.name} onClick={() => go(n.name)} className={button + ' justify-start bg-white border border-[#e8eef2] !py-4'}><span className="text-[#168fe0]"><Icon name={n.icon} /></span>{n.name === 'Bottle' ? 'Manage bottle' : n.name === 'Family' ? 'Your family' : `View ${n.name.toLowerCase()}`}<Icon name="arrow" className="w-4 h-4 ml-auto" /></button>)}</div></div>
        </>}
        {page === 'Tracking' && <div className="grid md:grid-cols-[1fr_1.25fr] gap-6"><Card><span className="text-xs font-bold text-[#0878be]">TODAY’S WATER INTAKE</span><h2 className="text-5xl font-extrabold mt-5">{total} <span className="text-lg text-slate-600">ml</span></h2><p className="text-sm text-slate-600 mt-3">{percent}% of your {child.goal} ml goal</p><div className="h-4 bg-[#e9f4fc] rounded-full my-6 overflow-hidden"><div className="h-full bg-[#168fe0] rounded-full transition-all" style={{ width: `${Math.min(100, percent)}%` }} /></div><p className="text-sm font-bold">{child.connected ? 'Bottle connected · Ready to sync' : 'Disconnected · Automatic tracking paused'}</p><p className="text-xs text-slate-600 mt-2">Last synchronization: {sync}</p><div className="bg-[#fff7df] p-4 rounded-2xl mt-6"><h3 className="font-bold text-sm">A peek at the magic</h3><p className="text-sm text-slate-600 mt-2 leading-6">This prototype uses simulated bottle data, not real sensor measurements. Try an incoming drink to see all views update.</p><button className={button + ' bg-[#168fe0] text-white w-full mt-4'} onClick={simulate} disabled={!child.connected}><Icon name="plus" />Simulate incoming drink</button>{!child.connected && <button onClick={() => go('Bottle')} className={button + ' w-full mt-2'}>Manage connection<Icon name="arrow" /></button>}</div></Card><Card><h2 className="text-xl font-extrabold">Drinking moments</h2><p className="text-sm text-slate-600 mt-2">Newest sips first · Simulated data</p>{history()}</Card></div>}
        {page === 'Progress' && <><div role="tablist" aria-label="Progress period" className="inline-flex bg-[#eaf0f5] p-1 rounded-2xl mb-6">{['Daily', 'Weekly'].map(p => <button role="tab" aria-selected={period === p} key={p} onClick={() => setPeriod(p)} className={button + (period === p ? ' bg-white shadow-sm' : '')}>{p}</button>)}</div><div className="grid md:grid-cols-[1.5fr_1fr] gap-6"><Card><h2 className="text-xl font-extrabold">{period === 'Weekly' ? 'This week’s hydration' : 'Today’s drinking moments'}</h2>{period === 'Weekly' ? weeklyChart() : history()}<div className="mt-6 bg-[#eff9fb] rounded-2xl p-4"><p className="text-sm text-slate-600">{period === 'Weekly' ? 'Average daily intake' : 'Total intake today'}</p><p className="font-extrabold text-3xl mt-1">{period === 'Weekly' ? Math.round(week.reduce((a, b) => a + b, 0) / 7) : total} <span className="text-base">ml</span></p></div></Card><Card><h2 className="text-xl font-extrabold">Hydration history</h2><p className="text-xs text-slate-600 mt-2">Illustrative week · Today updates live</p>{week.map((v, i) => <div className="py-4 border-b border-slate-100 flex justify-between gap-3 items-center" key={i}><div><p className="text-sm font-bold">{['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Today'][i]}</p><p className="text-xs text-slate-600 mt-1">{v} / {child.goal} ml</p></div><span className={`text-xs font-bold px-3 py-1.5 rounded-full ${v >= child.goal ? 'bg-[#e9f7ee] text-[#287a4c]' : 'bg-[#eef6fc] text-[#0878be]'}`}>{Math.round(v / child.goal * 100)}%{v >= child.goal ? ' · Goal met' : ''}</span></div>)}</Card></div></>}
        {page === 'Bottle' && <div className="grid md:grid-cols-2 gap-6"><Card className="flex items-center flex-col bg-gradient-to-b from-[#eaf8ff] to-white"><span className="text-xs font-bold tracking-widest text-[#0878be]">YOUR SMART LITTLE COMPANION</span><div className="my-6"><Bottle /></div><h2 className="text-2xl font-extrabold text-center">{child.bottle}</h2><p className="text-sm text-slate-600 mt-2">Assigned to {child.name} · 400 ml · Ocean blue</p><span className="text-xs bg-[#fff7df] text-[#805e00] rounded-full px-3 py-2 mt-4">Simulated hardware</span></Card><div className="space-y-6"><Card><h2 className="text-xl font-extrabold mb-5">Bottle connection</h2>{[['Bluetooth status', child.connected ? 'Connected' : 'Disconnected'], ['Battery level', '82%'], ['Last synchronization', sync]].map(([k, v]) => <div className="flex justify-between py-4 border-b border-slate-100 text-sm gap-4" key={k}><span className="text-slate-600">{k}</span><b className="text-right">{v}</b></div>)}{!child.connected && <p className="bg-[#fff1ee] rounded-xl p-4 text-sm text-[#984033] mt-4">Automatic tracking is temporarily unavailable. No new sensor data is being received.</p>}<button className={button + ' w-full mt-5 ' + (child.connected ? 'bg-slate-100' : 'bg-[#168fe0] text-white')} onClick={() => { update({ connected: !child.connected }); setToast(child.connected ? 'Bottle disconnected. Tracking paused.' : 'Bottle connected in simulation mode.'); if (!child.connected) setSync(new Date().toLocaleTimeString()); }}>{child.connected ? 'Disconnect bottle' : 'Reconnect bottle'}</button></Card><Card><div className="flex items-center justify-between gap-4"><div><h2 className="font-extrabold">A gentle little nudge</h2><p className="text-sm text-slate-600 mt-2">LED hydration reminders</p></div><Toggle value={child.led} onChange={() => update({ led: !child.led })} label="LED hydration reminders" /></div><p className="text-sm text-slate-600 mt-4">A soft glow reminds {child.name} to take a sip. {child.led ? 'Reminders are enabled.' : 'Reminders are paused.'}</p></Card></div></div>}
        {page === 'Family' && <><div className="flex justify-between items-center mb-5"><h2 className="text-xl font-extrabold">Your children <span className="text-slate-600 font-medium">({children.length})</span></h2><button className={button + ' bg-[#168fe0] text-white'} onClick={() => { setEditing(null); setModal('child'); }}><Icon name="plus" />Add child</button></div><div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">{children.map(c => <Card key={c.id} className={c.id === child.id ? 'border-[#168fe0]' : ''}><span className="text-4xl rounded-full bg-[#fff3dc] h-19 w-19 grid place-items-center">{c.avatar}</span><h3 className="font-extrabold text-xl mt-4">{c.name}</h3><p className="text-sm text-slate-600 mt-1">{c.age} years old · {c.goal} ml daily goal</p><p className="text-sm text-slate-600 mt-4 flex gap-2 items-center"><Icon name="bottle" />{c.bottle}</p><div className="flex mt-5 gap-2"><button className={button + ' flex-1 bg-[#eaf6ff] text-[#0878be]'} onClick={() => { setSelected(c.id); setToast(`Now viewing ${c.name}’s hydration.`); }}>{child.id === c.id ? 'Selected profile' : 'View profile'}</button><button className={button + ' bg-slate-100'} onClick={() => { setEditing(c); setModal('child'); }}>Edit</button></div></Card>)}</div><Card className="mt-6"><div className="flex flex-wrap justify-between gap-3 items-center"><div><h2 className="text-xl font-extrabold">A shared circle of care</h2><p className="text-sm text-slate-600 mt-2">Invite a caregiver. You stay in control of access.</p></div><button className={button + ' bg-[#168fe0] text-white'} onClick={() => setModal('invite')}><Icon name="plus" />Invite family</button></div><div className="mt-6 flex justify-between items-center py-4 border-t border-slate-100"><div><p className="text-sm font-bold">{parent.name} (you)</p><p className="text-sm text-slate-600">{parent.email}</p></div><span className="text-xs font-bold text-[#287a4c] bg-[#e9f7ee] rounded-full px-3 py-2">Owner</span></div>{invites.map(email => <div key={email} className="flex gap-2 justify-between items-center py-3 border-t border-slate-100"><div className="min-w-0"><p className="text-sm font-bold break-all">{email}</p><p className="text-xs text-slate-600 mt-1">Pending · Simulated invitation</p></div><button className={button + ' text-[#b43b42]'} onClick={() => { setInvites(v => v.filter(x => x !== email)); setToast('Invitation revoked.'); }}>Revoke</button></div>)}</Card><button className={button + ' bg-white border border-slate-200 mt-6'} onClick={() => go('Settings')}><Icon name="settings" />Account & settings<Icon name="arrow" /></button></>}
        {page === 'Settings' && <div className="grid md:grid-cols-2 gap-6"><Card><h2 className="text-xl font-extrabold">Your account</h2><p className="text-sm font-bold mt-5">{parent.name}</p><p className="text-sm text-slate-600 mt-1">{parent.email}</p><button className={button + ' bg-[#eef7ff] text-[#0878be] mt-4'} onClick={() => setModal('parent')}>Edit parent profile</button><h2 className="text-xl font-extrabold mt-7">Child settings</h2><p className="text-sm text-slate-600 my-3">Profiles, bottle assignments, and daily goals.</p><button onClick={() => go('Family')} className={button + ' bg-slate-100 w-full'}>Manage child profiles<Icon name="arrow" /></button></Card><Card><h2 className="text-xl font-extrabold mb-4">Notifications & privacy</h2>{Object.entries(preferences).map(([k, v]) => <div key={k} className="flex justify-between gap-3 py-2 text-sm items-center"><span>{k}</span><Toggle label={k} value={v} onChange={() => setPreferences(p => ({ ...p, [k]: !v }))} /></div>)}<p className="text-xs text-slate-600 mt-3">Preferences are saved locally. This prototype doesn’t send device notifications or analytics.</p><div className="mt-5 border-t border-slate-100 pt-4 flex justify-between text-sm"><b>Language</b><span>English</span></div></Card><Card><h2 className="font-extrabold text-xl mb-4">Here to help</h2>{['Help Center', 'Contact Support', 'About SipBuddy', 'Privacy settings'].map(s => <button key={s} className={button + ' w-full justify-between border-b border-slate-100 rounded-none'} onClick={() => setModal(s)}>{s}<Icon name="arrow" className="w-4 h-4" /></button>)}</Card><Card className="flex flex-col items-start justify-center"><h2 className="font-extrabold text-xl">Made for parents. Built for healthy habits.</h2><p className="text-sm text-slate-600 mt-3 leading-6">Your family’s demo information stays in this browser. No real accounts are created.</p><button className={button + ' bg-[#fff0f0] text-[#b43b42] mt-5'} onClick={() => setScreen('welcome')}><Icon name="logout" />Log out of demo</button><button className={button + ' text-[#0878be] mt-2'} onClick={() => { setScreen('welcome'); setOnboarding(true); }}>Explore welcome & onboarding</button></Card></div>}
        <footer className="text-xs text-slate-600 mt-8 flex flex-wrap gap-3 justify-between"><span>Made for little sips and big peace of mind.</span><span className="flex gap-1 items-center"><Icon name="drop" className="w-3 h-3" />SipBuddy prototype · All bottle data is simulated</span></footer>
      </main>
    </div>
    <nav aria-label="Main navigation" className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 z-40 flex justify-around px-2 pb-[env(safe-area-inset-bottom)]">{nav.map(n => <button key={n.name} aria-label={n.name} aria-current={page === n.name ? 'page' : undefined} onClick={() => go(n.name)} className={`min-h-19 flex-1 flex flex-col justify-center items-center gap-1 text-xs font-bold ${page === n.name ? 'text-[#0878be]' : 'text-slate-600'}`}><span className={`px-4 py-1 rounded-xl ${page === n.name ? 'bg-[#eaf6ff]' : ''}`}><Icon name={n.icon} /></span>{n.name}</button>)}</nav>
    {toast && <div role="status" style={{ zIndex: 60 }} className="fixed bottom-24 lg:bottom-6 left-5 right-5 mx-auto w-fit max-w-[90vw] z-50 bg-[#15364a] text-white rounded-2xl px-5 py-4 shadow-xl text-sm flex items-center gap-3"><Icon name="check" />{toast}</div>}
    {modal && <Modal title={modal === 'child' ? editing ? 'Edit child profile' : 'Add a little sipper' : modal === 'invite' ? 'Grow your circle of care' : modal === 'parent' ? 'Edit your profile' : modal === 'notifications' ? 'Your little updates' : modal} onClose={() => setModal('')}>
      {modal === 'child' ? childForm : modal === 'invite' ? <form className="space-y-4" onSubmit={submitInvite}><p className="text-sm text-slate-600 leading-6">Caregivers can view hydration progress. Only you can manage profiles and shared access. Invitations are simulated in this prototype.</p><label className="block text-sm font-bold">Family member’s email<input name="email" type="email" className={input + ' mt-2'} required placeholder="caregiver@example.com" /></label><button className={button + ' bg-[#168fe0] text-white w-full'}>Send demo invitation</button></form>
      : modal === 'parent' ? <form className="space-y-4" onSubmit={submitParent}><label className="block text-sm font-bold">Full name<input name="name" defaultValue={parent.name} required className={input + ' mt-2'} /></label><label className="block text-sm font-bold">Email<input name="email" type="email" defaultValue={parent.email} required className={input + ' mt-2'} /></label><button className={button + ' bg-[#168fe0] text-white w-full'}>Save changes</button></form>
      : modal === 'notifications' ? <div className="space-y-4"><div className="p-4 bg-[#eaf6ff] rounded-2xl"><p className="font-bold text-sm">{child.name}’s hydration update</p><p className="text-sm text-slate-600 mt-2">{total} ml today. {percent}% of the way to a healthy day!</p></div><p className="text-sm text-slate-600">Bottle {child.connected ? 'connected and ready for simulated sips.' : 'disconnected. Reconnect to resume simulated tracking.'}</p><button className={button + ' w-full bg-[#168fe0] text-white'} onClick={() => { setModal(''); go('Tracking'); }}>View drinking moments</button></div>
      : <div className="text-sm text-slate-600 leading-7">{modal === 'Help Center' ? <><p className="font-bold text-[#15364a]">How does SipBuddy work?</p><p>Pick a child profile, connect their simulated bottle in Bottle, then use “Simulate incoming drink” in Tracking. Intake and progress update everywhere.</p><p className="mt-4">Use Family to edit goals, assign bottles, or invite a caregiver. This is a parent-only prototype.</p></> : modal === 'Contact Support' ? <p>This investor demo has no live support service. For help exploring the prototype, open the Help Center from Settings. No messages are sent externally.</p> : modal === 'Privacy settings' ? <><p>All family information and preferences are stored only in this browser. No sensor data, invitations, or account credentials are sent to a server.</p><button className={button + ' bg-[#fff0f0] text-[#b43b42] mt-4'} onClick={() => { setChildren(initial); setSelected(1); setInvites([]); setModal(''); setToast('Demo family data has been reset.'); }}>Reset family demo data</button></> : <><BrandLogo className="w-60 mb-4" /><p>Smart hydration for healthy habits.</p><p className="mt-4">A reusable smart water bottle and a little peace of mind for parents of children aged 6–10. Version 1.0 · Interactive MVP prototype.</p></>}</div>}
    </Modal>}
  </div>;
}
