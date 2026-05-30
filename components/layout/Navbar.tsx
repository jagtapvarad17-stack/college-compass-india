'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import { useCompareContext } from '@/context/CompareContext';
import { Compass, Heart, BarChart3, LayoutDashboard, User, LogOut, Menu, X, ShieldAlert } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthContext();
  const { compareList } = useCompareContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const navLinks = [
    { href: '/colleges', label: 'Colleges', icon: Compass },
    { href: '/compare', label: 'Compare', icon: BarChart3, badge: compareList.length > 0 ? compareList.length : undefined },
  ];

  const authLinks = user
    ? [
        ...(user.role === 'ADMIN' ? [{ href: '/admin', label: 'Admin Panel', icon: ShieldAlert }] : []),
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/saved', label: 'Favorites', icon: Heart },
      ]
    : [];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/80 dark:border-slate-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2 text-[#4b41e1] font-display font-extrabold text-xl tracking-tight transition-transform hover:scale-[1.02]">
              <Compass className="h-6 w-6 animate-pulse" />
              <span>College<span className="text-[#131b2e] dark:text-white">Compass</span></span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[#4b41e1]/10 text-[#4b41e1] font-semibold'
                      : 'text-slate-600 hover:text-[#4b41e1] hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.label}</span>
                  {link.badge !== undefined && (
                    <span className="ml-1 px-1.5 py-0.5 text-xs font-bold bg-[#4b41e1] text-white rounded-full min-w-[18px] text-center">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            {user && (
              <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 mx-2" />
            )}

            {authLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[#4b41e1]/10 text-[#4b41e1] font-semibold'
                      : 'text-slate-600 hover:text-[#4b41e1] hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Desktop User profile/CTA */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-3 pl-3 border-l border-slate-200 dark:border-slate-800">
                <div className="flex flex-col text-right">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{user.name}</span>
                  <span className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-xl text-slate-500 hover:text-red-500 hover:bg-red-50 dark:text-slate-400 dark:hover:bg-red-950/20 transition-all duration-200"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-[#4b41e1] dark:text-slate-200 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-4.5 py-2 rounded-xl text-sm font-semibold text-white bg-[#4b41e1] hover:bg-[#382fcc] shadow-md shadow-[#4b41e1]/20 hover:shadow-lg hover:shadow-[#4b41e1]/30 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/50"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden animate-in slide-in-from-top-4 duration-200 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 px-3 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:text-[#4b41e1] hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Icon className="h-5 w-5" />
                  <span>{link.label}</span>
                  {link.badge !== undefined && (
                    <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-[#4b41e1] text-white rounded-full">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            {user && (
              <div className="my-2 border-t border-slate-100 dark:border-slate-800" />
            )}

            {authLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 px-3 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:text-[#4b41e1] hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Icon className="h-5 w-5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <div className="my-2 border-t border-slate-100 dark:border-slate-800" />

            {user ? (
              <div className="px-3 py-2">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-base font-semibold text-slate-800 dark:text-slate-100">{user.name}</span>
                    <span className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</span>
                  </div>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Log Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 px-3 py-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#4b41e1] hover:bg-[#382fcc] shadow-md shadow-[#4b41e1]/20 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
