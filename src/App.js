import React, { useState, useMemo } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import styled, { createGlobalStyle, keyframes, ThemeProvider } from 'styled-components';

// --- Theme & Configuration ---
const theme = {
  colors: {
    primary: '#2ecc71',
    primaryDark: '#27ae60',
    secondary: '#34495e',
    danger: '#e74c3c',
    warning: '#f1c40f',
    info: '#3498db',
    bg: '#f8fafc',
    white: '#ffffff',
    text: '#1e293b',
    muted: '#64748b',
    border: '#e2e8f0',
  },
  shadows: {
    soft: '0 2px 10px rgba(0,0,0,0.04)',
    card: '0 10px 25px rgba(0,0,0,0.08)',
  }
};

const slideUp = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    font-family: 'Inter', system-ui, sans-serif;
    background-color: ${props => props.theme.colors.bg};
    color: ${props => props.theme.colors.text};
  }
  * { box-sizing: border-box; transition: 0.15s ease-in-out; }
  button:disabled { cursor: not-allowed; opacity: 0.4; filter: grayscale(1); }
  &::-webkit-scrollbar { width: 6px; }
  &::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
`;

// --- Store (Zustand) ---
const useStore = create(
  persist(
    (set, get) => ({
      cart: [],
      inventory: [
        // --- Produce ---
        { id: 1, name: 'Organic Bananas', price: 0.99, category: 'Produce', stock: 45, trending: true },
        { id: 2, name: 'Hass Avocado', price: 1.50, category: 'Produce', stock: 12 },
        { id: 3, name: 'Red Apples (1kg)', price: 3.20, category: 'Produce', stock: 30 },
        { id: 4, name: 'Fresh Spinach', price: 2.50, category: 'Produce', stock: 15 },
        { id: 5, name: 'Bell Peppers (Mix)', price: 3.99, category: 'Produce', stock: 18 },
        { id: 6, name: 'Broccoli Crown', price: 2.40, category: 'Produce', stock: 10 },
        { id: 7, name: 'Red Onions (1kg)', price: 1.80, category: 'Produce', stock: 40 },
        { id: 8, name: 'Cucumber', price: 0.75, category: 'Produce', stock: 25 },
        { id: 51, name: 'Blueberries (125g)', price: 4.50, category: 'Produce', stock: 20 },
        { id: 52, name: 'Garlic (3pk)', price: 1.20, category: 'Produce', stock: 50 },
        { id: 53, name: 'Sweet Potatoes (1kg)', price: 2.90, category: 'Produce', stock: 35 },
        { id: 54, name: 'Fresh Cilantro', price: 0.95, category: 'Produce', stock: 22 },

        // --- Dairy & Eggs ---
        { id: 9, name: 'Large Eggs (12pk)', price: 4.50, category: 'Dairy', stock: 15, trending: true },
        { id: 10, name: 'Whole Milk (1L)', price: 1.49, category: 'Dairy', stock: 40 },
        { id: 11, name: 'Greek Yoghurt', price: 0.85, category: 'Dairy', stock: 60 },
        { id: 12, name: 'Cheddar Cheese', price: 5.99, category: 'Dairy', stock: 12 },
        { id: 13, name: 'Salted Butter', price: 3.50, category: 'Dairy', stock: 25 },
        { id: 14, name: 'Mozzarella Shredded', price: 4.80, category: 'Dairy', stock: 15 },
        { id: 55, name: 'Heavy Cream (250ml)', price: 2.10, category: 'Dairy', stock: 10 },
        { id: 56, name: 'Cream Cheese', price: 3.20, category: 'Dairy', stock: 18 },
        { id: 57, name: 'Feta Cheese', price: 4.50, category: 'Dairy', stock: 12 },

        // --- Tunisian Specialty ---
        { id: 39, name: 'Harissa (Can)', price: 1.20, category: 'Specialty', stock: 100, trending: true },
        { id: 58, name: 'Mechouia Salad', price: 3.50, category: 'Specialty', stock: 20 },
        { id: 59, name: 'Couscous (Medium)', price: 1.80, category: 'Specialty', stock: 80 },
        { id: 60, name: 'Deglet Nour Dates (500g)', price: 5.50, category: 'Specialty', stock: 30 },
        { id: 61, name: 'Olive Oil (Terra Delyssa)', price: 12.50, category: 'Specialty', stock: 40 },
        { id: 62, name: 'Orange Blossom Water', price: 2.10, category: 'Specialty', stock: 15 },

        // --- Bakery ---
        { id: 16, name: 'Sourdough Bread', price: 4.50, category: 'Bakery', stock: 8 },
        { id: 17, name: 'Glazed Donuts (4pk)', price: 3.99, category: 'Bakery', stock: 12, trending: true },
        { id: 18, name: 'Whole Wheat Loaf', price: 2.50, category: 'Bakery', stock: 20 },
        { id: 19, name: 'Chocolate Muffins', price: 4.20, category: 'Bakery', stock: 10 },
        { id: 63, name: 'Baguette', price: 0.90, category: 'Bakery', stock: 50 },
        { id: 64, name: 'Bagels (Plain 6pk)', price: 3.50, category: 'Bakery', stock: 15 },

        // --- Snacks & Sweets ---
        { id: 21, name: 'Dark Chocolate 70%', price: 2.50, category: 'Snacks', stock: 40 },
        { id: 22, name: 'Assorted Biscuits', price: 1.80, category: 'Snacks', stock: 35 },
        { id: 23, name: 'Vanilla Ice Cream', price: 6.50, category: 'Snacks', stock: 10 },
        { id: 24, name: 'Sea Salt Chips', price: 2.10, category: 'Snacks', stock: 25 },
        { id: 65, name: 'Tortilla Chips', price: 3.20, category: 'Snacks', stock: 20 },
        { id: 66, name: 'Pretzels', price: 2.50, category: 'Snacks', stock: 15 },
        { id: 67, name: 'Beef Jerky', price: 5.99, category: 'Snacks', stock: 12 },

        // --- Drinks ---
        { id: 28, name: 'Orange Juice (Jus)', price: 2.80, category: 'Drinks', stock: 20 },
        { id: 29, name: 'Cola Soda (1.5L)', price: 1.95, category: 'Drinks', stock: 48 },
        { id: 30, name: 'Sparkling Water', price: 0.90, category: 'Drinks', stock: 60 },
        { id: 68, name: 'Mineral Water (6pk)', price: 3.00, category: 'Drinks', stock: 50 },
        { id: 69, name: 'Energy Drink', price: 2.50, category: 'Drinks', stock: 30 },
        { id: 70, name: 'Coconut Water', price: 3.20, category: 'Drinks', stock: 15 },

        // --- Pantry ---
        { id: 34, name: 'Artisan Spaghetti', price: 1.20, category: 'Pantry', stock: 60 },
        { id: 36, name: 'Basmati Rice (1kg)', price: 3.50, category: 'Pantry', stock: 40 },
        { id: 37, name: 'Premium Coffee', price: 12.00, category: 'Pantry', stock: 15, trending: true },
        { id: 71, name: 'Mayonnaise', price: 3.80, category: 'Pantry', stock: 20 },
        { id: 72, name: 'Ketchup', price: 2.50, category: 'Pantry', stock: 25 },
        { id: 73, name: 'Canned Tuna (3pk)', price: 5.20, category: 'Pantry', stock: 40 },

        // --- Household ---
        { id: 44, name: 'Hand Soap (Sabon)', price: 1.50, category: 'Household', stock: 30 },
        { id: 45, name: 'Dish Detergent', price: 3.20, category: 'Household', stock: 22 },
        { id: 47, name: 'Laundry Pods', price: 8.99, category: 'Household', stock: 12, trending: true },
        { id: 74, name: 'Sponge (4pk)', price: 2.00, category: 'Household', stock: 40 },
        { id: 75, name: 'Bleach (1L)', price: 1.80, category: 'Household', stock: 25 },
      ],
      notifications: [],
      addNotification: (message) => {
        const id = Date.now();
        set(state => ({ notifications: [...state.notifications, { id, message }] }));
        setTimeout(() => set(state => ({ 
          notifications: state.notifications.filter(n => n.id !== id) 
        })), 2000);
      },
      addToCart: (product) => {
        const itemInStock = get().inventory.find(p => p.id === product.id);
        if (itemInStock.stock <= 0) return;

        set((state) => {
          const existing = state.cart.find((item) => item.id === product.id);
          const newCart = existing 
            ? state.cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
            : [...state.cart, { ...product, quantity: 1 }];
          
          return {
            cart: newCart,
            inventory: state.inventory.map(p => p.id === product.id ? { ...p, stock: p.stock - 1 } : p)
          };
        });
        get().addNotification(`+1 ${product.name}`);
      },
      updateQuantity: (id, delta) => set((state) => {
        const invItem = state.inventory.find(p => p.id === id);
        if (delta > 0 && invItem.stock <= 0) return state;

        return {
          cart: state.cart.map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i).filter(i => i.quantity > 0),
          inventory: state.inventory.map(p => p.id === id ? { ...p, stock: p.stock - delta } : p)
        };
      }),
      clearCart: () => set({ cart: [] }),
    }),
    { name: 'hyper-market-storage' }
  )
);

// --- Styled Components ---
const Nav = styled.header`
  background: white;
  padding: 0.8rem 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid ${props => props.theme.colors.border};
