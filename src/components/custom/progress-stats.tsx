"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp,
  TrendingDown,
  Calendar,
  Dumbbell,
  Target,
  Award,
  Flame,
  Activity
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

interface ProgressStatsProps {
  workoutPlan: any;
}

export function ProgressStats({ workoutPlan }: ProgressStatsProps) {
  // Dados simulados de progresso
  const progressData = {
    weeklyProgress: [
      { week: 1, volume: 2400, workouts: 3 },
      { week: 2, volume: 2650, workouts: 4 },
      { week: 3, volume: 2800, workouts: 4 },
      { week: 4, volume: 3100, workouts: 4 },
    ],
    personalRecords: [
      { exercise: "Supino Reto", previous: "60kg", current: "65kg", improvement: "+8.3%" },
      { exercise: "Agachamento", previous: "80kg", current: "90kg", improvement: "+12.5%" },
      { exercise: "Levantamento Terra", previous: "100kg", current: "110kg", improvement: "+10%" },
    ],
    bodyMetrics: {
      weight: { start: 75, current: 73.5, change: -1.5 },
      bodyFat: { start: 18, current: 16.5, change: -1.5 },
    },
    achievements: [
      { name: "Primeira Semana", icon: "🎯", unlocked: true },
      { name: "10 Treinos", icon: "💪", unlocked: true },
      { name: "Sequência de 7 dias", icon: "🔥", unlocked: false },
      { name: "Novo Recorde", icon: "🏆", unlocked: true },
    ]
  };

  return (
    <div className="space-y-4">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              Progresso Semanal
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {progressData.weeklyProgress.map((week) => (
              <div key={week.week} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Semana {week.week}</span>
                  <span className="text-white font-semibold">{week.volume}kg</span>
                </div>
                <Progress value={(week.volume / 3500) * 100} className="h-2" />
                <p className="text-xs text-slate-500">{week.workouts} treinos completados</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-green-400" />
              Métricas Corporais
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Peso</span>
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold">{progressData.bodyMetrics.weight.current}kg</span>
                  <Badge 
                    variant="outline" 
                    className="bg-green-500/10 text-green-400 border-green-500/30"
                  >
                    <TrendingDown className="w-3 h-3 mr-1" />
                    {Math.abs(progressData.bodyMetrics.weight.change)}kg
                  </Badge>
                </div>
              </div>
              <Progress value={75} className="h-2" />
            </div>

            <Separator className="bg-slate-700" />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Gordura Corporal</span>
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold">{progressData.bodyMetrics.bodyFat.current}%</span>
                  <Badge 
                    variant="outline" 
                    className="bg-green-500/10 text-green-400 border-green-500/30"
                  >
                    <TrendingDown className="w-3 h-3 mr-1" />
                    {Math.abs(progressData.bodyMetrics.bodyFat.change)}%
                  </Badge>
                </div>
              </div>
              <Progress value={65} className="h-2" />
            </div>

            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg mt-4">
              <p className="text-xs text-green-400 font-semibold">
                🎉 Você está no caminho certo! Continue assim.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Personal Records */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-400" />
            Recordes Pessoais
          </CardTitle>
          <CardDescription className="text-slate-400">
            Seus melhores resultados até agora
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {progressData.personalRecords.map((record, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-white">{record.exercise}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-slate-400 line-through">{record.previous}</span>
                        <span className="text-sm text-slate-400">→</span>
                        <span className="text-sm text-cyan-400 font-semibold">{record.current}</span>
                      </div>
                    </div>
                    <Badge 
                      variant="outline" 
                      className="bg-green-500/10 text-green-400 border-green-500/30"
                    >
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {record.improvement}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-400" />
            Conquistas
          </CardTitle>
          <CardDescription className="text-slate-400">
            Desbloqueie medalhas conforme progride
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {progressData.achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border text-center space-y-2 ${
                  achievement.unlocked
                    ? "bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/30"
                    : "bg-slate-800/30 border-slate-700 opacity-50"
                }`}
              >
                <div className="text-4xl">{achievement.icon}</div>
                <p className="text-xs font-semibold text-white">{achievement.name}</p>
                {achievement.unlocked && (
                  <Badge variant="outline" className="bg-yellow-500/10 text-yellow-400 border-yellow-500/30 text-xs">
                    Desbloqueado
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Predictions */}
      <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            Previsões da IA
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-400 mt-2" />
              <div>
                <p className="text-sm font-semibold text-white">Meta de Peso</p>
                <p className="text-xs text-slate-300">
                  Com base no seu progresso, você deve atingir 72kg em aproximadamente 3 semanas.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2" />
              <div>
                <p className="text-sm font-semibold text-white">Próximo Recorde</p>
                <p className="text-xs text-slate-300">
                  Você está pronto para tentar 70kg no supino na próxima semana!
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-2" />
              <div>
                <p className="text-sm font-semibold text-white">Consistência</p>
                <p className="text-xs text-slate-300">
                  Mantendo 4 treinos por semana, você terá resultados 40% melhores em 8 semanas.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
