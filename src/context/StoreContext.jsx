import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { products } from '../data/products.js';
import { loadStorage, saveStorage } from '../utils/storage.js';

const StoreContext = createContext(null);

const initial = {
  cart: loadStorage('veloura-cart', []),
  wishlist: loadStorage('veloura-wishlist', []),
  recent: loadStorage('veloura-recent', []),
  coupon: loadStorage('veloura-coupon', null),
  preferences: loadStorage('veloura-preferences', { notifications: true, currency: 'USD' })
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_CART': {
      const item = action.item;
      const existing = state.cart.find((x) => x.id === item.id && x.color === item.color && x.size === item.size);
      const cart = existing
        ? state.cart.map((x) => (x === existing ? { ...x, quantity: x.quantity + item.quantity } : x))
        : [...state.cart, item];
      return { ...state, cart };
    }
    case 'UPDATE_QTY':
      return { ...state, cart: state.cart.map((x) => (x.key === action.key ? { ...x, quantity: Math.max(1, action.quantity) } : x)) };
    case 'REMOVE_CART':
      return { ...state, cart: state.cart.filter((x) => x.key !== action.key) };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.includes(action.id);
      return { ...state, wishlist: exists ? state.wishlist.filter((id) => id !== action.id) : [...state.wishlist, action.id] };
    }
    case 'CLEAR_WISHLIST':
      return { ...state, wishlist: [] };
    case 'RECENT':
      return { ...state, recent: [action.id, ...state.recent.filter((id) => id !== action.id)].slice(0, 8) };
    case 'COUPON':
      return { ...state, coupon: action.coupon };
    case 'PREFERENCES':
      return { ...state, preferences: { ...state.preferences, ...action.preferences } };
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const [ui, setUi] = useState({ search: false, quickView: null, cartDrawer: false });
  const [toasts, setToasts] = useState([]);

  useEffect(() => saveStorage('veloura-cart', state.cart), [state.cart]);
  useEffect(() => saveStorage('veloura-wishlist', state.wishlist), [state.wishlist]);
  useEffect(() => saveStorage('veloura-recent', state.recent), [state.recent]);
  useEffect(() => saveStorage('veloura-coupon', state.coupon), [state.coupon]);
  useEffect(() => saveStorage('veloura-preferences', state.preferences), [state.preferences]);

  const toast = (message) => {
    const id = crypto.randomUUID();
    setToasts((items) => [...items, { id, message }]);
    setTimeout(() => setToasts((items) => items.filter((x) => x.id !== id)), 2600);
  };

  const addToCart = (product, options = {}) => {
    const color = options.color || product.colors[0];
    const size = options.size || product.sizes[0];
    dispatch({
      type: 'ADD_CART',
      item: {
        key: `${product.id}-${color}-${size}`,
        id: product.id,
        color,
        size,
        quantity: options.quantity || 1
      }
    });
    toast(`${product.name} added to cart`);
    setUi((x) => ({ ...x, cartDrawer: true }));
  };

  const totals = useMemo(() => {
    const subtotal = state.cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.id);
      return sum + (product?.price || 0) * item.quantity;
    }, 0);
    const deliveryBase = subtotal > 250 || state.coupon === 'FREESHIP' || subtotal === 0 ? 0 : 14;
    const percent = state.coupon === 'SAVE10' ? 0.1 : state.coupon === 'WELCOME15' ? 0.15 : 0;
    const discount = subtotal * percent;
    const tax = (subtotal - discount) * 0.08;
    return { subtotal, delivery: deliveryBase, discount, tax, total: subtotal - discount + tax + deliveryBase };
  }, [state.cart, state.coupon]);

  const value = {
    ...state,
    products,
    ui,
    toasts,
    setUi,
    dispatch,
    toast,
    addToCart,
    totals,
    wishlistProducts: products.filter((p) => state.wishlist.includes(p.id)),
    recentProducts: state.recent.map((id) => products.find((p) => p.id === id)).filter(Boolean)
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
