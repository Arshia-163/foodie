import React, { useState } from 'react';
import axios from 'axios';
import { ShieldAlert } from 'lucide-react';

const Admin = () => {
  const [enteredPassword, setEnteredPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState('');
  const [menuData, setMenuData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    image: '',
    type: '',
    spiceLevel: '',
  });

  const adminPassword = '@admin'; 

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (enteredPassword === adminPassword) {
      setIsAdmin(true);
      setError('');
    } else {
      setError('Wrong Password ! You are not an admin !');
      setIsAdmin(false);
    }
  };

  const handleChange = (e) => {
    setMenuData({ ...menuData, [e.target.name]: e.target.value });
  };

  const handleMenuSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:8080/Menu/add', {
        ...menuData,
        price: parseFloat(menuData.price),
      });
      alert('Menu item created successfully!');
      setMenuData({
        name: '',
        description: '',
        category: '',
        price: '',
        image: '',
        type: '',
        spiceLevel: '',
      });
    } catch (err) {
      alert('Error creating menu item.');
    }
  };

  return (
    
    <div className=" max-w-2xl mx-auto mt-26 p-6 bg-white shadow-lg rounded-lg m-14 border-1 border-dashed border-red-500">
     <h2 className="text-red-600 text-xl font-bold mb-4 text-center border-b pb-2 flex items-center justify-center gap-2">
       <ShieldAlert className="text-red-500" size={24} />
         Only admin can access this page!
      </h2>

      {!isAdmin ? (
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <label className="block text-gray-700 font-semibold">Enter Admin Password:</label>
          <input
            type="password"
            value={enteredPassword}
            onChange={(e) => setEnteredPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-red-400"
            placeholder="Admin Password"
            required
          />
          <button
            type="submit"
            className="w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
          >
            Submit
          </button>
          {error && <p className="text-red-600 font-semibold">{error}</p>}
        </form>
      ) : (
        <form onSubmit={handleMenuSubmit} className="space-y-4">
          {[
            { name: 'name', label: 'Menu Name' },
            { name: 'description', label: 'Description' },
            { name: 'category', label: 'Category' },
            { name: 'type', label: 'Type (e.g., veg/non-veg)' },
            { name: 'spiceLevel', label: 'Spice Level (e.g., mild/medium/hot)' },
            { name: 'image', label: 'Image URL' },
            { name: 'price', label: 'Price', type: 'number' },
          ].map(({ name, label, type = 'text' }) => (
            <div key={name}>
              <label className="block text-gray-700 font-semibold">{label}</label>
              <input
                type={type}
                name={name}
                value={menuData[name]}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
          >
            Create Menu Item
          </button>
        </form>
      )}
    </div>
  );
};

export default Admin;
