"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  SearchIcon,
  KnowledgeBaseIcon,
  PlusIcon,
  StarIcon,
  ClockIcon,
  UserIcon,
  ChevronRightIcon,
} from "@/components/Icons";
import { kbArticles } from "@/data/mockData";

const categories = [
  { name: "Todos", count: kbArticles.length },
  { name: "Pedidos", count: kbArticles.filter((a) => a.category === "Pedidos").length },
  { name: "Devoluções", count: kbArticles.filter((a) => a.category === "Devoluções").length },
  { name: "Pagamentos", count: kbArticles.filter((a) => a.category === "Pagamentos").length },
  { name: "Conta", count: kbArticles.filter((a) => a.category === "Conta").length },
  { name: "Integrações", count: kbArticles.filter((a) => a.category === "Integrações").length },
  { name: "IA", count: kbArticles.filter((a) => a.category === "IA").length },
  { name: "Atendimento", count: kbArticles.filter((a) => a.category === "Atendimento").length },
  { name: "SLA", count: kbArticles.filter((a) => a.category === "SLA").length },
];

const categoryColors: Record<string, string> = {
  Pedidos: "bg-blue-100 text-blue-700",
  Devoluções: "bg-red-100 text-red-700",
  Pagamentos: "bg-green-100 text-green-700",
  Conta: "bg-purple-100 text-purple-700",
  Integrações: "bg-orange-100 text-orange-700",
  IA: "bg-violet-100 text-violet-700",
  Atendimento: "bg-cyan-100 text-cyan-700",
  SLA: "bg-amber-100 text-amber-700",
};

export default function KnowledgeBasePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedArticle, setSelectedArticle] = useState(kbArticles[0]);

  const filteredArticles = kbArticles.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "Todos" || a.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout title="Base de Conhecimento" subtitle={`${kbArticles.length} artigos disponíveis`}>
      {/* Search Header */}
      <div className="bg-gradient-hero rounded-xl p-6 lg:p-8 mb-6">
        <div className="text-center max-w-xl mx-auto">
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <KnowledgeBaseIcon className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl lg:text-2xl font-bold text-white mb-2">Central de Conhecimento</h2>
          <p className="text-sm text-white/60 mb-5">Encontre respostas, guias e documentação para suporte</p>
          <div className="flex items-center bg-white rounded-lg px-4 py-3 max-w-lg mx-auto">
            <SearchIcon className="w-5 h-5 text-gray-400 mr-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar artigos, guias, tutoriais..."
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Categories */}
        <div className="lg:col-span-1">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 text-sm">Categorias</h3>
              <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                <PlusIcon className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                    activeCategory === cat.name
                      ? "bg-primary-50 text-primary-700 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      activeCategory === cat.name ? "bg-primary-100 text-primary-700" : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="card mt-4">
            <h3 className="font-semibold text-gray-900 text-sm mb-3">Estatísticas</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Total de artigos</span>
                <span className="font-semibold text-gray-800">{kbArticles.length}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Visualizações total</span>
                <span className="font-semibold text-gray-800">
                  {kbArticles.reduce((s, a) => s + a.views, 0).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Taxa de utilidade</span>
                <span className="font-semibold text-green-600">
                  {Math.round(
                    (kbArticles.reduce((s, a) => s + a.helpful, 0) / kbArticles.reduce((s, a) => s + a.views, 0)) * 100
                  )}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Articles List */}
        <div className="lg:col-span-3 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-500">{filteredArticles.length} artigos encontrados</p>
            <button className="btn-gradient-accent flex items-center gap-2 text-xs py-2">
              <PlusIcon className="w-3.5 h-3.5" />
              Novo Artigo
            </button>
          </div>

          {filteredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className={`card cursor-pointer group ${
                selectedArticle.id === article.id ? "ring-2 ring-primary-500/20 border-primary-200" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${categoryColors[article.category]}`}>
                      {article.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-1">
                    {article.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2">{article.content}</p>
                  <div className="flex items-center gap-4 mt-3 text-[10px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <UserIcon className="w-3 h-3" /> {article.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <ClockIcon className="w-3 h-3" /> {article.lastUpdated}
                    </span>
                    <span className="flex items-center gap-1">
                      <KnowledgeBaseIcon className="w-3 h-3" /> {article.views.toLocaleString()} views
                    </span>
                    <span className="flex items-center gap-1">
                      <StarIcon className="w-3 h-3" /> {article.helpful.toLocaleString()} útil
                    </span>
                  </div>
                </div>
                <ChevronRightIcon className="w-4 h-4 text-gray-300 group-hover:text-primary-500 transition-colors mt-2 flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
