"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  InboxIcon,
  CheckIcon,
  ClockIcon,
  StarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  WhatsAppIcon,
  InstagramIcon,
  FacebookIcon,
  WebChatIcon,
  CalendarIcon,
  ChartLineIcon,
  TeamIcon,
} from "@/components/Icons";
import { dashboardStats, teamMembers } from "@/data/mockData";

function MetricCard({
  label,
  value,
  change,
  positive,
  icon: Icon,
  color,
}: {
  label: string;
  value: string | number;
  change: string;
  positive: boolean;
  icon: React.FC<{ className?: string }>;
  color: string;
}) {
  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-9 h-9 ${color} rounded-lg flex items-center justify-center`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <span className="text-xs text-gray-500 font-medium">{label}</span>
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <div className="flex items-center gap-1 mt-1">
        {positive ? (
          <ArrowUpIcon className="w-3 h-3 text-green-500" />
        ) : (
          <ArrowDownIcon className="w-3 h-3 text-red-500" />
        )}
        <span className={`text-xs font-medium ${positive ? "text-green-600" : "text-red-600"}`}>{change}</span>
        <span className="text-xs text-gray-400">vs período anterior</span>
      </div>
    </div>
  );
}

const channelData = [
  { name: "WhatsApp", icon: WhatsAppIcon, color: "#25D366", iconClass: "text-green-500", conversations: 524, resolved: 489, satisfaction: 4.8, avgTime: "1.5min" },
  { name: "Instagram", icon: InstagramIcon, color: "#E1306C", iconClass: "text-pink-500", conversations: 350, resolved: 310, satisfaction: 4.6, avgTime: "2.1min" },
  { name: "Facebook", icon: FacebookIcon, color: "#1877F2", iconClass: "text-blue-500", conversations: 225, resolved: 205, satisfaction: 4.5, avgTime: "2.4min" },
  { name: "Web Chat", icon: WebChatIcon, color: "#7C3AED", iconClass: "text-purple-500", conversations: 149, resolved: 140, satisfaction: 4.7, avgTime: "1.2min" },
];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("7d");

  return (
    <DashboardLayout title="Análises" subtitle="Relatórios de desempenho e métricas">
      {/* Period Filter */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-500">Período:</span>
          {["24h", "7d", "30d", "90d"].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                period === p ? "bg-primary-500 text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricCard
          label="Total Conversas"
          value="1,248"
          change="+18%"
          positive={true}
          icon={InboxIcon}
          color="bg-gradient-primary"
        />
        <MetricCard
          label="Taxa de Resolução"
          value="94.2%"
          change="+2.1%"
          positive={true}
          icon={CheckIcon}
          color="bg-gradient-to-br from-green-500 to-emerald-600"
        />
        <MetricCard
          label="Tempo Médio Resposta"
          value="1.8min"
          change="-15%"
          positive={true}
          icon={ClockIcon}
          color="bg-gradient-accent"
        />
        <MetricCard
          label="CSAT Médio"
          value="4.7/5.0"
          change="+0.3"
          positive={true}
          icon={StarIcon}
          color="bg-gradient-to-br from-amber-500 to-orange-600"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Conversations Over Time */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ChartLineIcon className="w-4 h-4 text-gray-500" />
              <h3 className="font-semibold text-gray-900">Conversas por Dia</h3>
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-primary-500 rounded-sm" /> Recebidas
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-green-500 rounded-sm" /> Resolvidas
              </span>
            </div>
          </div>
          <div className="flex items-end gap-2 h-44">
            {dashboardStats.weeklyTrend.map((d, i) => {
              const maxVal = 250;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex gap-0.5 items-end">
                    <div
                      className="flex-1 bg-primary-500/20 rounded-t-sm transition-all"
                      style={{ height: `${(d.conversations / maxVal) * 160}px` }}
                    />
                    <div
                      className="flex-1 bg-green-500/50 rounded-t-sm transition-all"
                      style={{ height: `${(d.resolved / maxVal) * 160}px` }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-400">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hourly Distribution */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ClockIcon className="w-4 h-4 text-gray-500" />
              <h3 className="font-semibold text-gray-900">Distribuição por Hora</h3>
            </div>
            <span className="text-xs text-gray-400">Hoje</span>
          </div>
          <div className="flex items-end gap-1 h-44">
            {dashboardStats.hourlyActivity.map((h, i) => {
              const maxCount = 65;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full bg-gradient-to-t from-accent-500 to-secondary-400 rounded-t-sm min-h-[2px] transition-all"
                    style={{ height: `${(h.count / maxCount) * 160}px` }}
                  />
                  <span className="text-[8px] text-gray-400">{h.hour}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Channel Performance */}
      <div className="card mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Desempenho por Canal</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-500 uppercase tracking-wide border-b border-gray-100">
                <th className="pb-3 font-medium">Canal</th>
                <th className="pb-3 font-medium text-center">Conversas</th>
                <th className="pb-3 font-medium text-center">Resolvidas</th>
                <th className="pb-3 font-medium text-center">Taxa Resolução</th>
                <th className="pb-3 font-medium text-center">CSAT</th>
                <th className="pb-3 font-medium text-center">Tempo Médio</th>
                <th className="pb-3 font-medium">Distribuição</th>
              </tr>
            </thead>
            <tbody>
              {channelData.map((ch) => {
                const rate = Math.round((ch.resolved / ch.conversations) * 100);
                const total = channelData.reduce((s, c) => s + c.conversations, 0);
                const pct = Math.round((ch.conversations / total) * 100);
                return (
                  <tr key={ch.name} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <ch.icon className={`w-4 h-4 ${ch.iconClass}`} />
                        <span className="text-sm font-medium text-gray-800">{ch.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-center text-sm text-gray-700">{ch.conversations}</td>
                    <td className="py-3 text-center text-sm text-gray-700">{ch.resolved}</td>
                    <td className="py-3 text-center">
                      <span className="text-sm font-semibold text-green-600">{rate}%</span>
                    </td>
                    <td className="py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <StarIcon className="w-3 h-3 text-amber-400" />
                        <span className="text-sm text-gray-700">{ch.satisfaction}</span>
                      </div>
                    </td>
                    <td className="py-3 text-center text-sm text-gray-700">{ch.avgTime}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${pct}%`, backgroundColor: ch.color }}
                          />
                        </div>
                        <span className="text-xs text-gray-500 w-8">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Team Performance */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TeamIcon className="w-4 h-4 text-gray-500" />
            <h3 className="font-semibold text-gray-900">Desempenho da Equipe</h3>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-500 uppercase tracking-wide border-b border-gray-100">
                <th className="pb-3 font-medium">Agente</th>
                <th className="pb-3 font-medium">Setor</th>
                <th className="pb-3 font-medium text-center">Ativas</th>
                <th className="pb-3 font-medium text-center">Resolvidas</th>
                <th className="pb-3 font-medium text-center">Tempo Médio</th>
                <th className="pb-3 font-medium text-center">CSAT</th>
                <th className="pb-3 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member) => (
                <tr key={member.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary-200 to-accent-200 rounded-full flex items-center justify-center text-xs font-semibold text-primary-700">
                        {member.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{member.name}</p>
                        <p className="text-[10px] text-gray-400">{member.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-xs text-gray-600">{member.department}</td>
                  <td className="py-3 text-center text-sm text-gray-700">{member.activeConversations}</td>
                  <td className="py-3 text-center text-sm font-medium text-gray-800">{member.resolvedToday}</td>
                  <td className="py-3 text-center text-sm text-gray-700">{member.avgResponseTime}</td>
                  <td className="py-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <StarIcon className="w-3 h-3 text-amber-400" />
                      <span className="text-sm text-gray-700">{member.satisfaction}</span>
                    </div>
                  </td>
                  <td className="py-3 text-center">
                    <span
                      className={`text-[10px] font-medium px-2 py-1 rounded-full ${
                        member.status === "online"
                          ? "bg-green-100 text-green-700"
                          : member.status === "away"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {member.status === "online" ? "Online" : member.status === "away" ? "Ausente" : "Offline"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
