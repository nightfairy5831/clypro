"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  WhatsAppIcon,
  InstagramIcon,
  FacebookIcon,
  WebChatIcon,
  SendIcon,
  SearchIcon,
  FilterIcon,
  BrainIcon,
  ChevronRightIcon,
  PlusIcon,
  TagIcon,
  PhoneIcon,
  EmailIcon,
} from "@/components/Icons";
import { conversations, Conversation, Message } from "@/data/mockData";

const channelIcons: Record<string, React.FC<{ className?: string }>> = {
  whatsapp: WhatsAppIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  webchat: WebChatIcon,
};

const channelColors: Record<string, string> = {
  whatsapp: "text-green-500 bg-green-50",
  instagram: "text-pink-500 bg-pink-50",
  facebook: "text-blue-500 bg-blue-50",
  webchat: "text-purple-500 bg-purple-50",
};

const channelLabels: Record<string, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  facebook: "Facebook",
  webchat: "Web Chat",
};

function ConversationItem({
  conv,
  isSelected,
  onClick,
}: {
  conv: Conversation;
  isSelected: boolean;
  onClick: () => void;
}) {
  const ChannelIcon = channelIcons[conv.channel];
  const colorClass = channelColors[conv.channel];

  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
        isSelected ? "bg-primary-50/50 border-l-2 border-l-primary-500" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="relative flex-shrink-0">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-200 to-accent-200 rounded-full flex items-center justify-center text-xs font-semibold text-primary-700">
            {conv.contactAvatar}
          </div>
          <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center ${colorClass}`}>
            <ChannelIcon className="w-2.5 h-2.5" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-900 truncate">{conv.contactName}</span>
            <span className="text-[10px] text-gray-400 flex-shrink-0 ml-2">{conv.timestamp}</span>
          </div>
          <p className="text-xs text-gray-500 truncate mt-0.5">{conv.lastMessage}</p>
          <div className="flex items-center gap-2 mt-1">
            <span
              className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full ${
                conv.status === "active"
                  ? "bg-green-100 text-green-700"
                  : conv.status === "waiting"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {conv.status === "active" ? "Ativo" : conv.status === "waiting" ? "Aguardando" : "Resolvido"}
            </span>
            <span className="text-[9px] text-gray-400">{conv.department}</span>
          </div>
        </div>
        {conv.unread > 0 && (
          <span className="w-5 h-5 bg-primary-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center flex-shrink-0">
            {conv.unread}
          </span>
        )}
      </div>
    </button>
  );
}

function MessageBubble({ msg }: { msg: Message }) {
  const isCustomer = msg.sender === "customer";
  const isAI = msg.sender === "ai";

  return (
    <div className={`flex ${isCustomer ? "justify-start" : "justify-end"} mb-3`}>
      <div
        className={`max-w-[75%] sm:max-w-[65%] px-4 py-2.5 rounded-2xl ${
          isCustomer
            ? "bg-white border border-gray-200 rounded-bl-md"
            : isAI
            ? "bg-gradient-to-r from-accent-500/10 to-secondary-500/10 border border-accent-200 rounded-br-md"
            : "bg-gradient-primary text-white rounded-br-md"
        }`}
      >
        <div className="flex items-center gap-1.5 mb-1">
          {isAI && <BrainIcon className="w-3 h-3 text-accent-500" />}
          <span
            className={`text-[10px] font-semibold ${
              isCustomer ? "text-gray-500" : isAI ? "text-accent-600" : "text-white/70"
            }`}
          >
            {msg.senderName}
          </span>
          <span
            className={`text-[9px] ${
              isCustomer ? "text-gray-400" : isAI ? "text-accent-400" : "text-white/50"
            }`}
          >
            {msg.timestamp}
          </span>
        </div>
        <p className={`text-sm ${isCustomer ? "text-gray-800" : isAI ? "text-gray-700" : "text-white"}`}>
          {msg.content}
        </p>
      </div>
    </div>
  );
}

export default function InboxPage() {
  const [selectedConv, setSelectedConv] = useState<Conversation>(conversations[0]);
  const [messageInput, setMessageInput] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [showDetail, setShowDetail] = useState(false);

  const filteredConversations =
    activeFilter === "all"
      ? conversations
      : conversations.filter((c) => c.channel === activeFilter);

  const filters = [
    { key: "all", label: "Todos" },
    { key: "whatsapp", label: "WhatsApp" },
    { key: "instagram", label: "Instagram" },
    { key: "facebook", label: "Facebook" },
    { key: "webchat", label: "Web Chat" },
  ];

  return (
    <DashboardLayout title="Conversas" subtitle="Inbox unificado de todos os canais">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden" style={{ height: "calc(100vh - 10rem)" }}>
        <div className="flex h-full">
          {/* Conversation List */}
          <div className="w-full sm:w-80 lg:w-96 border-r border-gray-200 flex flex-col flex-shrink-0">
            {/* Search & Filters */}
            <div className="p-3 border-b border-gray-100">
              <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 mb-3">
                <SearchIcon className="w-4 h-4 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Buscar conversas..."
                  className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
                />
                <FilterIcon className="w-4 h-4 text-gray-400 ml-2" />
              </div>
              <div className="flex gap-1 overflow-x-auto pb-1">
                {filters.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setActiveFilter(f.key)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                      activeFilter === f.key
                        ? "bg-primary-500 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.map((conv) => (
                <ConversationItem
                  key={conv.id}
                  conv={conv}
                  isSelected={selectedConv.id === conv.id}
                  onClick={() => setSelectedConv(conv)}
                />
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="hidden sm:flex flex-1 flex-col">
            {/* Chat Header */}
            <div className="h-16 px-4 border-b border-gray-200 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-primary-200 to-accent-200 rounded-full flex items-center justify-center text-xs font-semibold text-primary-700">
                  {selectedConv.contactAvatar}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{selectedConv.contactName}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] flex items-center gap-1 ${channelColors[selectedConv.channel].split(" ")[0]}`}>
                      {channelLabels[selectedConv.channel]}
                    </span>
                    <span className="text-[10px] text-gray-400">|</span>
                    <span className="text-[10px] text-gray-400">{selectedConv.department}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-medium px-2 py-1 rounded-full ${
                    selectedConv.status === "active"
                      ? "bg-green-100 text-green-700"
                      : selectedConv.status === "waiting"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {selectedConv.status === "active" ? "Ativo" : selectedConv.status === "waiting" ? "Aguardando" : "Resolvido"}
                </span>
                <button
                  onClick={() => setShowDetail(!showDetail)}
                  className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronRightIcon className={`w-4 h-4 text-gray-400 transition-transform ${showDetail ? "rotate-180" : ""}`} />
                </button>
              </div>
            </div>

            <div className="flex flex-1 overflow-hidden">
              {/* Messages */}
              <div className="flex-1 flex flex-col">
                <div className="flex-1 overflow-y-auto p-4 bg-gray-50/50">
                  <div className="text-center mb-4">
                    <span className="text-[10px] text-gray-400 bg-white px-3 py-1 rounded-full border border-gray-100">
                      Hoje
                    </span>
                  </div>
                  {selectedConv.messages.map((msg) => (
                    <MessageBubble key={msg.id} msg={msg} />
                  ))}
                </div>

                {/* Input Area */}
                <div className="p-3 border-t border-gray-200 bg-white">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <PlusIcon className="w-5 h-5 text-gray-400" />
                    </button>
                    <input
                      type="text"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      placeholder="Digite sua mensagem..."
                      className="flex-1 px-4 py-2.5 bg-gray-100 rounded-lg text-sm text-gray-700 placeholder-gray-400 outline-none focus:bg-gray-50 focus:ring-1 focus:ring-primary-500/20"
                    />
                    <button className="p-2.5 bg-gradient-primary rounded-lg text-white hover:shadow-md transition-all">
                      <SendIcon className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3 mt-2 px-2">
                    <button className="text-[10px] text-gray-400 hover:text-primary-500 flex items-center gap-1 transition-colors">
                      <BrainIcon className="w-3 h-3" /> Sugerir resposta IA
                    </button>
                    <button className="text-[10px] text-gray-400 hover:text-primary-500 flex items-center gap-1 transition-colors">
                      <TagIcon className="w-3 h-3" /> Adicionar nota
                    </button>
                  </div>
                </div>
              </div>

              {/* Contact Detail Panel */}
              {showDetail && (
                <div className="hidden lg:block w-64 border-l border-gray-200 bg-white p-4 overflow-y-auto">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Informações do Contato</h4>
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-200 to-accent-200 rounded-full flex items-center justify-center text-lg font-bold text-primary-700 mx-auto mb-2">
                      {selectedConv.contactAvatar}
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedConv.contactName}</p>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="flex items-center gap-2 text-gray-600">
                      <EmailIcon className="w-3.5 h-3.5 text-gray-400" />
                      <span>{selectedConv.contactName.toLowerCase().replace(" ", ".")}@email.com</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <PhoneIcon className="w-3.5 h-3.5 text-gray-400" />
                      <span>+55 11 9XXXX-XXXX</span>
                    </div>
                  </div>

                  <hr className="my-4" />

                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Atendimento</h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Agente</span>
                      <span className="font-medium text-gray-800">{selectedConv.assignedAgent}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Setor</span>
                      <span className="font-medium text-gray-800">{selectedConv.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Canal</span>
                      <span className="font-medium text-gray-800">{channelLabels[selectedConv.channel]}</span>
                    </div>
                  </div>

                  <hr className="my-4" />

                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Análise IA</h4>
                  <div className="bg-accent-50 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-2">
                      <BrainIcon className="w-3.5 h-3.5 text-accent-500" />
                      <span className="text-[10px] font-semibold text-accent-700">Sentimento</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-accent-100 rounded-full h-1.5">
                        <div className="w-3/4 h-full bg-accent-500 rounded-full" />
                      </div>
                      <span className="text-[10px] font-medium text-accent-600">Neutro</span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <span className="text-[10px] font-semibold text-gray-500">Tags</span>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      <span className="text-[9px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">Pedido</span>
                      <span className="text-[9px] px-2 py-0.5 bg-green-100 text-green-700 rounded-full">Recorrente</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
