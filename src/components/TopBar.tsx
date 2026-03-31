"use client";

import React from "react";
import { SearchIcon, BellIcon, MenuIcon } from "./Icons";

interface TopBarProps {
  onMenuClick: () => void;
  title: string;
  subtitle?: string;
}

export default function TopBar({ onMenuClick, title, subtitle }: TopBarProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <MenuIcon className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2 w-64">
          <SearchIcon className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Buscar conversas, contatos..."
            className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
          />
        </div>
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <BellIcon className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white text-xs font-bold ml-1">
          EP
        </div>
      </div>
    </header>
  );
}
