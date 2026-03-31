"use client";

import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  InboxIcon,
  CheckIcon,
  ClockIcon,
  StarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  BrainIcon,
  ContactsIcon,
  WhatsAppIcon,
  InstagramIcon,
  FacebookIcon,
  WebChatIcon,
  RouteIcon,
} from "@/components/Icons";
import { dashboardStats, conversations } from "@/data/mockData";

function KPICard({
  title,
  value,
  change,
  positive,
  icon: Icon,
  gradient,
}: {
  title: string;
  value: string | number;
  change: string;
  positive: boolean;
  icon: React.FC<{ className?: string }>;
  gradient: string;
}) {
  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <div className="flex items-center gap-1 mt-2">
            {positive ? (
              <ArrowUpIcon className="w-3.5 h-3.5 text-green-500" />
            ) : (
              <ArrowDownIcon className="w-3.5 h-3.5 text-red-500" />
            )}
            <span className={`text-xs font-medium ${positive ? "text-green-600" : "text-red-600"}`}>
              {change}
            </span>
            <span className="text-xs text-gray-400">vs ontem</span>
          </div>
        </div>
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${gradient}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
    </div>
  );
}

function ChannelBar({ channel, percentage, count, color }: { channel: string; percentage: number; count: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-gray-600 w-20 flex-shrink-0">{channel}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs font-medium text-gray-700 w-12 text-right">{count}</span>
      <span className="text-xs text-gray-400 w-8 text-right">{percentage}%</span>
    </div>
  );
}

function ActivityChart() {
  const maxCount = Math.max(...dashboardStats.hourlyActivity.map((h) => h.count));
  return (
    <div className="flex items-end gap-1.5 h-32">
      {dashboardStats.hourlyActivity.map((h, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full bg-gradient-to-t from-primary-500 to-secondary-400 rounded-t-sm transition-all duration-500 min-h-[2px]"
            style={{ height: `${(h.count / maxCount) * 100}%` }}
          />
          <span className="text-[9px] text-gray-400">{h.hour}</span>
        </div>
      ))}
    </div>
  );
}

function WeeklyChart() {
  const maxVal = Math.max(...dashboardStats.weeklyTrend.map((d) => d.conversations));
  return (
    <div className="flex items-end gap-3 h-32">
      {dashboardStats.weeklyTrend.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full flex gap-0.5">
            <div
              className="flex-1 bg-primary-500/20 rounded-t-sm"
              style={{ height: `${(d.conversations / maxVal) * 120}px` }}
            />
            <div
              className="flex-1 bg-green-500/60 rounded-t-sm"
              style={{ height: `${(d.resolved / maxVal) * 120}px` }}
            />
          </div>
          <span className="text-[10px] text-gray-400">{d.day}</span>
        </div>
      ))}
    </div>
  );
}

const channelIcons: Record<string, React.FC<{ className?: string }>> = {
  whatsapp: WhatsAppIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  webchat: WebChatIcon,
};

const channelColors: Record<string, string> = {
  whatsapp: "text-green-500",
  instagram: "text-pink-500",
  facebook: "text-blue-500",
  webchat: "text-purple-500",
};

