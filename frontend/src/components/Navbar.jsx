import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { FaUtensilSpoon } from 'react-icons/fa';
import { Home, ShoppingCart, BookOpen, MessageSquareText, Utensils, LogIn, LogOut, Shield, Star } from 'lucide-react';

const Navbar = () => {
  const [active, setActive] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const sync = () => setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
    sync();
    window.addEventListener('auth-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('auth-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/auth');
  };

  const navItems = [
    { label: 'Home', icon: <Home size={18} /> },
    { label: 'Menu', icon: <Utensils size={18} /> },
    { label: 'Cart', icon: <ShoppingCart size={18} /> },
    { label: 'Orders', icon: <BookOpen size={18} /> },
    { label: 'Wishlist', icon: <Star size={18} /> },
    { label: 'Contact', icon: <BookOpen size={18} /> },
    { label: 'Review', icon: <Star size={18} /> },
  ];

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-lg fixed top-0 left-0 w-full z-50">
      <div
        className="cursor-pointer flex items-center space-x-2"
        onClick={() => {
          setActive('Home');
          setMenuOpen(false);
        }}
      >
        <div className="flex flex-col leading-tight text-red-500 font-bold text-xl">
          <span>Eatzy</span>
        </div>
        <div className="bg-green-600 p-2 rounded-full">
          <FaUtensilSpoon className="text-yellow-400 text-xl rotate-0" />
        </div>
      </div>

      
      <div className="hidden md:flex space-x-8">
        {navItems.map(({ label, icon }) => (
          <Link
            key={label}
            to={label === 'Home' ? '/' : `/${label.toLowerCase().replace(' ', '-')}`}
            onClick={() => setActive(label)}
            className={`flex items-center gap-2 text-gray-700 font-semibold transition duration-300 ${
              active === label
                ? 'text-red-500 border-b-2 border-red-500 pb-1'
                : 'hover:text-red-500 hover:border-b-2 hover:border-red-500 pb-1 border-b-2 border-transparent'
            }`}
          >
            {icon}
            {label}
          </Link>
        ))}
      </div>

    
      <div className="hidden md:flex items-center gap-4">
        <Link to="/admin">
          <button className="flex items-center gap-2 border-2 border-green-600 text-green-600 px-4 py-1 rounded-md hover:bg-green-600 hover:text-white transition">
            <Shield size={18} />
            Admin
          </button>
        </Link>

        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 border-2 border-red-500 text-red-500 px-4 py-1 rounded-md hover:bg-red-500 hover:text-white transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        ) : (
          <Link to="/auth">
            <button className="flex items-center gap-2 border-2 border-red-500 text-red-500 px-4 py-1 rounded-md hover:bg-red-500 hover:text-white transition">
              <LogIn size={18} />
              Login
            </button>
          </Link>
        )}
      </div>

  
      <div className="md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-red-500 text-2xl">
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

  
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-lg flex flex-col items-center space-y-6 py-6 md:hidden">
          {navItems.map(({ label, icon }) => (
            <Link
              key={label}
              to={label === 'Home' ? '/' : `/${label.toLowerCase().replace(' ', '-')}`}
              onClick={() => {
                setActive(label);
                setMenuOpen(false);
              }}
              className={`flex items-center gap-2 text-gray-700 font-semibold transition duration-300 ${
                active === label
                  ? 'text-red-500 border-b-2 border-red-500 pb-1'
                  : 'hover:text-red-500 hover:border-b-2 hover:border-red-500 pb-1 border-b-2 border-transparent'
              }`}
            >
              {icon}
              {label}
            </Link>
          ))}

          <Link to="/admin">
            <button className="flex items-center gap-2 border-2 border-green-600 text-green-600 px-6 py-2 rounded-md hover:bg-green-600 hover:text-white transition">
              <Shield size={18} />
              Admin
            </button>
          </Link>

          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 border-2 border-red-500 text-red-500 px-6 py-2 rounded-md hover:bg-red-500 hover:text-white transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          ) : (
            <Link to="/auth">
              <button className="flex items-center gap-2 border-2 border-red-500 text-red-500 px-6 py-2 rounded-md hover:bg-red-500 hover:text-white transition">
                <LogIn size={18} />
                Login
              </button>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
