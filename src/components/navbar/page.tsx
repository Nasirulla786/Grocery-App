'use client';

import { Iuser } from '@/models/user.model';
import {
  Search,
  ShoppingBasket,
  Leaf,
  X,
  LogOut,
  User,
  Plus,
  Package,
  Settings,
  Shield,
  Truck,
} from 'lucide-react';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

const Nav = ({ data }: { data: Iuser }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  const role = data?.role;
  const isAdmin = role === 'admin';

  const selector = useSelector((state: RootState) => state.cart);
  const { userData } = useSelector((state: RootState) => state.user);

  const totalItems = selector?.cartData?.length;

  const userInitial =
    data?.name?.charAt(0).toUpperCase() ||
    data?.email?.charAt(0).toUpperCase() ||
    'U';

  const roleKey = role ?? 'user';

  const roleUIMap = {
    admin: {
      label: 'Admin',
      gradient: 'from-rose-500 to-red-600',
      icon: <Shield size={16} />,
    },
    user: {
      label: 'User',
      gradient: 'from-emerald-500 to-green-600',
      icon: <User size={16} />,
    },
    delivery: {
      label: 'Delivery',
      gradient: 'from-sky-500 to-blue-600',
      icon: <Truck size={16} />,
    },
  };

  //@ts-ignore
  const roleUI = roleUIMap[roleKey];

  return (
    <nav className="w-full flex justify-center relative z-50">
      <div className="w-[100vw] h-[70px] sm:h-[64px] bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl flex items-center justify-between px-4 sm:px-6 m-2 shadow-lg">

        {/* LOGO */}
        <div
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-white cursor-pointer"
        >
          <Leaf size={22} />
          <h1 className="text-xl sm:text-2xl font-semibold tracking-wide">
            ApniDukaan
          </h1>
        </div>

        {/* USER NAV */}
        {!isAdmin && (
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/95 backdrop-blur rounded-full px-4 py-2 w-[360px] shadow-sm">
              <Search size={16} className="text-gray-400" />
              <input
                placeholder="Search groceries…"
                className="flex-1 bg-transparent outline-none text-sm text-gray-700"
              />
            </div>

            <button
              className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow hover:scale-105 relative transition"
              onClick={() => router.push('/user/cartpage')}
            >
              <h1 className="absolute top-[-8px] right-0 bg-red-500 rounded-full w-6 h-6 text-white flex items-center justify-center">
                {totalItems}
              </h1>
              <ShoppingBasket size={18} />
            </button>
          </div>
        )}

        {/* ADMIN NAV */}
        {isAdmin && (
          <div className="hidden sm:flex gap-3">
            {[
              { label: 'Add Grocery', path: '/admin/add-grocery' },
              { label: 'View Groceries', path: '/admin/groceries' },
              { label: 'Manage', path: '/admin/manage-groceries' },
            ].map((item, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => router.push(item.path)}
                className="bg-white/95 px-4 py-2 rounded-full text-emerald-700 font-medium shadow hover:bg-white hover:scale-[1.03] transition"
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        )}

        {/* PROFILE BUTTON */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSidebarOpen(true)}
          className="bg-white w-11 h-11 rounded-full flex items-center justify-center font-semibold text-emerald-600 shadow"
        >
          {userInitial}
        </motion.button>
      </div>

      {/* SIDEBAR */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              onClick={() => setSidebarOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
            />

            <motion.aside
              initial={{ x: -340 }}
              animate={{ x: 0 }}
              exit={{ x: -340 }}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              className="fixed top-0 left-0 h-full w-[320px] bg-gray-50 z-50 shadow-2xl flex flex-col"
            >
              {/* HEADER */}
              <div className={`p-6 text-white bg-gradient-to-br ${roleUI.gradient}`}>
                <div className="flex justify-between items-center">
                  <div className="w-14 h-14 rounded-full bg-white text-gray-800 flex items-center justify-center font-bold text-xl shadow">
                    {userInitial}
                  </div>
                  <button onClick={() => setSidebarOpen(false)}>
                    <X />
                  </button>
                </div>

                <h2 className="mt-4 font-semibold text-lg">{data?.name}</h2>
                <span className="flex items-center gap-2 text-sm opacity-90 mt-1">
                  {roleUI.icon}
                  {roleUI.label}
                </span>
              </div>

              {/* MENU */}
              <div className="flex-1 p-5 space-y-2">
                {!isAdmin && (
                  <>
                    <SidebarItem icon={<Search size={18} />} label="Search" />

                    <SidebarItem
                      icon={<ShoppingBasket size={18} />}
                      label="Cart"
                      onClick={() => router.push('/user/cartpage')}
                    />

                    {/* ✅ ADDED MY ORDERS BUTTON */}
                    <SidebarItem
                      icon={<Package size={18} />}
                      label="My Orders"
                      onClick={() => router.push('/orderpage')}
                    />
                  </>
                )}

                {isAdmin && (
                  <>
                    <SidebarItem
                      label="Add Grocery"
                      onClick={() => router.push('/admin/add-grocery')}
                    />
                    <SidebarItem
                      label="View Groceries"
                      onClick={() => router.push('/admin/groceries')}
                    />
                    <SidebarItem
                      label="Manage Groceries"
                      onClick={() => router.push('/admin/manage-groceries')}
                    />
                  </>
                )}
              </div>

              {/* LOGOUT */}
              <div className="p-5 border-t">
                <button
                  onClick={() => signOut({ callbackUrl: '/login' })}
                  className="flex items-center gap-3 text-red-500 hover:text-red-600 font-medium"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SidebarItem = ({
  icon,
  label,
  onClick,
}: {
  icon?: React.ReactNode;
  label: string;
  onClick?: () => void;
}) => (
  <button
    onClick={onClick}
    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white shadow-sm hover:shadow-md hover:bg-emerald-50 transition text-gray-700 font-medium"
  >
    {icon}
    {label}
  </button>
);

export default Nav;
