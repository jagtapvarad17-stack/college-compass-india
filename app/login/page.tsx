'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import { Mail, Lock, ShieldAlert, ArrowRight, Loader2, Info } from 'lucide-react';

function LoginPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';

  const { login } = useAuthContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Login failed. Please check credentials.');
      }

      // Update state
      login(data.user);
      router.push(callbackUrl);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFillDemo = (type: 'student' | 'admin') => {
    if (type === 'student') {
      setEmail('student@collegecompass.com');
      setPassword('student123');
    } else {
      setEmail('admin@collegecompass.com');
      setPassword('admin123');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-body">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-8 shadow-2xl shadow-[#131b2e]/5 space-y-6">
        
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-800 dark:text-slate-100">
            Welcome Back
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Sign in to save colleges and compare options
          </p>
        </div>

        {/* Demo Credentials Alert Box */}
        <div className="p-4 bg-[#4b41e1]/5 dark:bg-[#4b41e1]/10 border border-[#4b41e1]/20 rounded-2xl space-y-2">
          <div className="flex items-center space-x-1.5 text-[#4b41e1] font-bold text-xs">
            <Info className="h-4 w-4" />
            <span>QUICK TESTING: DEMO ACCOUNTS</span>
          </div>
          
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleFillDemo('student')}
              className="p-2 border border-[#4b41e1]/20 hover:border-[#4b41e1] bg-white dark:bg-slate-950 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-left flex flex-col justify-between"
            >
              <span className="font-bold text-slate-700 dark:text-slate-350">Student Role</span>
              <span className="text-[10px] text-slate-400 mt-1">student@collegecompass.com / student123</span>
            </button>
            
            <button
              onClick={() => handleFillDemo('admin')}
              className="p-2 border border-[#4b41e1]/20 hover:border-[#4b41e1] bg-white dark:bg-slate-950 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-left flex flex-col justify-between"
            >
              <span className="font-bold text-slate-700 dark:text-slate-350">Admin Role</span>
              <span className="text-[10px] text-slate-400 mt-1">admin@collegecompass.com / admin123</span>
            </button>
          </div>
        </div>

        {/* Error box */}
        {error && (
          <div className="p-3.5 bg-red-50 dark:bg-red-950/20 border border-red-200/55 dark:border-red-900/50 rounded-xl flex items-center space-x-2 text-red-650 dark:text-red-400 text-xs font-semibold animate-shake">
            <ShieldAlert className="h-4.5 w-4.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-450 uppercase tracking-wider block">Email Address</label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3 text-slate-400 h-4.5 w-4.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@collegecompass.com"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-[#4b41e1] focus:ring-1 focus:ring-[#4b41e1] text-slate-850 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-450 uppercase tracking-wider block">Password</label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3 text-slate-400 h-4.5 w-4.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-[#4b41e1] focus:ring-1 focus:ring-[#4b41e1] text-slate-850 dark:text-slate-100"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-[#4b41e1] hover:bg-[#382fcc] disabled:bg-slate-400 text-white rounded-xl font-bold text-sm shadow-md shadow-[#4b41e1]/20 hover:shadow-lg transition-all flex items-center justify-center space-x-1.5 cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4.5 w-4.5 animate-spin" />
                <span>Logging In...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
          New to CollegeCompass?{' '}
          <Link href="/register" className="text-[#4b41e1] hover:underline font-semibold">
            Create an Account
          </Link>
        </div>

      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex-grow flex items-center justify-center py-24">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-10 w-10 animate-spin text-[#4b41e1]" />
          <p className="text-sm font-semibold text-slate-500">Loading sign-in portal...</p>
        </div>
      </div>
    }>
      <LoginPageInner />
    </Suspense>
  );
}
