
import React from 'react';

const ProfileScreen: React.FC = () => {
  return (
    <div className="pb-32 bg-background-dark min-h-screen text-white">
      <header className="flex items-center justify-between px-6 pt-12 pb-4 sticky top-0 z-20 bg-background-dark/80 backdrop-blur-md">
        <button className="flex size-10 items-center justify-center rounded-full bg-slate-800 text-slate-300">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <h1 className="text-lg font-bold">Profile</h1>
        <button className="flex size-10 items-center justify-center rounded-full bg-slate-800 text-slate-300">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      <section className="flex flex-col items-center px-6 pt-6 pb-8">
        <div className="relative mb-4">
          <div className="size-28 rounded-full border-4 border-primary/20 p-1">
            <div className="size-full rounded-full bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB76SzGI4a6Qo2XDY3hSTAHkfA1Tok-ygUxTiwkBIsroITO42uOqWxJcCopdG_MDdargVsApl2MIc98ov86n2mDFvpFc_HOCOumXviMWjKRO92yPUiBZ90BTnH-00Sm6MPYYMbYoyWYR7IAI8kmErXdIl3qW8zkR-Trv1wl-2TFcfP6alXc7vKDDdD-s7QYAGOkZZWAJ1aWtvFwUVw0CavnUfiN8iKLNWoxCRakTJtJVD1kVyDK6si858YQvuWPEm6UTdPvmjGVA7-B")'}}></div>
          </div>
          <div className="absolute bottom-1 right-1 size-8 bg-primary rounded-full border-4 border-background-dark flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-xs">edit</span>
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-1">Alex Rivera</h2>
        <p className="text-slate-400 text-sm mb-6">alex.rivera@example.com</p>
        <button className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-full transition-colors active:scale-95">
          Edit Profile
        </button>
      </section>

      <div className="px-6 space-y-6">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 px-1">Account Security</h3>
          <div className="bg-card-dark rounded-2xl overflow-hidden divide-y divide-slate-800">
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-800/50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <span className="material-symbols-outlined">lock</span>
                </div>
                <span className="text-[15px] font-medium">Change Password</span>
              </div>
              <span className="material-symbols-outlined text-slate-600 group-hover:translate-x-1 transition-transform">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-800/50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
                  <span className="material-symbols-outlined">fingerprint</span>
                </div>
                <span className="text-[15px] font-medium">Biometric ID</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-6 bg-primary rounded-full relative">
                  <div className="absolute right-1 top-1 size-4 bg-white rounded-full"></div>
                </div>
              </div>
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 px-1">Notifications</h3>
          <div className="bg-card-dark rounded-2xl overflow-hidden divide-y divide-slate-800">
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-800/50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                  <span className="material-symbols-outlined">notifications_active</span>
                </div>
                <span className="text-[15px] font-medium">Push Notifications</span>
              </div>
              <span className="material-symbols-outlined text-slate-600 group-hover:translate-x-1 transition-transform">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-800/50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-500">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <span className="text-[15px] font-medium">Email Marketing</span>
              </div>
              <span className="material-symbols-outlined text-slate-600 group-hover:translate-x-1 transition-transform">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="pt-4 pb-8">
          <button className="w-full flex items-center justify-center gap-3 p-4 bg-red-500/10 text-red-500 rounded-2xl font-bold hover:bg-red-500/20 transition-colors active:scale-[0.98]">
            <span className="material-symbols-outlined">logout</span>
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
