"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BrainIcon, ShieldIcon, GlobeIcon } from "@/components/Icons";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80"
            alt="Office"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20 text-white">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-accent-400 to-secondary-400 rounded-xl flex items-center justify-center">
              <BrainIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">NexusCRM</h1>
              <p className="text-xs text-white/60 tracking-widest uppercase">IA Multicanal</p>
            </div>
          </div>
          <h2 className="text-4xl xl:text-5xl font-bold leading-tight mb-6">
            Atendimento Inteligente em{" "}
            <span className="text-secondary-300">Todos os Canais</span>
          </h2>
          <p className="text-lg text-white/70 mb-10 max-w-md">
            Centralize WhatsApp, Instagram, Facebook e Web Chat em uma única plataforma com roteamento inteligente por IA.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <BrainIcon className="w-5 h-5 text-secondary-300" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Roteamento por IA</h3>
                <p className="text-xs text-white/50">Direcione conversas automaticamente ao setor certo</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <GlobeIcon className="w-5 h-5 text-secondary-300" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Multicanal Integrado</h3>
                <p className="text-xs text-white/50">Todos os canais em uma única interface</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <ShieldIcon className="w-5 h-5 text-secondary-300" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Seguro e Escalável</h3>
                <p className="text-xs text-white/50">Arquitetura robusta para crescer com seu negócio</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
              <BrainIcon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gradient">NexusCRM</h1>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-1">Bem-vindo de volta</h2>
          <p className="text-gray-500 text-sm mb-8">Acesse sua conta para gerenciar atendimentos</p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Digite sua senha"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500" />
                Lembrar de mim
              </label>
              <a href="#" className="text-sm text-primary-500 hover:text-primary-600 font-medium">
                Esqueceu a senha?
              </a>
            </div>

            <button type="submit" className="btn-gradient w-full text-center">
              Entrar
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Não tem uma conta?{" "}
              <a href="#" className="text-primary-500 hover:text-primary-600 font-medium">
                Solicitar acesso
              </a>
            </p>
          </div>

          <p className="text-center text-xs text-gray-400 mt-12">&copy; 2026 NexusCRM. Todos os direitos reservados.</p>
        </div>
      </div>
    </div>
  );
}
