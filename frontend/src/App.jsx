import { useCallback, useEffect, useMemo, useState } from 'react';
import { api, getToken, setToken, listFrom } from './api.js';
import { demoData, demoUser } from './demoData.js';

const fmt = (n) => `${Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })} MAD`;
const initials = (name = '') => name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
const dateStr = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—');

function computeDashboard({ products, orders, customers }) {
  const valid = orders.filter((o) => o.status !== 'cancelled');
  const sales = [];
  for (let i = 6; i >= 0; i--) {
    const day = new Date(); day.setDate(day.getDate() - i);
    const key = day.toISOString().slice(0, 10);
    const dayOrders = orders.filter((o) => (o.created_at || '').slice(0, 10) === key);
    sales.push({
      date: key,
      label: day.toLocaleDateString('en-GB', { weekday: 'short' }),
      revenue: dayOrders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + Number(o.total), 0),
      orders: dayOrders.length,
    });
  }
  return {
    total_revenue: valid.reduce((s, o) => s + Number(o.total), 0),
    orders_count: orders.length,
    products_count: products.length,
    customers_count: customers.length,
    low_stock: products.filter((p) => p.stock <= 5).sort((a, b) => a.stock - b.stock).slice(0, 8),
    recent_orders: [...orders].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 8),
    sales_last_7_days: sales,
  };
}