`;

const SearchBox = styled.input`
  width: 100%;
  max-width: 500px;
  padding: 12px 20px;
  border-radius: 50px;
  border: 1px solid ${props => props.theme.colors.border};
  background: #f1f5f9;
  outline: none;
  &:focus { border-color: ${props => props.theme.colors.primary}; background: white; }
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 240px 1fr 380px;
  gap: 30px;
  padding: 20px 5%;
  max-width: 1800px;
  margin: 0 auto;

  @media (max-width: 1300px) { grid-template-columns: 200px 1fr; }
  @media (max-width: 1000px) { grid-template-columns: 1fr; }
`;

const Sidebar = styled.nav`
  position: sticky;
  top: 100px;
  height: fit-content;
  @media (max-width: 1000px) { display: none; }
`;

const CatBtn = styled.button`
  display: block;
  width: 100%;
  text-align: left;
  padding: 14px;
  margin-bottom: 6px;
  border: none;
  background: ${props => props.active ? props.theme.colors.primary : 'transparent'};
  color: ${props => props.active ? 'white' : props.theme.colors.text};
  font-weight: 600;
  border-radius: 12px;
  cursor: pointer;
  &:hover { background: ${props => props.active ? props.theme.colors.primaryDark : '#f1f5f9'}; }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 20px;
