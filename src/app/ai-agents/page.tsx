"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  BrainIcon,
  CheckIcon,
  ClockIcon,
  InboxIcon,
  SettingsIcon,
  PlusIcon,
  ChartLineIcon,
  EditIcon,
} from "@/components/Icons";
import { aiAgents } from "@/data/mockData";

function StatCard({ label, value, icon: Icon }: { label: string; value: string | number; icon: React.FC<{ className?: string }> }) {
  return (
    <div className="bg-white/60 rounded-lg p-3 text-center">
      <Icon className="w-5 h-5 text-white/80 mx-auto mb-1" />
      <p className="text-lg font-bold text-white">{value}</p>
      <p className="text-[10px] text-white/60">{label}</p>
    </div>
  );
}

export default function AIAgentsPage() {
  const [selectedAgent, setSelectedAgent] = useState(aiAgents[0]);

  const activeCount = aiAgents.filter((a) => a.status === "active").length;
  const totalMessages = aiAgents.reduce((sum, a) => sum + a.messagesHandled, 0);
  const avgResolution = Math.round(
    aiAgents.filter((a) => a.resolutionRate > 0).reduce((sum, a) => sum + a.resolutionRate, 0) /
      aiAgents.filter((a) => a.resolutionRate > 0).length
  );

  return (
    <DashboardLayout title="Agentes IA" subtitle="Gerencie seus agentes virtuais por setor">
      {/* Overview Banner */}
      <div className="bg-gradient-dark rounded-xl p-6 mb-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <BrainIcon className="w-7 h-7 text-accent-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Central de IA</h2>
              <p className="text-sm text-white/50">Roteamento inteligente e agentes virtuais</p>
            </div>
          </div>
          <button className="btn-gradient-accent flex items-center gap-2 text-sm">
            <PlusIcon className="w-4 h-4" />
            Novo Agente
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Agentes Ativos" value={activeCount} icon={BrainIcon} />
          <StatCard label="Mensagens Hoje" value={totalMessages.toLocaleString()} icon={InboxIcon} />
          <StatCard label="Taxa Resolução" value={`${avgResolution}%`} icon={CheckIcon} />
          <StatCard label="Tempo Resposta" value="< 1s" icon={ClockIcon} />
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {aiAgents.map((agent) => (
            <div
              key={agent.id}
              onClick={() => setSelectedAgent(agent)}
              className={`card cursor-pointer ${
                selectedAgent.id === agent.id ? "ring-2 ring-primary-500/30 border-primary-200" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      agent.status === "active"
                        ? "bg-gradient-accent"
                        : agent.status === "paused"
                        ? "bg-amber-100"
                        : "bg-gray-100"
                    }`}
                  >
                    <BrainIcon
                      className={`w-5 h-5 ${
                        agent.status === "active"
                          ? "text-white"
                          : agent.status === "paused"
                          ? "text-amber-600"
                          : "text-gray-400"
                      }`}
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{agent.name}</h3>
                    <p className="text-xs text-gray-500">{agent.department}</p>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-medium px-2.5 py-1 rounded-full ${
                    agent.status === "active"
                      ? "bg-green-100 text-green-700"
                      : agent.status === "paused"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {agent.status === "active" ? "Ativo" : agent.status === "paused" ? "Pausado" : "Treinando"}
                </span>
              </div>

              <p className="text-xs text-gray-500 mb-4">{agent.description}</p>

              <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900">{agent.messagesHandled.toLocaleString()}</p>
                  <p className="text-[10px] text-gray-400">Mensagens</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-green-600">{agent.resolutionRate}%</p>
                  <p className="text-[10px] text-gray-400">Resolução</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900">{agent.avgResponseTime}</p>
                  <p className="text-[10px] text-gray-400">Resposta</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Agent Detail */}
        <div className="space-y-4">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Detalhes do Agente</h3>
              <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <EditIcon className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center mx-auto mb-3">
                <BrainIcon className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-sm font-semibold text-gray-900">{selectedAgent.name}</h4>
              <p className="text-xs text-gray-500">{selectedAgent.department}</p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">Status</span>
                <span
                  className={`font-medium ${
                    selectedAgent.status === "active"
                      ? "text-green-600"
                      : selectedAgent.status === "paused"
                      ? "text-amber-600"
                      : "text-blue-600"
                  }`}
                >
                  {selectedAgent.status === "active" ? "Ativo" : selectedAgent.status === "paused" ? "Pausado" : "Treinando"}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">Idioma</span>
                <span className="font-medium text-gray-800">{selectedAgent.language}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">Mensagens</span>
                <span className="font-medium text-gray-800">{selectedAgent.messagesHandled.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">Resolução</span>
                <span className="font-medium text-green-600">{selectedAgent.resolutionRate}%</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">Tempo Resposta</span>
                <span className="font-medium text-gray-800">{selectedAgent.avgResponseTime}</span>
              </div>
            </div>
          </div>

          {/* AI Routing Config */}
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <SettingsIcon className="w-4 h-4 text-gray-500" />
              <h3 className="font-semibold text-gray-900 text-sm">Roteamento IA</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Auto-resposta</span>
                <div className="w-9 h-5 bg-green-500 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Transferência automática</span>
                <div className="w-9 h-5 bg-green-500 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Análise de sentimento</span>
                <div className="w-9 h-5 bg-green-500 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Modo aprendizado</span>
                <div className="w-9 h-5 bg-gray-300 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute left-0.5 top-0.5 shadow-sm" />
                </div>
              </div>
            </div>
          </div>

          {/* Performance */}
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <ChartLineIcon className="w-4 h-4 text-gray-500" />
              <h3 className="font-semibold text-gray-900 text-sm">Performance 7d</h3>
            </div>
            <div className="flex items-end gap-1 h-20">
              {[65, 72, 68, 80, 85, 78, 82].map((val, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                  <div
                    className="w-full bg-gradient-to-t from-accent-500 to-secondary-400 rounded-t-sm"
                    style={{ height: `${val}%` }}
                  />
                  <span className="text-[8px] text-gray-400">
                    {["S", "T", "Q", "Q", "S", "S", "D"][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