export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('shophub_user')); } catch { return null; }
  });
  const [demo, setDemo] = useState(() => localStorage.getItem('shophub_demo') === '1');
  const [view, setView] = useState('dashboard');
  const [data, setData] = useState({ categories: [], products: [], orders: [], customers: [], dashboard: null });
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [loading, setLoading] = useState(false);

  const isAdmin = user?.role === 'admin';
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3200); };

  const loadDemo = useCallback(() => {
    const d = structuredClone(demoData);
    setData({ ...d, dashboard: computeDashboard(d) });
  }, []);

  const loadApi = useCallback(async (currentUser) => {
    const [categories, products, orders] = await Promise.all([
      api('/categories'), api('/products?all=1&per_page=100'), api('/orders?per_page=100'),
    ]);
    const next = { categories: listFrom(categories), products: listFrom(products), orders: listFrom(orders), customers: [], dashboard: null };
    if (currentUser?.role === 'admin') {
      const [customers, dashboard] = await Promise.all([api('/customers?per_page=100'), api('/dashboard')]);
      next.customers = listFrom(customers);
      next.dashboard = dashboard;
    } else {
      next.dashboard = computeDashboard(next);
    }
    setData(next);
  }, []);

  useEffect(() => {
    if (!user) return;
    if (demo) { loadDemo(); return; }
    if (getToken()) {
      setLoading(true);
      loadApi(user).catch(() => showToast('Could not load data from the API')).finally(() => setLoading(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, demo]);

  const startSession = (u, token, isDemo) => {
    setToken(token);
    localStorage.setItem('shophub_user', JSON.stringify(u));
    localStorage.setItem('shophub_demo', isDemo ? '1' : '0');
    setDemo(isDemo); setUser(u); setView('dashboard');
  };

  const logout = async () => {
    if (!demo && getToken()) { try { await api('/logout', { method: 'POST' }); } catch { /* ignore */ } }
    setToken(null);
    localStorage.removeItem('shophub_user'); localStorage.removeItem('shophub_demo');
    setUser(null); setDemo(false); setCart([]);
    setData({ categories: [], products: [], orders: [], customers: [], dashboard: null });
  };

  // Generic mutation: demo = local state update, API = request + reload
  const mutate = async (apiCall, demoUpdate, successMsg) => {
    try {
      if (demo) {
        setData((prev) => {
          const next = demoUpdate(structuredClone(prev));
          next.dashboard = computeDashboard(next);
          return next;
        });
      } else {
        await apiCall();
        await loadApi(user);
      }
      showToast(successMsg);
      return true;
    } catch (e) {
      showToast(e.message);
      return false;
    }
  };

  if (!user) {
    return <AuthView onSession={startSession} />;
  }

  const nav = [
    ['dashboard', 'Dashboard'], ['shop', 'Shop'], ['products', 'Products'],
    ['categories', 'Categories'], ['orders', 'Orders'],
    ...(isAdmin ? [['customers', 'Customers']] : []),
  ];
  const titles = {
    dashboard: ['Dashboard', 'Overview of your store performance'],
    shop: ['Shop', 'Browse products and place an order'],
    products: ['Products', 'Manage your product catalog'],
    categories: ['Categories', 'Organize products by category'],
    orders: ['Orders', isAdmin ? 'All customer orders' : 'Your orders'],
    customers: ['Customers', 'Registered customers and their spending'],
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo"><span className="logo-mark">S</span> Shop<span>Hub</span></div>
        <p className="nav-label">Main menu</p>
        <nav>
          {nav.map(([key, label]) => (
            <button key={key} className={view === key ? 'active' : ''} onClick={() => setView(key)}>{label}</button>
          ))}
        </nav>
        <div className="side-user">
          <div className="who">
            <span className="avatar">{initials(user.name)}</span>
            <div><strong>{user.name}</strong><small>{user.role}</small></div>
          </div>
          <button className="logout" onClick={logout}>Log out</button>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div>
            <h1>{titles[view][0]}</h1>
            <p>{titles[view][1]}</p>
          </div>
          <div className="toolbar">
            {demo && <span className="demo-badge">Demo data</span>}
            <button className="btn secondary" onClick={() => setCartOpen(true)}>
              Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </button>
          </div>
        </header>

        {loading && <div className="panel empty">Loading…</div>}
        {!loading && view === 'dashboard' && <Dashboard data={data} setView={setView} />}
        {!loading && view === 'shop' && (
          <Shop data={data} onAdd={(p) => {
            setCart((prev) => {
              const found = prev.find((i) => i.product.id === p.id);
              return found
                ? prev.map((i) => (i.product.id === p.id ? { ...i, quantity: i.quantity + 1 } : i))
                : [...prev, { product: p, quantity: 1 }];
            });
            showToast(`${p.name} added to cart`);
          }} />
        )}
        {!loading && view === 'products' && <Products data={data} isAdmin={isAdmin} mutate={mutate} />}
        {!loading && view === 'categories' && <Categories data={data} isAdmin={isAdmin} mutate={mutate} />}
        {!loading && view === 'orders' && <Orders data={data} isAdmin={isAdmin} mutate={mutate} user={user} />}
        {!loading && view === 'customers' && <Customers data={data} />}
      </main>

      {cartOpen && (
        <CartDrawer
          cart={cart} setCart={setCart} close={() => setCartOpen(false)} user={user}
          onCheckout={async (address) => {
            const items = cart.map((i) => ({ product_id: i.product.id, quantity: i.quantity }));
            const ok = await mutate(
              () => api('/orders', { method: 'POST', body: { shipping_address: address, items } }),
              (d) => {
                const total = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
                cart.forEach((i) => {
                  const p = d.products.find((x) => x.id === i.product.id);
                  if (p) p.stock = Math.max(0, p.stock - i.quantity);
                });
                d.orders.unshift({
                  id: Math.max(0, ...d.orders.map((o) => o.id)) + 1,
                  user_id: user.id, user: { id: user.id, name: user.name, email: user.email },
                  status: 'pending', total, shipping_address: address,
                  created_at: new Date().toISOString(),
                  items: cart.map((i) => ({ id: i.product.id, product_id: i.product.id, quantity: i.quantity, price: i.product.price, product: i.product })),
                });
                return d;
              },
              'Order placed successfully',
            );
            if (ok) { setCart([]); setCartOpen(false); setView('orders'); }
          }}
        />
      )}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function AuthView({ onSession }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: 'admin@shophub.ma', password: 'password' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const res = await api(mode === 'login' ? '/login' : '/register', { method: 'POST', body: form });
      onSession(res.user, res.token, false);
    } catch (err) {
      setError(err instanceof TypeError
        ? 'Cannot reach the Laravel API. Start the backend, or explore the demo below.'
        : err.message);
    } finally { setBusy(false); }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="logo"><span className="logo-mark">S</span> Shop<span>Hub</span></div>
        <h1>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
        <p>E-Commerce Management Platform — React, Laravel &amp; MySQL.</p>
        <form className="form" onSubmit={submit}>
          {mode === 'register' && (
            <label>Full name
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ismail Ait taleb" />
            </label>
          )}
          <label>Email
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label>Password
            <input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </label>
          {error && <div className="error">{error}</div>}
          <button className="btn" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Register'}</button>
        </form>
        <div className="auth-switch">
          {mode === 'login'
            ? <>No account yet? <button onClick={() => setMode('register')}>Register</button></>
            : <>Already registered? <button onClick={() => setMode('login')}>Log in</button></>}
        </div>
        <div className="demo-box">
          <p>No backend running? Try the full interface with bundled sample data.</p>
          <button className="btn secondary" onClick={() => onSession(demoUser, null, true)}>Explore demo</button>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ data, setView }) {
  const d = data.dashboard || computeDashboard(data);
  const max = Math.max(1, ...d.sales_last_7_days.map((s) => s.revenue));
  return (
    <>
      <section className="stats">
        <div className="stat"><small>Total revenue</small><strong>{fmt(d.total_revenue)}</strong><div className="sub">Excluding cancelled</div></div>
        <div className="stat"><small>Orders</small><strong>{d.orders_count}</strong><div className="sub">All time</div></div>
        <div className="stat"><small>Products</small><strong>{d.products_count}</strong><div className="sub">In catalog</div></div>
        <div className="stat"><small>Customers</small><strong>{d.customers_count}</strong><div className="sub">Registered</div></div>
      </section>
      <div className="grid-2">
        <section className="panel">
          <div className="panel-head"><div><h2>Sales — last 7 days</h2><span className="panel-sub">Daily revenue in MAD</span></div></div>
          <div className="chart">
            {d.sales_last_7_days.map((s) => (
              <div className="bar-wrap" key={s.date}>
                <span className="bar-value">{s.revenue ? fmt(s.revenue) : ''}</span>
                <div className="bar" style={{ height: `${Math.max(3, (s.revenue / max) * 72)}%` }} />
                <span className="bar-label">{s.label}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-head"><div><h2>Low stock</h2><span className="panel-sub">5 units or less</span></div></div>
          {d.low_stock.length === 0 && <div className="empty">Everything is well stocked.</div>}
          <ul className="list">
            {d.low_stock.map((p) => (
              <li key={p.id}><span>{p.name}</span><b className="low">{p.stock} left</b></li>
            ))}
          </ul>
        </section>
      </div>
      <section className="panel">
        <div className="panel-head">
          <div><h2>Recent orders</h2><span className="panel-sub">Latest activity</span></div>
          <button className="btn secondary small" onClick={() => setView('orders')}>View all</button>
        </div>
        <OrdersTable orders={d.recent_orders} />
      </section>
    </>
  );
}

function OrdersTable({ orders, actions }) {
  if (!orders.length) return <div className="empty">No orders yet.</div>;
  return (
    <div className="table-wrap"><table>
      <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th>{actions && <th></th>}</tr></thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.id}>
            <td className="cell-main">#{o.id}</td>
            <td><div className="cell-main">{o.user?.name || '—'}</div><div className="cell-sub">{o.user?.email}</div></td>
            <td>{dateStr(o.created_at)}</td>
            <td>{(o.items || []).reduce((s, i) => s + i.quantity, 0)}</td>
            <td><b>{fmt(o.total)}</b></td>
            <td><span className={`badge ${o.status}`}>{o.status}</span></td>
            {actions && <td>{actions(o)}</td>}
          </tr>
        ))}
      </tbody>
    </table></div>
  );
}

function ProductCard({ product, children }) {
  return (
    <div className="card">
      <div className="thumb">{initials(product.name)}</div>
      <span className="cat">{product.category?.name || 'Product'}</span>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="price">{fmt(product.price)}</div>
      <div className="meta">
        <span className={product.stock <= 5 ? 'low' : ''}>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span>
        {product.reviews_avg_rating && <span>★ {Number(product.reviews_avg_rating).toFixed(1)} ({product.reviews_count})</span>}
      </div>
      {children}
    </div>
  );
}

function Shop({ data, onAdd }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const products = useMemo(() => data.products.filter((p) =>
    p.is_active !== false && p.is_active !== 0 &&
    (!category || String(p.category_id) === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())), [data.products, search, category]);
  return (
    <section className="panel">
      <div className="panel-head">
        <div><h2>Products</h2><span className="panel-sub">{products.length} available</span></div>
        <div className="toolbar">
          <input type="search" placeholder="Search products…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {data.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>
      {products.length === 0 && <div className="empty">No products match your search.</div>}
      <div className="card-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p}>
            <div className="actions">
              <button className="btn" disabled={p.stock <= 0} onClick={() => onAdd(p)}>Add to cart</button>
            </div>
          </ProductCard>
        ))}
      </div>
    </section>
  );
}