`;

const Card = styled.div`
  background: white;
  border-radius: 16px;
  padding: 20px;
  border: 1px solid ${props => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  position: relative;
  &:hover { box-shadow: ${props => props.theme.shadows.card}; transform: translateY(-3px); }
`;

const Trending = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;
  background: #fef9c3;
  color: #854d0e;
  font-size: 0.65rem;
  font-weight: 800;
  padding: 4px 8px;
  border-radius: 20px;
  text-transform: uppercase;
`;

const AddBtn = styled.button`
  margin-top: 15px;
  padding: 12px;
  border: none;
  border-radius: 12px;
  background: ${props => props.theme.colors.primary};
  color: white;
  font-weight: 700;
  cursor: pointer;
  &:hover { background: ${props => props.theme.colors.primaryDark}; }
  &:active { transform: scale(0.96); }
`;

const CartCard = styled.aside`
  background: white;
  padding: 24px;
  border-radius: 20px;
  height: fit-content;
  position: sticky;
  top: 100px;
  border: 1px solid ${props => props.theme.colors.border};
`;

const NotificationBar = styled.div`
  position: fixed;
  bottom: 25px;
  right: 25px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 2000;
`;

const Toast = styled.div`
  background: ${props => props.theme.colors.secondary};
  color: white;
  padding: 12px 24px;
  border-radius: 12px;
  animation: ${slideUp} 0.3s ease;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
`;

// --- Main App ---
export default function App() {
  const { cart, inventory, addToCart, updateQuantity, clearCart, notifications } = useStore();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const categories = ['All', ...new Set(inventory.map(i => i.category))];
  const visibleItems = useMemo(() => inventory.filter(p => 
    (filter === 'All' || p.category === filter) && 
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [filter, search, inventory]);

  const subtotal = cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
  const delivery = subtotal > 50 || subtotal === 0 ? 0 : 4.99;

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Nav>
        <h2 style={{ color: theme.colors.primary, margin: 0, letterSpacing: '-1px' }}>HyperMarket.</h2>
        <SearchBox placeholder="Search for groceries, sabon, or specialty items..." onChange={(e) => setSearch(e.target.value)} />
        <div style={{ fontWeight: '800', color: theme.colors.primary }}>${subtotal.toFixed(2)}</div>
      </Nav>

      <Layout>
        <Sidebar>
          <div style={{ marginBottom: '20px', paddingLeft: '10px', fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', letterSpacing: '1px' }}>AISLES</div>
          {categories.map(c => <CatBtn key={c} active={filter === c} onClick={() => setFilter(c)}>{c}</CatBtn>)}
        </Sidebar>

        <main>
          <div style={{ marginBottom: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ margin: 0, fontSize: '1.5rem' }}>{filter} Products</h1>
            <span style={{ color: '#64748b', fontSize: '0.9rem' }}>{visibleItems.length} items found</span>
          </div>
          <Grid>
            {visibleItems.map(p => (
              <Card key={p.id}>
                {p.trending && <Trending>Popular</Trending>}
                <div style={{ fontSize: '0.7rem', color: theme.colors.primary, fontWeight: 700, marginBottom: '5px' }}>{p.category}</div>
                <h4 style={{ margin: '0 0 10px 0', flex: 1, lineHeight: '1.3' }}>{p.name}</h4>
                <div style={{ fontSize: '1.5rem', fontWeight: '900', color: theme.colors.text }}>${p.price.toFixed(2)}</div>
                <div style={{ fontSize: '0.75rem', marginTop: '5px', color: p.stock < 10 ? theme.colors.danger : '#94a3b8' }}>
                  {p.stock > 0 ? `${p.stock} units left` : 'Out of stock'}
                </div>
                <AddBtn disabled={p.stock <= 0} onClick={() => addToCart(p)}>
                  {p.stock > 0 ? 'Add to Cart' : 'Sold Out'}
                </AddBtn>
              </Card>
            ))}
          </Grid>
        </main>

        <CartCard>
          <h2 style={{ marginTop: 0, fontSize: '1.25rem' }}>Your Basket</h2>
          <div style={{ maxHeight: '450px', overflowY: 'auto' }}>
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#94a3b8' }}>Your basket is empty.</div>
            ) : (
              cart.map(i => (
                <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 0', borderBottom: `1px solid ${theme.colors.border}` }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{i.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button onClick={() => updateQuantity(i.id, -1)} style={{ width: '24px', height: '24px', border: '1px solid #e2e8f0', background: 'white', borderRadius: '4px', cursor: 'pointer' }}>-</button>
                        <span style={{ minWidth: '20px', textAlign: 'center', fontWeight: 'bold' }}>{i.quantity}</span>
                        <button onClick={() => updateQuantity(i.id, 1)} style={{ width: '24px', height: '24px', border: '1px solid #e2e8f0', background: 'white', borderRadius: '4px', cursor: 'pointer' }}>+</button>
                      </div>
                      <span style={{ fontSize: '0.8rem', color: '#64748b' }}>${i.price.toFixed(2)}</span>
                    </div>
                  </div>
                  <div style={{ fontWeight: '800', color: theme.colors.text }}>${(i.price * i.quantity).toFixed(2)}</div>
                </div>
              ))
            )}
          </div>
          {cart.length > 0 && (
            <div style={{ marginTop: '20px', background: '#f8fafc', padding: '20px', borderRadius: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                <span style={{ color: '#64748b' }}>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                <span style={{ color: '#64748b' }}>Delivery</span>
                <span>{delivery === 0 ? 'FREE' : `$${delivery.toFixed(2)}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '900', fontSize: '1.4rem', marginTop: '15px', color: theme.colors.primary }}>
                <span>Total</span>
                <span>${(subtotal + delivery).toFixed(2)}</span>
              </div>
              <AddBtn style={{ width: '100%', marginTop: '20px' }} onClick={() => { alert('Success! Total: $' + (subtotal + delivery).toFixed(2)); clearCart(); }}>
                Complete Checkout
              </AddBtn>
            </div>
          )}
        </CartCard>
      </Layout>

      <NotificationBar>
        {notifications.map(n => <Toast key={n.id}>{n.message}</Toast>)}
      </NotificationBar>
    </ThemeProvider>
  );
}