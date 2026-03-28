import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, ShoppingBag, BookOpen, Sprout, User } from 'lucide-react';
import { cn } from '../lib/utils';

export const Layout: React.FC = () => {
  return (
    <div className="mobile-container">
      <main className="flex-1 pb-24 overflow-y-auto">
        <Outlet />
      </main>

      <nav className="bottom-nav">
        <NavLink 
          to="/" 
          className={({ isActive }) => cn("nav-item", isActive && "active")}
        >
          <Home size={24} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
        </NavLink>
        <NavLink 
          to="/marketplace" 
          className={({ isActive }) => cn("nav-item", isActive && "active")}
        >
          <ShoppingBag size={24} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Market</span>
        </NavLink>
        <NavLink 
          to="/activities" 
          className={({ isActive }) => cn("nav-item", isActive && "active")}
        >
          <Sprout size={24} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Farming</span>
        </NavLink>
        <NavLink 
          to="/learn" 
          className={({ isActive }) => cn("nav-item", isActive && "active")}
        >
          <BookOpen size={24} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Learn</span>
        </NavLink>
        <NavLink 
          to="/profile" 
          className={({ isActive }) => cn("nav-item", isActive && "active")}
        >
          <User size={24} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Profile</span>
        </NavLink>
      </nav>
    </div>
  );
};
