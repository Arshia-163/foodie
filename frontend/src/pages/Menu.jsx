import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios'; // still used for menu endpoint; could migrate to api client later
import { CartContext } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { toast, Toaster } from 'react-hot-toast';

const Menu = () => {
  const { addToCart } = useContext(CartContext);
  const [items, setItems] = useState([]);
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const userId = localStorage.getItem('userId') || 'guest';
  const [filterType, setFilterType] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All Items');
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    axios.get('http://127.0.0.1:8080/Menu/all')
      .then(response => {
        setItems(response.data);
        setLoading(false); 
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setLoading(false); 
      });
  }, []);

  const handleFilter = (type) => {
    setFilterType(type);
  };

  const handleCategory = (category) => {
    setSelectedCategory(category);
  };

  const filteredItems = items.filter(item => {
    return (filterType === 'All' || item.type === filterType) &&
           (selectedCategory === 'All Items' || item.category === selectedCategory);
  });

  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart! 🎉`, {
      position: "top-center",
      style: {
        background: '#fff7ed',
        color: '#fb923c',
        fontWeight: 'semibold',
        fontSize: '16px',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
        transition: 'all 1s ease',
        border: '2px solid #fb923c',
      }
    });
  };

  return (
    <div className="bg-gradient-to-r from-orange-100 to-yellow-100 min-h-screen p-4 md:p-8 mt-20">
      <Toaster />

      <div className="text-center mb-10 bg-orange-100 h-30 p-4 rounded-lg shadow-sm border-1 border-dashed border-red-500">
        <h1 className="text-4xl md:text-5xl font-bold text-red-500">Menu Explorer</h1>
        <p className="text-gray-700 mt-2 text-lg md:text-xl">Savor the Essence of India</p>
      </div>

      {loading ? (
        
        <div className="flex justify-center items-center h-64">
          <div className="w-12 h-12 border-4 border-red-400 border-dashed rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-4 mb-8 text-base md:text-lg font-semibold text-gray-700">
            {['All Items', 'Starters', 'Main Course', 'Breads', 'Rice & Biryani', 'Desserts', 'Cold Drinks'].map((category) => (
              <button
                key={category}
                onClick={() => handleCategory(category)}
                className={`border-b-2 pb-1 ${selectedCategory === category ? 'border-red-500 text-red-500' : 'border-transparent'}`}
              >
                {category}
              </button>
            ))}
          </div>

          <hr className='text-gray-300 mb-6' />

          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="font-semibold text-gray-700 text-xl">Filter:</span>
            {['All', 'Veg', 'Non-Veg'].map((type) => (
              <button
                key={type}
                onClick={() => handleFilter(type)}
                className={`px-4 py-1 rounded-full ${filterType === type ? 'bg-red-500 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-1">
            {filteredItems.map(item => {
              const canonicalId = item.itemId || item.id || item._id; // unify id usage
              const inWishlist = wishlist.some(w => w.itemId === canonicalId);
              return (
              <div key={canonicalId} className="bg-orange-100 flex flex-col md:flex-row rounded-lg overflow-hidden shadow-md border-1 border-dashed border-red-500">
                <div className="p-4">
                  <img src={item.image} alt={item.name} className="w-full md:w-48 h-40 object-cover rounded-md" />
                </div>

                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">{item.name}</h2>
                    <p className="text-gray-600 mt-1">{item.description}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {item.type === 'Veg' && (
                        <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs md:text-sm">Vegetarian</span>
                      )}
                      {item.type === 'Non-Veg' && (
                        <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs md:text-sm">Non-Vegetarian</span>
                      )}
                      <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs md:text-sm">{item.spiceLevel}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 flex flex-col justify-start md:ml-4 md:flex-row items-start">
                  <div className="flex flex-col items-start py-4">
                    <span className="text-red-500 font-bold text-lg">₹{item.price}</span>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg w-full mt-4"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => {
                        if (inWishlist) {
                          removeFromWishlist(canonicalId);
                          toast('Removed from wishlist', { icon: '💔' });
                        } else {
                          addToWishlist({
                            itemId: canonicalId,
                            itemName: item.name,
                            itemImage: item.image,
                            itemPrice: item.price
                          });
                          toast('Added to wishlist!', { icon: '💖' });
                        }
                      }}
                      className={`mt-2 px-4 py-2 rounded-lg w-full ${inWishlist ? 'bg-pink-400 text-white' : 'bg-pink-100 text-pink-700 hover:bg-pink-200'}`}
                    >
                      {inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    </button>
                  </div>
                </div>
              </div>
            );})}
          </div>
        </>
      )}
    </div>
  );
};

export default Menu;
