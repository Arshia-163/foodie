import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../api/client';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ userId: explicitUserId, children }) => {
  const [wishlist, setWishlist] = useState([]);
  const resolvedUserId = explicitUserId || localStorage.getItem('userId') || 'guest';
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWishlist = useCallback(async () => {
    if (!resolvedUserId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/api/wishlist/${resolvedUserId}`);
      setWishlist(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.warn('Failed to fetch wishlist', e);
      setError('Could not load wishlist');
      setWishlist([]);
    } finally {
      setLoading(false);
    }
  }, [resolvedUserId]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const addToWishlist = async (item) => {
    if (!resolvedUserId) return;
    const payload = {
      userId: resolvedUserId,
      itemId: item.itemId || item.id || item._id,
      itemName: item.itemName || item.name,
      itemImage: item.itemImage || item.image,
      itemPrice: item.itemPrice || item.price
    };
    try {
      await api.post('/api/wishlist', payload);
      await fetchWishlist();
    } catch (e) {
      // If duplicate, still refresh quietly
      await fetchWishlist();
    }
  };

  const removeFromWishlist = async (itemId) => {
    if (!resolvedUserId) return;
    try {
      await api.delete('/api/wishlist', { params: { userId: resolvedUserId, itemId } });
    } catch (e) {
      console.warn('Failed to remove wishlist item', e);
    } finally {
      await fetchWishlist();
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, loading, error, userId: resolvedUserId }}>
      {children}
    </WishlistContext.Provider>
  );
};
