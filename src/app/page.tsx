import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Wrench, AlertTriangle, FileText, Clock } from "lucide-react";
import { HealthScore } from "@/components/HealthScore";
import { RiskChart } from "@/components/RiskChart";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient overlay */}
      <div className="fixed inset-0 bg-linear-to-br from-background via-background to-primary/5 pointer-events-none" />
      
      <div className="container mx-auto p-6 space-y-8 relative z-10">
        {/* Page Header */}
        <div className="flex items-center justify-between animate-fade-in">
          <div>
            <h1 className="text-5xl font-bold bg-linear-to-r from-foreground via-primary to-accent bg-clip-text text-transparent mb-2">
              Painel Operacional
            </h1>
            <p className="text-muted-foreground text-lg">
              Monitoramento em tempo real • {new Date().toLocaleDateString('pt-BR', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <Button variant="secondary" className="gap-2 h-12 px-6 shadow-lg hover:shadow-xl transition-all">
            <FileText className="h-5 w-5" />
            Gerar Relatório
          </Button>
        </div>

        {/* Main Health Score Card */}
        <HealthScore />

        {/* Actionable Insights Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-semibold text-foreground">Ações Imediatas</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Atualizado há 2 minutos</span>
            </div>
          </div>
          
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Predictive Maintenance Card */}
            <Card className="border-primary/20 hover:border-primary/40 transition-all animate-fade-in">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Wrench className="h-5 w-5 text-primary" />
                      </div>
                      Manutenções Preditivas
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Próximas 48h • 3 tarefas de alta prioridade
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="font-mono">3</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50">
                      <TableHead className="text-muted-foreground">Ativo</TableHead>
                      <TableHead className="text-muted-foreground">Prioridade</TableHead>
                      <TableHead className="text-muted-foreground">Ação</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="border-border/50 hover:bg-muted/30 transition-colors">
                      <TableCell className="font-semibold font-mono">Prensa XPTO-1000</TableCell>
                      <TableCell>
                        <Badge variant="destructive" className="font-medium">Alta</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">Inspecionar rolamento</TableCell>
                    </TableRow>
                    <TableRow className="border-border/50 hover:bg-muted/30 transition-colors">
                      <TableCell className="font-semibold font-mono">Motor M-500</TableCell>
                      <TableCell>
                        <Badge variant="warning" className="font-medium bg-amber-500 hover:bg-[#23b1e9]">Média</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">Verificar vibração</TableCell>
                    </TableRow>
                    <TableRow className="border-border/50 hover:bg-muted/30 transition-colors">
                      <TableCell className="font-semibold font-mono">Esteira C-10</TableCell>
                      <TableCell>
                        <Badge variant="warning" className="font-medium bg-amber-500 hover:bg-[#23b1e9]">Média</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">Lubrificar corrente</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Critical Work Orders Card */}
            <Card className="border-destructive/20 hover:border-destructive/40 transition-all animate-fade-in">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <div className="p-2 rounded-lg bg-destructive/10">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                      </div>
                      Ordens Críticas
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Requerem atenção imediata da equipe
                    </CardDescription>
                  </div>
                  <Badge variant="destructive" className="font-mono animate-pulse">3</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 p-4 border-l-4 border-destructive bg-destructive/5 rounded-r-lg hover:bg-destructive/10 transition-colors">
                  <div className="flex items-start justify-between">
                    <p className="font-semibold text-foreground">Motor M-500 parado</p>
                    <Badge variant="outline" className="text-xs">Linha 2</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <p className="text-muted-foreground">Técnico: J. Silva</p>
                    <p className="text-destructive font-mono font-semibold">Aberta há 2h</p>
                  </div>
                </div>
                
                <div className="space-y-3 p-4 border-l-4 border-destructive bg-destructive/5 rounded-r-lg hover:bg-destructive/10 transition-colors">
                  <div className="flex items-start justify-between">
                    <p className="font-semibold text-foreground">Falha no sensor</p>
                    <Badge variant="outline" className="text-xs">Esteira C-10</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <p className="text-muted-foreground">Não atribuído</p>
                    <p className="text-destructive font-mono font-semibold">Aberta há 45m</p>
                  </div>
                </div>
                
                <div className="space-y-3 p-4 border-l-4 border-yellow-400 bg-yellow-400/5 rounded-r-lg hover:bg-yellow-400/10 transition-colors">
                  <div className="flex items-start justify-between">
                    <p className="font-semibold text-foreground">Vazamento hidráulico</p>
                    <Badge variant="outline" className="text-xs">Prensa H-200</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <p className="text-muted-foreground">Técnico: M. Santos</p>
                    <p className="text-yellow-400 font-mono font-semibold">Aberta há 5h</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* At-Risk Assets Chart */}
        <RiskChart />
      </div>
    </div>
  );
};

export default Dashboard;