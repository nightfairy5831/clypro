"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  SettingsIcon,
  UserIcon,
  BellIcon,
  ShieldIcon,
  GlobeIcon,
  BrainIcon,
  TeamIcon,
  WhatsAppIcon,
  InstagramIcon,
  FacebookIcon,
  WebChatIcon,
  CheckIcon,
  LinkIcon,
} from "@/components/Icons";

const tabs = [
  { id: "general", label: "Geral", icon: SettingsIcon },
  { id: "channels", label: "Canais", icon: GlobeIcon },
  { id: "ai", label: "IA & Automação", icon: BrainIcon },
  { id: "team", label: "Equipe", icon: TeamIcon },
  { id: "notifications", label: "Notificações", icon: BellIcon },
  { id: "security", label: "Segurança", icon: ShieldIcon },
];

function ToggleSwitch({ enabled, label, description }: { enabled: boolean; label: string; description: string }) {
  const [isOn, setIsOn] = useState(enabled);
  return (
    <div className="flex items-start justify-between py-3">
      <div>
        <p className="text-sm font-medium text-gray-800">{label}</p>
        <p className="text-xs text-gray-500 mt-0.5">{description}</p>
      </div>
      <button
        onClick={() => setIsOn(!isOn)}
        className={`w-10 h-5.5 rounded-full relative flex-shrink-0 ml-4 transition-colors ${
          isOn ? "bg-green-500" : "bg-gray-300"
        }`}
        style={{ width: "40px", height: "22px" }}
      >
        <div
          className={`w-4.5 h-4.5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all ${
            isOn ? "right-0.5" : "left-0.5"
          }`}
          style={{ width: "18px", height: "18px" }}
        />
      </button>
    </div>
  );
}