function Modal({ title, sub, close, children }) {
  return (
    <div className="backdrop" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="modal">
        <button className="close" onClick={close} aria-label="Close">✕</button>
        <h2>{title}</h2>
        {sub && <p className="panel-sub">{sub}</p>}
        {children}
      </div>
    </div>
  );
}

function Products({ data, isAdmin, mutate }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [editing, setEditing] = useState(null); // product or {} for new
  const products = useMemo(() => data.products.filter((p) =>
    (!category || String(p.category_id) === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())), [data.products, search, category]);

  const save = async (form) => {
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock), category_id: Number(form.category_id), is_active: !!form.is_active };
    const ok = await mutate(
      () => (editing.id ? api(`/products/${editing.id}`, { method: 'PUT', body: payload }) : api('/products', { method: 'POST', body: payload })),
      (d) => {
        const cat = d.categories.find((c) => c.id === payload.category_id);
        if (editing.id) {
          const p = d.products.find((x) => x.id === editing.id);
          Object.assign(p, payload, { category: cat });
        } else {
          d.products.unshift({ ...payload, id: Math.max(0, ...d.products.map((x) => x.id)) + 1, category: cat, slug: payload.name.toLowerCase().replace(/\s+/g, '-') });
        }
        return d;
      },
      editing.id ? 'Product updated' : 'Product created',
    );
    if (ok) setEditing(null);
  };

  const remove = (p) => mutate(
    () => api(`/products/${p.id}`, { method: 'DELETE' }),
    (d) => { d.products = d.products.filter((x) => x.id !== p.id); return d; },
    'Product deleted',
  );

  return (
    <section className="panel">
      <div className="panel-head">
        <div><h2>Catalog</h2><span className="panel-sub">{products.length} products</span></div>
        <div className="toolbar">
          <input type="search" placeholder="Search products…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {data.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          {isAdmin && <button className="btn" onClick={() => setEditing({ category_id: data.categories[0]?.id || '', is_active: true })}>+ Add product</button>}
        </div>
      </div>
      <div className="table-wrap"><table>
        <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th>{isAdmin && <th></th>}</tr></thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td><div className="cell-main">{p.name}</div><div className="cell-sub">{p.slug}</div></td>
              <td>{p.category?.name}</td>
              <td><b>{fmt(p.price)}</b></td>
              <td className={p.stock <= 5 ? 'low' : ''}>{p.stock}</td>
              <td><span className={`badge ${p.is_active ? 'active' : 'inactive'}`}>{p.is_active ? 'Active' : 'Inactive'}</span></td>
              {isAdmin && (
                <td><div className="row-actions">
                  <button className="btn secondary small" onClick={() => setEditing(p)}>Edit</button>
                  <button className="btn danger small" onClick={() => remove(p)}>Delete</button>
                </div></td>
              )}
            </tr>
          ))}
        </tbody>
      </table></div>
      {editing && (
        <ProductForm product={editing} categories={data.categories} close={() => setEditing(null)} onSave={save} />
      )}
    </section>
  );
}