export default function DashboardPage() {
  const recentConversations = conversations.slice(0, 5);

  return (
    <DashboardLayout title="Dashboard" subtitle="Visão geral do atendimento">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard
          title="Conversas Ativas"
          value={dashboardStats.activeConversations}
          change="+12%"
          positive={true}
          icon={InboxIcon}
          gradient="bg-gradient-primary"
        />
        <KPICard
          title="Resolvidas Hoje"
          value={dashboardStats.resolvedToday}
          change="+8%"
          positive={true}
          icon={CheckIcon}
          gradient="bg-gradient-accent"
        />
        <KPICard
          title="Tempo Médio"
          value={dashboardStats.avgResponseTime}
          change="-15%"
          positive={true}
          icon={ClockIcon}
          gradient="bg-gradient-to-br from-green-500 to-emerald-600"
        />
        <KPICard
          title="Satisfação"
          value={`${dashboardStats.customerSatisfaction}/5.0`}
          change="+3%"
          positive={true}
          icon={StarIcon}
          gradient="bg-gradient-to-br from-amber-500 to-orange-600"
        />
      </div>

      {/* Second Row - AI + Contacts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard
          title="Resolução IA"
          value={`${dashboardStats.aiResolutionRate}%`}
          change="+5%"
          positive={true}
          icon={BrainIcon}
          gradient="bg-gradient-to-br from-violet-500 to-purple-600"
        />
        <KPICard
          title="Total Contatos"
          value={dashboardStats.totalContacts.toLocaleString()}
          change="+23"
          positive={true}
          icon={ContactsIcon}
          gradient="bg-gradient-to-br from-sky-500 to-blue-600"
        />
        <KPICard
          title="Total Conversas"
          value={dashboardStats.totalConversations.toLocaleString()}
          change="+18%"
          positive={true}
          icon={RouteIcon}
          gradient="bg-gradient-to-br from-teal-500 to-cyan-600"
        />
        <KPICard
          title="Novos Hoje"
          value={dashboardStats.newContactsToday}
          change="-2"
          positive={false}
          icon={ContactsIcon}
          gradient="bg-gradient-to-br from-rose-500 to-pink-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Hourly Activity */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Atividade por Hora</h3>
            <span className="text-xs text-gray-400">Hoje</span>
          </div>
          <ActivityChart />
        </div>

        {/* Channel Distribution */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">Distribuição por Canal</h3>
          <div className="space-y-3">
            {dashboardStats.channelDistribution.map((ch) => (
              <ChannelBar key={ch.channel} {...ch} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Weekly Trend */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Tendência Semanal</h3>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-primary-500/30 rounded-sm" /> Recebidas
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-green-500/60 rounded-sm" /> Resolvidas
              </span>
            </div>
          </div>
          <WeeklyChart />
        </div>

        {/* Department Performance */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">Desempenho por Setor</h3>
          <div className="space-y-3">
            {dashboardStats.departmentPerformance.map((dept) => (
              <div key={dept.department} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-800">{dept.department}</p>
                  <p className="text-xs text-gray-400">{dept.conversations} conversas</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-green-600">
                    {Math.round((dept.resolved / dept.conversations) * 100)}%
                  </p>
                  <div className="flex items-center gap-0.5">
                    <StarIcon className="w-3 h-3 text-amber-400" />
                    <span className="text-xs text-gray-500">{dept.satisfaction}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">Atividade Recente</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {dashboardStats.recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0">
                <div
                  className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                    activity.type === "resolved"
                      ? "bg-green-500"
                      : activity.type === "new"
                      ? "bg-blue-500"
                      : activity.type === "ai"
                      ? "bg-purple-500"
                      : "bg-amber-500"
                  }`}
                />
                <div>
                  <p className="text-xs text-gray-700">{activity.message}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Conversations */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Conversas Recentes</h3>
          <a href="/inbox" className="text-xs text-primary-500 hover:text-primary-600 font-medium">
            Ver todas
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-500 uppercase tracking-wide border-b border-gray-100">
                <th className="pb-3 font-medium">Contato</th>
                <th className="pb-3 font-medium">Canal</th>
                <th className="pb-3 font-medium hidden sm:table-cell">Última Mensagem</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium hidden md:table-cell">Agente</th>
                <th className="pb-3 font-medium">Tempo</th>
              </tr>
            </thead>
            <tbody>
              {recentConversations.map((conv) => {
                const ChannelIcon = channelIcons[conv.channel];
                return (
                  <tr key={conv.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary-200 to-accent-200 rounded-full flex items-center justify-center text-xs font-semibold text-primary-700">
                          {conv.contactAvatar}
                        </div>
                        <span className="text-sm font-medium text-gray-800">{conv.contactName}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <ChannelIcon className={`w-4 h-4 ${channelColors[conv.channel]}`} />
                    </td>
                    <td className="py-3 hidden sm:table-cell">
                      <p className="text-xs text-gray-500 truncate max-w-[200px]">{conv.lastMessage}</p>
                    </td>
                    <td className="py-3">
                      <span
                        className={`text-[10px] font-medium px-2 py-1 rounded-full ${
                          conv.status === "active"
                            ? "bg-green-100 text-green-700"
                            : conv.status === "waiting"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {conv.status === "active" ? "Ativo" : conv.status === "waiting" ? "Aguardando" : "Resolvido"}
                      </span>
                    </td>
                    <td className="py-3 hidden md:table-cell">
                      <span className="text-xs text-gray-500">{conv.assignedAgent}</span>
                    </td>
                    <td className="py-3">
                      <span className="text-xs text-gray-400">{conv.timestamp}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
