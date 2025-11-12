"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, TrendingUp, Zap, AlertTriangle, ShieldAlert } from "lucide-react";

export const HealthScore = () => {
  // Lógica para o ícone e cor reativos
  const healthScore = 91;
  const getHealthStatus = (score: number) => {
    if (score < 60) {
      return {
        status: 'critical',
        icon: ShieldAlert,
        colorClass: 'text-destructive',
        bgClass: 'bg-destructive/10',
        animationClass: 'animate-blink',
        glowClass: 'shadow-lg shadow-destructive/20',
      };
    }
    if (score < 85) {
      return {
        status: 'warning',
        icon: AlertTriangle,
        colorClass: 'text-warning',
        bgClass: 'bg-warning/10',
        animationClass: 'animate-blink',
        glowClass: 'shadow-lg shadow-warning/20',
      };
    }
    return {
      status: 'good',
      icon: Activity,
      colorClass: 'text-success',
      bgClass: 'bg-success/10',
      animationClass: 'animate-blink',
      glowClass: 'shadow-lg shadow-success/20',
    };
  };

  const { icon: HealthIcon, colorClass, bgClass, animationClass, glowClass } = getHealthStatus(healthScore);

  // Lógica de cores para o badge "Operacional"
  const getBadgeVariant = (score: number): "success" | "warning" | "destructive" => {
    if (score < 60) return 'destructive';
    if (score < 85) return 'warning';
    return 'success';
  }
  const badgeVariant = getBadgeVariant(healthScore);

  // Lógica de cores para o KPI de Eficiência
  const efficiency = 94;
  const getEfficiencyColor = (value: number) => {
    if (value < 40) {
      return "text-destructive";
    }
    if (value < 85) {
      return "text-warning";
    }
    return "text-success";
  };
  const efficiencyColorClass = getEfficiencyColor(efficiency);

  return (
    <Card className="gradient-border overflow-hidden relative animate-fade-in p-0 pt-6">
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      
      <CardHeader className="relative z-10">
        <CardTitle className="text-2xl flex items-center gap-3">
          <div className={`p-2 rounded-lg ${bgClass} ${animationClass} ${glowClass}`}>
            <HealthIcon className={`h-6 w-6 ${colorClass} animate-pulse`} />
          </div>
          <span className="bg-linear-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
            Saúde Geral da Planta
          </span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6 relative z-10">
        <div className="flex items-center gap-6">
          <div className="flex items-baseline gap-3">
            <span className="text-8xl font-bold [text-shadow:0_0_20px_var(--primary)] bg-linear-to-br from-primary via-primary to-accent bg-clip-text text-transparent font-mono">
              {healthScore}
            </span>
            <span className="text-4xl font-light text-muted-foreground">%</span>
          </div>
          
          <div className="flex flex-col gap-3">
            <Badge variant={badgeVariant} className="px-4 py-1.5 text-sm badgeofoperational">
              Operacional
            </Badge>
            <div className="flex items-center gap-2 text-green-300 text-sm font-medium">
              <TrendingUp className="h-4 w-4" />
              <span>+3% vs. última semana</span>
            </div>
          </div>
        </div>

        {/* Mini stats grid */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Ativos Online</p>
            <p className="text-2xl font-bold font-mono text-foreground">42</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Alertas</p>
            <p className="text-2xl font-bold font-mono text-yellow-400">3</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Eficiência</p>
            <p className={`text-2xl font-bold font-mono text-success ${efficiencyColorClass}`}>{efficiency}%</p>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="relative z-10 p-0">
        <div className="flex w-full items-center gap-2 border-t border-border/50 bg-muted/30 p-4 text-sm text-muted-foreground">
          <Zap className="h-4 w-4 text-primary" />
          <span>Calculado em tempo real via sensores IoT e algoritmos preditivos</span>
        </div>
      </CardFooter>
    </Card>
  );
};