function ProductForm({ product, categories, close, onSave }) {
  const [form, setForm] = useState({
    name: product.name || '', description: product.description || '',
    price: product.price || '', stock: product.stock ?? 0,
    category_id: product.category_id || categories[0]?.id || '',
    image_url: product.image_url || '', is_active: product.is_active ?? true,
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  return (
    <Modal title={product.id ? 'Edit product' : 'Add product'} close={close}>
      <form className="form" onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
        <label>Name<input required value={form.name} onChange={set('name')} /></label>
        <label>Description<textarea rows="3" value={form.description} onChange={set('description')} /></label>
        <div className="two">
          <label>Price (MAD)<input required type="number" min="0" step="0.01" value={form.price} onChange={set('price')} /></label>
          <label>Stock<input required type="number" min="0" value={form.stock} onChange={set('stock')} /></label>
        </div>
        <label>Category
          <select value={form.category_id} onChange={set('category_id')}>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>Image URL (optional)<input value={form.image_url} onChange={set('image_url')} placeholder="https://…" /></label>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input type="checkbox" checked={!!form.is_active} onChange={set('is_active')} /> Active in shop
        </label>
        <div className="form-actions">
          <button type="button" className="btn secondary" onClick={close}>Cancel</button>
          <button className="btn">{product.id ? 'Save changes' : 'Create product'}</button>
        </div>
      </form>
    </Modal>
  );
}

function Categories({ data, isAdmin, mutate }) {
  const [editing, setEditing] = useState(null);
  const save = async (form) => {
    const ok = await mutate(
      () => (editing.id ? api(`/categories/${editing.id}`, { method: 'PUT', body: form }) : api('/categories', { method: 'POST', body: form })),
      (d) => {
        if (editing.id) Object.assign(d.categories.find((c) => c.id === editing.id), form);
        else d.categories.push({ ...form, id: Math.max(0, ...d.categories.map((c) => c.id)) + 1, products_count: 0 });
        return d;
      },
      editing.id ? 'Category updated' : 'Category created',
    );
    if (ok) setEditing(null);
  };
  const remove = (c) => mutate(
    () => api(`/categories/${c.id}`, { method: 'DELETE' }),
    (d) => {
      d.categories = d.categories.filter((x) => x.id !== c.id);
      d.products = d.products.filter((p) => p.category_id !== c.id);
      return d;
    },
    'Category deleted',
  );
  return (
    <section className="panel">
      <div className="panel-head">
        <div><h2>All categories</h2><span className="panel-sub">{data.categories.length} categories</span></div>
        {isAdmin && <button className="btn" onClick={() => setEditing({})}>+ Add category</button>}
      </div>
      <div className="card-grid">
        {data.categories.map((c) => {
          const count = c.products_count ?? data.products.filter((p) => p.category_id === c.id).length;
          return (
            <div className="card" key={c.id}>
              <div className="thumb">{initials(c.name)}</div>
              <h3>{c.name}</h3>
              <p>{c.description}</p>
              <div className="meta"><span><b>{count}</b> products</span><span>{c.slug}</span></div>
              {isAdmin && (
                <div className="actions">
                  <button className="btn secondary" onClick={() => setEditing(c)}>Edit</button>
                  <button className="btn danger" onClick={() => remove(c)}>Delete</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {editing && <CategoryForm category={editing} close={() => setEditing(null)} onSave={save} />}
    </section>
  );
}

function CategoryForm({ category, close, onSave }) {
  const [form, setForm] = useState({ name: category.name || '', description: category.description || '' });
  return (
    <Modal title={category.id ? 'Edit category' : 'Add category'} close={close}>
      <form className="form" onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
        <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Description<textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
        <div className="form-actions">
          <button type="button" className="btn secondary" onClick={close}>Cancel</button>
          <button className="btn">{category.id ? 'Save changes' : 'Create category'}</button>
        </div>
      </form>
    </Modal>
  );
}

function Orders({ data, isAdmin, mutate, user }) {
  const [status, setStatus] = useState('');
  const [selected, setSelected] = useState(null);
  const orders = data.orders.filter((o) => !status || o.status === status);

  const changeStatus = (order, next) => mutate(
    () => api(`/orders/${order.id}/status`, { method: 'PATCH', body: { status: next } }),
    (d) => {
      const o = d.orders.find((x) => x.id === order.id);
      if (next === 'cancelled' && o.status !== 'cancelled') {
        o.items.forEach((i) => { const p = d.products.find((x) => x.id === i.product_id); if (p) p.stock += i.quantity; });
      }
      o.status = next;
      return d;
    },
    `Order #${order.id} marked ${next}`,
  );

  const cancel = (order) => mutate(
    () => api(`/orders/${order.id}/cancel`, { method: 'POST' }),
    (d) => {
      const o = d.orders.find((x) => x.id === order.id);
      o.items.forEach((i) => { const p = d.products.find((x) => x.id === i.product_id); if (p) p.stock += i.quantity; });
      o.status = 'cancelled';
      return d;
    },
    `Order #${order.id} cancelled`,
  );

  return (
    <section className="panel">
      <div className="panel-head">
        <div><h2>{isAdmin ? 'All orders' : 'My orders'}</h2><span className="panel-sub">{orders.length} orders</span></div>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <OrdersTable orders={orders} actions={(o) => (
        <div className="row-actions">
          <button className="btn secondary small" onClick={() => setSelected(o)}>Details</button>
          {isAdmin && (
            <select value={o.status} onChange={(e) => changeStatus(o, e.target.value)} aria-label="Change status">
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          )}
          {!isAdmin && ['pending', 'processing'].includes(o.status) && (
            <button className="btn danger small" onClick={() => cancel(o)}>Cancel</button>
          )}
        </div>
      )} />
      {selected && (
        <Modal title={`Order #${selected.id}`} sub={`${selected.user?.name || user.name} · ${dateStr(selected.created_at)}`} close={() => setSelected(null)}>
          <ul className="list">
            {(selected.items || []).map((i) => (
              <li key={i.id}><span>{i.product?.name || `Product #${i.product_id}`} × {i.quantity}</span><b>{fmt(i.price * i.quantity)}</b></li>
            ))}
          </ul>
          <div className="cart-total"><span>Total</span><span>{fmt(selected.total)}</span></div>
          <p className="panel-sub">Status: <span className={`badge ${selected.status}`}>{selected.status}</span></p>
          {selected.shipping_address && <p className="panel-sub">Shipping: {selected.shipping_address}</p>}
        </Modal>
      )}
    </section>
  );
}

function Customers({ data }) {
  const [search, setSearch] = useState('');
  const customers = data.customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));
  return (
    <section className="panel">
      <div className="panel-head">
        <div><h2>All customers</h2><span className="panel-sub">{customers.length} customers</span></div>
        <input type="search" placeholder="Search customers…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div className="table-wrap"><table>
        <thead><tr><th>Customer</th><th>Phone</th><th>Address</th><th>Orders</th><th>Total spent</th></tr></thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td><div className="cell-main">{c.name}</div><div className="cell-sub">{c.email}</div></td>
              <td>{c.phone || '—'}</td>
              <td>{c.address || '—'}</td>
              <td>{c.orders_count ?? 0}</td>
              <td><b>{fmt(c.total_spent || 0)}</b></td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </section>
  );
}

function CartDrawer({ cart, setCart, close, onCheckout, user }) {
  const [address, setAddress] = useState(user.address || '');
  const total = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const setQty = (id, qty) => setCart((prev) =>
    qty <= 0 ? prev.filter((i) => i.product.id !== id)
      : prev.map((i) => (i.product.id === id ? { ...i, quantity: qty } : i)));
  return (
    <>
      <div className="backdrop" style={{ placeItems: 'stretch' }} onClick={(e) => e.target === e.currentTarget && close()} />
      <aside className="drawer">
        <h2>Your cart</h2>
        {cart.length === 0 && <div className="empty">Your cart is empty. Add products from the Shop.</div>}
        {cart.map((i) => (
          <div className="cart-item" key={i.product.id}>
            <div>
              <div className="cell-main">{i.product.name}</div>
              <div className="cell-sub">{fmt(i.product.price)} each</div>
              <div className="qty" style={{ marginTop: 8 }}>
                <button onClick={() => setQty(i.product.id, i.quantity - 1)}>−</button>
                <b>{i.quantity}</b>
                <button onClick={() => setQty(i.product.id, i.quantity + 1)}>+</button>
              </div>
            </div>
            <b>{fmt(i.product.price * i.quantity)}</b>
          </div>
        ))}
        {cart.length > 0 && (
          <>
            <div className="cart-total"><span>Total</span><span>{fmt(total)}</span></div>
            <form className="form" onSubmit={(e) => { e.preventDefault(); onCheckout(address); }}>
              <label>Shipping address
                <input required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, City, Morocco" />
              </label>
              <button className="btn" style={{ padding: 11 }}>Checkout — place order</button>
              <button type="button" className="btn secondary" onClick={close}>Continue shopping</button>
            </form>
          </>
        )}
      </aside>
    </>
  );
}
