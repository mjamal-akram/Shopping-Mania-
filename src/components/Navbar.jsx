import { Menu, Moon, Search, ShoppingCart, Sun, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import useCart from '../context/useCart';
import useTheme from '../context/useTheme';

const MotionDiv = motion.div;

const links = [
  { to: '/', label: 'Home' },
  { to: '/categories', label: 'Categories' },
  { to: '/products', label: 'Products' },
  { to: '/cart', label: 'Cart' },
  { to: '/checkout', label: 'Checkout' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { count } = useCart();
  const { isDark, toggleTheme } = useTheme();

  const navClass = ({ isActive }) =>
    `nav-link text-sm font-medium transition ${isActive ? 'text-orange-400' : 'text-zinc-300 hover:text-white'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111318]/65 backdrop-blur-xl">
      <MotionDiv
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <Link to="/" className="text-xl font-bold tracking-wide text-white">
          Shopping <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">Mania</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button className="nav-icon-btn rounded-full border border-white/20 surface-glass p-2 text-zinc-300 transition hover:border-orange-500 hover:text-orange-400">
            <Search size={18} />
          </button>
          <button onClick={toggleTheme} className="nav-icon-btn rounded-full border border-white/20 surface-glass p-2 text-zinc-300 transition hover:border-orange-500 hover:text-orange-400">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/cart" className="nav-icon-btn relative rounded-full border border-white/20 surface-glass p-2 text-zinc-300 transition hover:border-orange-500 hover:text-orange-400">
            <ShoppingCart size={18} />
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-semibold text-white">{count}</span>
            ) : null}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button onClick={toggleTheme} className="nav-icon-btn rounded-full border border-white/20 surface-glass p-2 text-zinc-300" type="button">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" className="nav-icon-btn rounded-full border border-white/20 surface-glass p-2 text-zinc-200" onClick={() => setIsOpen((prev) => !prev)}>
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </MotionDiv>

      {isOpen ? (
        <div className="border-t border-white/10 bg-[#111318]/90 px-4 py-4 md:hidden backdrop-blur-xl">
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-white/10 surface-glass px-3 py-2">
            <Search size={16} className="text-zinc-400" />
            <input placeholder="Search products" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500" />
          </div>
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={navClass} onClick={() => setIsOpen(false)}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
