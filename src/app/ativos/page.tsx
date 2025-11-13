"use client";

import { useState } from "react";
import { Search, Plus, Filter, Package, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AssetCard } from "@/components/AssetCard";
import { StatCard } from "@/components/StatCard";

const mockAssets = [
  {
    id: "#1001",
    name: "Prensa Hidráulica XPTO",
    location: "Setor A - Linha 1",
    status: "OPERACIONAL",
    nextMaintenance: "15/12/2025",
    health: "normal" as const,
    healthPercentage: 92,
  },
  {
    id: "#1002",
    name: "Torno CNC Automático",
    location: "Setor B - Linha 3",
    status: "EM MANUTENÇÃO",
    nextMaintenance: "20/11/2025",
    health: "warning" as const,
    healthPercentage: 68,
  },
  {
    id: "#1003",
    name: "Compressor Industrial",
    location: "Setor C - Utilidades",
    status: "CRÍTICO",
    nextMaintenance: "URGENTE",
    health: "critical" as const,
    healthPercentage: 34,
  },
  {
    id: "#1004",
    name: "Empilhadeira Elétrica",
    location: "Setor D - Logística",
    status: "OPERACIONAL",
    nextMaintenance: "10/01/2026",
    health: "normal" as const,
    healthPercentage: 88,
  },
  {
    id: "#1005",
    name: "Ponte Rolante 5T",
    location: "Setor A - Linha 2",
    status: "OPERACIONAL",
    nextMaintenance: "05/12/2025",
    health: "warning" as const,
    healthPercentage: 71,
  },
  {
    id: "#1006",
    name: "Caldeira Industrial",
    location: "Setor C - Utilidades",
    status: "OPERACIONAL",
    nextMaintenance: "18/11/2025",
    health: "normal" as const,
    healthPercentage: 95,
  },
];

const Ativos = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const filteredAssets = mockAssets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter =
      selectedFilter === "all" ||
      (selectedFilter === "operational" && asset.status === "OPERACIONAL") ||
      (selectedFilter === "maintenance" && asset.status === "EM MANUTENÇÃO") ||
      (selectedFilter === "critical" && asset.health === "critical");

    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: mockAssets.length,
    operational: mockAssets.filter((a) => a.status === "OPERACIONAL").length,
    critical: mockAssets.filter((a) => a.health === "critical").length,
    avgHealth: Math.round(
      mockAssets.reduce((acc, a) => acc + a.healthPercentage, 0) / mockAssets.length
    ),
  };

  return (
      <>
          <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-xl">
            <div className="flex items-center justify-between px-8 py-4">
                <div className="flex items-center gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Gestão de Ativos</h1>
                  <p className="text-sm text-muted-foreground">
                    Monitore e gerencie todos os seus equipamentos
                  </p>
                </div>
              </div>
              <Button className="gradient-primary glow-primary gap-2 border-none cursor-pointer transition-all duration-200 hover:scale-105">
                <Plus className="h-4 w-4" />
                Adicionar Ativo
              </Button>
            </div>
          </header>

          <main className="space-y-8 p-8">
            {/* Stats Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 animate-fade-in">
              <StatCard
                title="Total de Ativos"
                value={stats.total}
                icon={Package}
                trend={{ value: 8, isPositive: true }}
              />
              <StatCard
                title="Operacionais"
                value={stats.operational}
                subtitle={`${Math.round((stats.operational / stats.total) * 100)}% do total`}
                icon={CheckCircle2}
              />
              <StatCard
                title="Críticos"
                value={stats.critical}
                subtitle="Requer atenção imediata"
                icon={AlertCircle}
              />
              <StatCard
                title="Saúde Média"
                value={`${stats.avgHealth}%`}
                icon={TrendingUp}
                trend={{ value: 5, isPositive: true }}
              />
            </div>

            {/* Filters and Search */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant={selectedFilter === "all" ? "default" : "outline"}
                  className="cursor-pointer px-4 py-2 transition-colors"
                  onClick={() => setSelectedFilter("all")}
                >
                  Todos
                </Badge>
                <Badge
                  variant={selectedFilter === "operational" ? "default" : "outline"}
                  className="cursor-pointer px-4 py-2 transition-colors"
                  onClick={() => setSelectedFilter("operational")}
                >
                  Operacionais
                </Badge>
                <Badge
                  variant={selectedFilter === "maintenance" ? "default" : "outline"}
                  className="cursor-pointer px-4 py-2 transition-colors"
                  onClick={() => setSelectedFilter("maintenance")}
                >
                  Em Manutenção
                </Badge>
                <Badge
                  variant={selectedFilter === "critical" ? "default" : "outline"}
                  className="cursor-pointer px-4 py-2 transition-colors"
                  onClick={() => setSelectedFilter("critical")}
                >
                  Críticos
                </Badge>
              </div>
              <div className="flex gap-2">
                <div className="relative flex-1 sm:w-80">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nome ou localização..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Assets Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAssets.map((asset, index) => (
                <div key={asset.id} style={{ animationDelay: `${index * 50}ms` }}>
                  <AssetCard {...asset} />
                </div>
              ))}
            </div>

            {filteredAssets.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Package className="mb-4 h-16 w-16 text-muted-foreground opacity-50" />
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  Nenhum ativo encontrado
                </h3>
                <p className="text-sm text-muted-foreground">
                  Tente ajustar os filtros ou o termo de busca
                </p>
              </div>
            )}
          </main>
      </>
  );
};

export default Ativos;