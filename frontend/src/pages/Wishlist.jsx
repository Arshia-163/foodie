import React from 'react';
import { useWishlist } from '../context/WishlistContext';

const WishlistPage = () => {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-gray-50 pt-28 px-4">
      <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>
      {wishlist.length === 0 ? (
        <p className="text-gray-500">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map(item => (
            <div key={item.itemId || item._id} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
              <img src={item.itemImage} alt={item.itemName} className="w-32 h-32 object-cover mb-2 rounded" />
              <h2 className="text-lg font-semibold mb-1">{item.itemName}</h2>
              <p className="text-amber-600 font-bold mb-2">₹{item.itemPrice}</p>
              <button
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                onClick={() => removeFromWishlist(item.itemId || item._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
