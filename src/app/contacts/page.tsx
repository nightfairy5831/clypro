"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  SearchIcon,
  PlusIcon,
  EmailIcon,
  PhoneIcon,
  TagIcon,
  ChevronDownIcon,
  InboxIcon,
} from "@/components/Icons";
import { contacts } from "@/data/mockData";

export default function ContactsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredContacts = contacts.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardLayout title="Contatos" subtitle={`${contacts.length} contatos cadastrados`}>
      {/* Top Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center bg-white border border-gray-200 rounded-lg px-3 py-2 flex-1 sm:w-80">
            <SearchIcon className="w-4 h-4 text-gray-400 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nome, email ou empresa..."
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
            />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none bg-white border border-gray-200 rounded-lg px-3 py-2 pr-8 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            >
              <option value="all">Todos</option>
              <option value="active">Ativos</option>
              <option value="inactive">Inativos</option>
            </select>
            <ChevronDownIcon className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
        <button className="btn-gradient flex items-center gap-2 text-sm">
          <PlusIcon className="w-4 h-4" />
          Novo Contato
        </button>
      </div>

      {/* Contacts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredContacts.map((contact) => (
          <div key={contact.id} className="card group cursor-pointer hover:border-primary-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-gradient-to-br from-primary-200 to-accent-200 rounded-full flex items-center justify-center text-sm font-bold text-primary-700">
                  {contact.avatar}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {contact.name}
                  </h3>
                  <p className="text-xs text-gray-500">{contact.company}</p>
                </div>
              </div>
              <span
                className={`w-2.5 h-2.5 rounded-full mt-1 ${
                  contact.status === "active" ? "bg-green-500" : "bg-gray-300"
                }`}
              />
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <EmailIcon className="w-3.5 h-3.5 text-gray-400" />
                <span className="truncate">{contact.email}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <PhoneIcon className="w-3.5 h-3.5 text-gray-400" />
                <span>{contact.phone}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 mb-3 flex-wrap">
              {contact.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] font-medium px-2 py-0.5 bg-primary-50 text-primary-600 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <InboxIcon className="w-3 h-3" /> {contact.totalConversations}
                </span>
                <span className="flex items-center gap-1">
                  <TagIcon className="w-3 h-3" /> {contact.channel}
                </span>
              </div>
              <span className="text-[10px] text-gray-400">{contact.lastContact}</span>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
