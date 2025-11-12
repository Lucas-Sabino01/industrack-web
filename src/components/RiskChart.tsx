"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
  { name: "Prensa XPTO-1000", risk: 87, status: "critical" },
  { name: "Motor M-500", risk: 76, status: "high" },
  { name: "Esteira C-10", risk: 65, status: "medium" },
  { name: "Bomba B-200", risk: 54, status: "medium" },
  { name: "Compressor K-50", risk: 43, status: "low" },
];

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string }; value: number }> }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="font-semibold text-foreground">{payload[0].payload.name}</p>
        <p className="text-sm text-muted-foreground">
          Risco: <span className="font-mono font-bold text-foreground">{payload[0].value}%</span>
        </p>
      </div>
    );
  }
  return null;
};

export const RiskChart = () => {
  const [chartColors, setChartColors] = useState({
    critical: "",
    high: "",
    medium: "",
    low: "",
    muted: "",
    border: "",
    foreground: "",
    mutedForeground: "",
  });

  useEffect(() => {
    requestAnimationFrame(() => {
      const getCssVarValue = (variable: string) => {
        return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
      };
      setChartColors({
        critical: getCssVarValue("--destructive"),
        high: getCssVarValue("--warning"),
        medium: getCssVarValue("--primary"),
        low: getCssVarValue("--success"),
        muted: getCssVarValue("--muted"),
        border: getCssVarValue("--border"),
        foreground: getCssVarValue("--foreground"),
        mutedForeground: getCssVarValue("--muted-foreground"),
      });
    });
  }, []);

  const getColor = (status: string) => {
    switch (status) {
      case "critical": return chartColors.critical;
      case "high": return chartColors.high;
      case "medium": return chartColors.medium;
      case "low": return chartColors.low;
      default: return chartColors.muted;
    }
  };

  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <CardTitle className="text-2xl">Ativos com Maior Risco de Falha</CardTitle>
        <CardDescription>
          Análise preditiva baseada em histórico de manutenção, vibrações e temperatura
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.border} opacity={0.3} />
            <XAxis 
              type="number" 
              domain={[0, 100]} 
              stroke={chartColors.mutedForeground}
              tick={{ fill: chartColors.mutedForeground, fontSize: 12 }}
            />
            <YAxis 
              type="category" 
              dataKey="name" 
              width={150}
              stroke={chartColors.mutedForeground}
              tick={{ fill: chartColors.foreground, fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: chartColors.muted, opacity: 0.1 }} />
            <Bar dataKey="risk" radius={[0, 8, 8, 0]} isAnimationActive={true} animationDuration={800}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.status)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        
        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: chartColors.critical }} />
            <span className="text-muted-foreground">Crítico (80-100%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: chartColors.high }} />
            <span className="text-muted-foreground">Alto (60-79%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: chartColors.medium }} />
            <span className="text-muted-foreground">Médio (40-59%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: chartColors.low }} />
            <span className="text-muted-foreground">Baixo (0-39%)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};