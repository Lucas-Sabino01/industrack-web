import { MoreHorizontal, Activity, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AssetCardProps {
  id: string;
  name: string;
  location: string;
  status: string;
  nextMaintenance: string;
  health: "normal" | "warning" | "critical";
  healthPercentage: number;
}

export function AssetCard({
  id,
  name,
  location,
  status,
  nextMaintenance,
  health,
  healthPercentage,
}: AssetCardProps) {
  const getHealthColor = (health: string) => {
    switch (health) {
      case "normal":
        return "text-success";
      case "warning":
        return "text-amber-500";
      case "critical":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };


  const getHealthBadge = (health: string) => {
    switch (health) {
      case "normal":
        return (
          <Badge className="bg-success/20 text-success hover:bg-success/30 border border-success/30">
            Saudável
          </Badge>
        );
      case "warning":
        return (
          <Badge className="bg-amber-500/20 text-warning text-amber-500 hover:bg-warning/30 border border-[#f59f0a33]">
            Atenção
          </Badge>
        );
      case "critical":
        return (
          <Badge className="bg-destructive/20 text-destructive hover:bg-destructive/30 border border-destructive/30">
            Crítico
          </Badge>
        );
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    if (status === "OPERACIONAL") {
      return (
        <Badge variant="outline" className="border-primary/30 text-primary">
          {status}
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="border-muted-foreground/30">
        {status}
      </Badge>
    );
  };

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 animate-fade-in">
      {/* Background gradient effect on hover */}
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-foreground">{name}</h3>
            <p className="text-sm text-muted-foreground">{id}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
              <DropdownMenuItem>Editar</DropdownMenuItem>
              <DropdownMenuItem>Histórico</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Desativar</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Health Indicator */}
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16">
            <svg className="h-16 w-16 -rotate-90 transform">
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
                className="text-muted"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 28}`}
                strokeDashoffset={`${2 * Math.PI * 28 * (1 - healthPercentage / 100)}`}
                className={`transition-all duration-500 ${getHealthColor(health)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-sm font-bold ${getHealthColor(health)}`}>
                {healthPercentage}%
              </span>
            </div>
          </div>
          <div className="flex-1 space-y-2">
            {getHealthBadge(health)}
            {getStatusBadge(status)}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3 border-t border-border pt-4">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Próxima manutenção:</span>
            <span className="font-medium text-foreground">{nextMaintenance}</span>
          </div>
        </div>

        {/* Quick Action */}
        <Button
          variant="outline"
          className="w-full hover:bg-primary/10 hover:text-primary bg-[#0f131a]! border-primary/30! cursor-pointer transition-all duration-200"
        >
          <Activity className="mr-2 h-4 w-4" />
          Ver Detalhes
        </Button>
      </div>
    </div>
  );
}
