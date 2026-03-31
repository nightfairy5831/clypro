"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DashboardIcon,
  InboxIcon,
  ContactsIcon,
  AIAgentIcon,
  KnowledgeBaseIcon,
  AnalyticsIcon,
  SettingsIcon,
  LogoutIcon,
  BrainIcon,
  CloseIcon,
} from "./Icons";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: DashboardIcon },
  { href: "/inbox", label: "Conversas", icon: InboxIcon },
  { href: "/contacts", label: "Contatos", icon: ContactsIcon },
  { href: "/ai-agents", label: "Agentes IA", icon: AIAgentIcon },
  { href: "/knowledge-base", label: "Base de Conhecimento", icon: KnowledgeBaseIcon },
  { href: "/analytics", label: "Análises", icon: AnalyticsIcon },
  { href: "/settings", label: "Configurações", icon: SettingsIcon },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-primary-500 to-primary-800 text-white z-50 transition-transform duration-300 lg:translate-x-0 flex flex-col ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-accent-400 to-secondary-400 rounded-lg flex items-center justify-center">
              <BrainIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none">NexusCRM</h1>
              <p className="text-[10px] text-white/60 tracking-wider uppercase">IA Multicanal</p>
            </div>
          </Link>
          <button onClick={onClose} className="lg:hidden p-1 hover:bg-white/10 rounded">
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={isActive ? "sidebar-link-active" : "sidebar-link"}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 bg-accent-500 rounded-full flex items-center justify-center text-xs font-bold">
              EP
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Eduardo P.</p>
              <p className="text-[11px] text-white/50">Admin</p>
            </div>
          </div>
          <Link href="/" className="sidebar-link text-red-300 hover:text-red-200 hover:bg-red-500/10">
            <LogoutIcon className="w-5 h-5" />
            <span className="text-sm">Sair</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
