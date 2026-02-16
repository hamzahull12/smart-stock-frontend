import React from 'react';
import { Lock, User, LogIn, ShieldCheck, Sparkles, UserPlus } from 'lucide-react';
import Link from 'next/link'; // Import Link untuk navigasi antar page

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="relative inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4 shadow-[0_0_30px_rgba(37,99,235,0.4)]">
            <ShieldCheck className="text-white w-9 h-9" />
            <Sparkles className="absolute -top-2 -right-2 text-yellow-400 w-5 h-5" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">SmartStock</h1>
          <p className="text-zinc-500 text-sm mt-2 font-medium">Sistem Inventori Masa Depan</p>
        </div>

        {/* Form Card */}
        <div className="bg-zinc-900/50 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-10 border border-white/5">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">Sign In</h2>
            <p className="text-zinc-500 text-sm mt-1">Kelola stok barang dengan mudah.</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Username</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input
                  type="text"
                  placeholder="admin_gudang"
                  className="w-full pl-12 pr-4 py-4 bg-zinc-950 border border-zinc-800 rounded-2xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all text-white placeholder:text-zinc-700"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-zinc-950 border border-zinc-800 rounded-2xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all text-white placeholder:text-zinc-700"
                />
              </div>
            </div>

            <button
              type="button"
              className="w-full mt-4 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-[0_10px_20px_rgba(37,99,235,0.2)] transition-all active:scale-[0.98] flex items-center justify-center gap-3 group"
            >
              <span>Masuk ke Sistem</span>
              <LogIn size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Navigasi ke Register */}
          <div className="mt-8 pt-8 border-t border-zinc-800/50 text-center">
            <p className="text-zinc-500 text-sm">
              Belum punya akun admin?{' '}
              <Link 
                href="/register" 
                className="text-blue-500 font-bold hover:text-blue-400 transition-colors inline-flex items-center gap-1 group"
              >
                Daftar Sekarang
                <UserPlus size={16} className="group-hover:scale-110 transition-transform" />
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center mt-10 text-zinc-700 text-[10px] uppercase tracking-[0.4em]">
          &copy; 2026 SmartStock System
        </p>
      </div>
    </div>
  );
}