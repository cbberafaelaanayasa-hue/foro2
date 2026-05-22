import { useEffect, useMemo, useReducer } from 'react';

import { seedState } from '../../data/seedData.js';
import { SALE_STATUS } from '../../types/jewelry.js';
import { createId, createSaleCode } from '../../utils/ids.js';
import { calculateSaleTotals } from '../../utils/sales.js';
import { JewelryContext } from './JewelryContext.js';

const STORAGE_KEY = 'la-bolivianita-state';

function getInitialState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...seedState, ...JSON.parse(stored) } : seedState;
  } catch {
    return seedState;
  }
}

function ensureUniqueSku(jewelry, sku, currentId) {
  return !jewelry.some(
    (item) => item.sku.toLowerCase() === sku.toLowerCase() && item.id !== currentId,
  );
}

function reducer(state, action) {
  switch (action.type) {
    case 'addJewelry': {
      if (!ensureUniqueSku(state.jewelry, action.payload.sku))
        return { ...state, error: 'SKU duplicado.' };
      const product = {
        ...action.payload,
        id: createId('jwl'),
        price: Number(action.payload.price),
        cost: Number(action.payload.cost || 0),
        stock: Number(action.payload.stock),
        minStock: Number(action.payload.minStock || 1),
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return { ...state, jewelry: [product, ...state.jewelry], error: null };
    }
    case 'updateJewelry': {
      if (!ensureUniqueSku(state.jewelry, action.payload.sku, action.payload.id)) {
        return { ...state, error: 'SKU duplicado.' };
      }
      return {
        ...state,
        jewelry: state.jewelry.map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                ...action.payload,
                price: Number(action.payload.price),
                cost: Number(action.payload.cost || 0),
                stock: Number(action.payload.stock),
                minStock: Number(action.payload.minStock || 1),
                updatedAt: new Date().toISOString(),
              }
            : item,
        ),
        error: null,
      };
    }
    case 'deleteJewelry': {
      const hasSales = state.sales.some((sale) =>
        sale.items.some((item) => item.productId === action.payload),
      );
      return {
        ...state,
        jewelry: hasSales
          ? state.jewelry.map((item) =>
              item.id === action.payload
                ? { ...item, isActive: false, updatedAt: new Date().toISOString() }
                : item,
            )
          : state.jewelry.filter((item) => item.id !== action.payload),
      };
    }
    case 'addCollection':
      return {
        ...state,
        collections: [
          {
            ...action.payload,
            id: createId('col'),
            isActive: true,
            createdAt: new Date().toISOString(),
          },
          ...state.collections,
        ],
      };
    case 'updateCollection':
      return {
        ...state,
        collections: state.collections.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload } : item,
        ),
      };
    case 'deleteCollection': {
      const inUse = state.jewelry.some((item) => item.collectionId === action.payload);
      if (inUse) return { ...state, error: 'No se puede eliminar una coleccion en uso.' };
      return {
        ...state,
        collections: state.collections.filter((item) => item.id !== action.payload),
      };
    }
    case 'addToCart': {
      const product = state.jewelry.find((item) => item.id === action.payload);
      const current = state.cart.find((item) => item.productId === action.payload);
      const quantity = (current?.quantity || 0) + 1;
      if (!product || product.stock < quantity) return { ...state, error: 'Stock insuficiente.' };
      return {
        ...state,
        cart: current
          ? state.cart.map((item) =>
              item.productId === action.payload ? { ...item, quantity } : item,
            )
          : [...state.cart, { productId: action.payload, quantity: 1 }],
      };
    }
    case 'updateCartItemQuantity': {
      const product = state.jewelry.find((item) => item.id === action.payload.productId);
      const quantity = Math.max(1, Number(action.payload.quantity));
      if (!product || product.stock < quantity) return { ...state, error: 'Stock insuficiente.' };
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.productId === action.payload.productId ? { ...item, quantity } : item,
        ),
      };
    }
    case 'removeFromCart':
      return { ...state, cart: state.cart.filter((item) => item.productId !== action.payload) };
    case 'clearCart':
      return { ...state, cart: [] };
    case 'completeSale': {
      const cartItems = state.cart
        .map((cartItem) => {
          const product = state.jewelry.find((item) => item.id === cartItem.productId);
          return product
            ? {
                ...product,
                productId: product.id,
                quantity: cartItem.quantity,
                total: product.price * cartItem.quantity,
              }
            : null;
        })
        .filter(Boolean);
      if (!cartItems.length) return state;
      const totals = calculateSaleTotals(cartItems, state.settings.taxRate);
      const sale = {
        id: createId('sale'),
        code: createSaleCode(state.sales.length),
        items: cartItems.map((item) => ({
          productId: item.productId,
          sku: item.sku,
          name: item.name,
          quantity: item.quantity,
          unitPrice: item.price,
          total: item.total,
        })),
        ...totals,
        paymentMethod: action.payload.paymentMethod,
        customerName: action.payload.customerName || 'Cliente privado',
        createdAt: new Date().toISOString(),
        status: SALE_STATUS.COMPLETED,
      };
      return {
        ...state,
        sales: [sale, ...state.sales],
        jewelry: state.jewelry.map((product) => {
          const sold = cartItems.find((item) => item.productId === product.id);
          return sold
            ? {
                ...product,
                stock: product.stock - sold.quantity,
                updatedAt: new Date().toISOString(),
              }
            : product;
        }),
        inventoryMovements: [
          ...cartItems.map((item) => ({
            id: createId('mov'),
            productId: item.productId,
            type: 'sale',
            quantity: -item.quantity,
            previousStock: item.stock,
            newStock: item.stock - item.quantity,
            reason: `Venta ${sale.code}`,
            createdAt: sale.createdAt,
          })),
          ...state.inventoryMovements,
        ],
        cart: [],
      };
    }
    case 'adjustStock': {
      const { productId, quantity, reason } = action.payload;
      return {
        ...state,
        jewelry: state.jewelry.map((product) =>
          product.id === productId
            ? {
                ...product,
                stock: Math.max(0, product.stock + Number(quantity)),
                updatedAt: new Date().toISOString(),
              }
            : product,
        ),
        inventoryMovements: [
          {
            id: createId('mov'),
            productId,
            type: Number(quantity) >= 0 ? 'adjustment_in' : 'adjustment_out',
            quantity: Number(quantity),
            previousStock: state.jewelry.find((item) => item.id === productId)?.stock || 0,
            newStock: Math.max(
              0,
              (state.jewelry.find((item) => item.id === productId)?.stock || 0) + Number(quantity),
            ),
            reason,
            createdAt: new Date().toISOString(),
          },
          ...state.inventoryMovements,
        ],
      };
    }
    case 'updateSettings':
      return { ...state, settings: { ...state.settings, ...action.payload } };
    case 'updateThemeMode':
      return { ...state, settings: { ...state.settings, themeMode: action.payload } };
    case 'clearError':
      return { ...state, error: null };
    default:
      return state;
  }
}

export function JewelryProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialState);

  useEffect(() => {
    const persistable = { ...state };
    delete persistable.error;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <JewelryContext.Provider value={value}>{children}</JewelryContext.Provider>;
}