function ChannelCard({
  icon: Icon,
  name,
  connected,
  iconClass,
  bgClass,
  description,
}: {
  icon: React.FC<{ className?: string }>;
  name: string;
  connected: boolean;
  iconClass: string;
  bgClass: string;
  description: string;
}) {
  return (
    <div className="card">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${bgClass}`}>
            <Icon className={`w-5 h-5 ${iconClass}`} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">{name}</h4>
            <p className="text-[10px] text-gray-500">{description}</p>
          </div>
        </div>
        <span
          className={`text-[10px] font-medium px-2 py-1 rounded-full ${
            connected ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
          }`}
        >
          {connected ? "Conectado" : "Desconectado"}
        </span>
      </div>
      <button
        className={`w-full py-2 rounded-lg text-xs font-medium transition-colors ${
          connected
            ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
            : "bg-primary-50 text-primary-600 hover:bg-primary-100"
        }`}
      >
        {connected ? "Configurar" : "Conectar"}
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <DashboardLayout title="Configurações" subtitle="Gerencie as configurações do sistema">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabs */}
        <div className="lg:col-span-1">
          <div className="card">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    activeTab === tab.id
                      ? "bg-primary-50 text-primary-700 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? "text-primary-500" : "text-gray-400"}`} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === "general" && (
            <div className="space-y-4">
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4">Informações da Empresa</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Nome da Empresa</label>
                    <input
                      type="text"
                      defaultValue="NexusCRM"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Email Principal</label>
                    <input
                      type="email"
                      defaultValue="admin@nexuscrm.com"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Telefone</label>
                    <input
                      type="tel"
                      defaultValue="+55 11 98765-4321"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Fuso Horário</label>
                    <select className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none">
                      <option>America/Sao_Paulo (GMT-3)</option>
                      <option>America/Manaus (GMT-4)</option>
                      <option>America/Recife (GMT-3)</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Descrição</label>
                  <textarea
                    defaultValue="Plataforma de CRM com IA para atendimento multicanal integrado."
                    rows={3}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none resize-none"
                  />
                </div>
                <div className="flex justify-end mt-4">
                  <button className="btn-gradient text-sm">Salvar Alterações</button>
                </div>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4">Horário de Atendimento</h3>
                <div className="space-y-2">
                  {["Segunda a Sexta", "Sábado", "Domingo"].map((day, i) => (
                    <div key={day} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <span className="text-sm text-gray-700">{day}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-800 font-medium">
                          {i === 0 ? "08:00 - 18:00" : i === 1 ? "09:00 - 13:00" : "Fechado"}
                        </span>
                        {i < 2 && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-100 text-green-700">Ativo</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "channels" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ChannelCard
                  icon={WhatsAppIcon}
                  name="WhatsApp Business"
                  connected={true}
                  iconClass="text-green-600"
                  bgClass="bg-green-50"
                  description="API oficial do WhatsApp Business"
                />
                <ChannelCard
                  icon={InstagramIcon}
                  name="Instagram Direct"
                  connected={true}
                  iconClass="text-pink-600"
                  bgClass="bg-pink-50"
                  description="Mensagens do Instagram via Graph API"
                />
                <ChannelCard
                  icon={FacebookIcon}
                  name="Facebook Messenger"
                  connected={true}
                  iconClass="text-blue-600"
                  bgClass="bg-blue-50"
                  description="Messenger via Facebook Graph API"
                />
                <ChannelCard
                  icon={WebChatIcon}
                  name="Web Chat"
                  connected={true}
                  iconClass="text-purple-600"
                  bgClass="bg-purple-50"
                  description="Widget de chat para seu site"
                />
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4">Integrações Disponíveis</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { name: "Telegram", status: "Em breve" },
                    { name: "Email (SMTP)", status: "Em breve" },
                    { name: "SMS (Twilio)", status: "Em breve" },
                  ].map((int) => (
                    <div key={int.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <LinkIcon className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{int.name}</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">{int.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "ai" && (
            <div className="space-y-4">
              <div className="card">
                <div className="flex items-center gap-2 mb-4">
                  <BrainIcon className="w-5 h-5 text-accent-500" />
                  <h3 className="font-semibold text-gray-900">Configurações de IA</h3>
                </div>
                <div className="divide-y divide-gray-100">
                  <ToggleSwitch
                    enabled={true}
                    label="Auto-resposta por IA"
                    description="IA responde automaticamente mensagens iniciais dos clientes"
                  />
                  <ToggleSwitch
                    enabled={true}
                    label="Roteamento inteligente"
                    description="IA analisa a mensagem e direciona ao setor mais apropriado"
                  />
                  <ToggleSwitch
                    enabled={true}
                    label="Análise de sentimento"
                    description="IA analisa o sentimento das mensagens para priorização"
                  />
                  <ToggleSwitch
                    enabled={true}
                    label="Sugestão de respostas"
                    description="IA sugere respostas para os agentes baseado no contexto"
                  />
                  <ToggleSwitch
                    enabled={false}
                    label="Resolução automática"
                    description="IA resolve dúvidas automaticamente sem encaminhar para agente"
                  />
                  <ToggleSwitch
                    enabled={true}
                    label="Classificação de tickets"
                    description="IA classifica e prioriza tickets automaticamente"
                  />
                </div>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4">Modelo de IA</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Modelo</label>
                    <select className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none">
                      <option>Claude 4.5 Sonnet (Recomendado)</option>
                      <option>Claude 4.6 Opus</option>
                      <option>GPT-4o</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Temperatura</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      defaultValue="30"
                      className="w-full accent-primary-500"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400">
                      <span>Preciso</span>
                      <span>Criativo</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Instruções do Sistema</label>
                    <textarea
                      rows={4}
                      defaultValue="Você é um assistente de atendimento ao cliente amigável e profissional. Responda em português brasileiro. Seja conciso e útil. Quando não souber a resposta, direcione para um agente humano."
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none resize-none"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-4">
                  <button className="btn-gradient text-sm">Salvar Configurações</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "team" && (
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Membros da Equipe</h3>
                <button className="btn-gradient-accent flex items-center gap-2 text-xs py-2">
                  <UserIcon className="w-3.5 h-3.5" />
                  Convidar
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { name: "Eduardo P.", email: "eduardo@nexuscrm.com", role: "Admin" },
                  { name: "Ana Costa", email: "ana@nexuscrm.com", role: "Atendente Senior" },
                  { name: "Carlos Mendes", email: "carlos@nexuscrm.com", role: "Especialista" },
                  { name: "Fernanda Lima", email: "fernanda@nexuscrm.com", role: "Atendente" },
                  { name: "Ricardo Oliveira", email: "ricardo@nexuscrm.com", role: "Vendas" },
                ].map((user) => (
                  <div key={user.name} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gradient-to-br from-primary-200 to-accent-200 rounded-full flex items-center justify-center text-xs font-semibold text-primary-700">
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{user.name}</p>
                        <p className="text-[10px] text-gray-400">{user.email}</p>
                      </div>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-primary-50 text-primary-600 font-medium">
                      {user.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">Preferências de Notificação</h3>
              <div className="divide-y divide-gray-100">
                <ToggleSwitch enabled={true} label="Nova conversa" description="Receber notificação quando uma nova conversa for iniciada" />
                <ToggleSwitch enabled={true} label="Menção em conversa" description="Receber notificação quando for mencionado em uma conversa" />
                <ToggleSwitch enabled={true} label="Transferência de conversa" description="Receber notificação quando uma conversa for transferida para você" />
                <ToggleSwitch enabled={false} label="Resumo diário" description="Receber um resumo diário das atividades por email" />
                <ToggleSwitch enabled={true} label="Alerta de SLA" description="Receber alerta quando um SLA estiver próximo de expirar" />
                <ToggleSwitch enabled={false} label="Som de notificação" description="Reproduzir som ao receber novas notificações" />
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-4">
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4">Segurança da Conta</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Senha Atual</label>
                    <input
                      type="password"
                      placeholder="Digite sua senha atual"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Nova Senha</label>
                      <input
                        type="password"
                        placeholder="Digite a nova senha"
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Confirmar Senha</label>
                      <input
                        type="password"
                        placeholder="Confirme a nova senha"
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button className="btn-gradient text-sm">Alterar Senha</button>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4">Autenticação de Dois Fatores</h3>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckIcon className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-green-800">2FA Ativado</p>
                      <p className="text-xs text-green-600">Sua conta está protegida com autenticação de dois fatores</p>
                    </div>
                  </div>
                  <button className="text-xs text-green-700 font-medium hover:underline">Gerenciar</button>
                </div>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4">Sessões Ativas</h3>
                <div className="space-y-3">
                  {[
                    { device: "Chrome - MacOS", location: "São Paulo, BR", current: true },
                    { device: "Safari - iPhone", location: "São Paulo, BR", current: false },
                  ].map((session) => (
                    <div key={session.device} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <div>
                        <p className="text-sm text-gray-800">{session.device}</p>
                        <p className="text-[10px] text-gray-400">{session.location}</p>
                      </div>
                      {session.current ? (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-100 text-green-700">Sessão atual</span>
                      ) : (
                        <button className="text-xs text-red-500 font-medium hover:underline">Encerrar</button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
