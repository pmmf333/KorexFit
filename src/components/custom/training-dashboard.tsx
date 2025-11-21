"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Dumbbell, 
  TrendingUp, 
  Calendar, 
  Video, 
  Target,
  CheckCircle2,
  Clock,
  Flame,
  Activity,
  Settings,
  CreditCard
} from "lucide-react";
import { WorkoutPlan } from "./workout-plan";
import { VideoAnalysis } from "./video-analysis";
import { DailyTracking } from "./daily-tracking";
import { ProgressStats } from "./progress-stats";
import { PaymentTab } from "./payment-tab";

interface TrainingDashboardProps {
  userProfile: any;
}

export function TrainingDashboard({ userProfile }: TrainingDashboardProps) {
  const [activeTab, setActiveTab] = useState("workout");
  const [workoutPlan, setWorkoutPlan] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(true);

  useEffect(() => {
    // Simula geração do plano de treino com IA
    const generateWorkoutPlan = async () => {
      setIsGenerating(true);
      
      // Simula delay de processamento da IA
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const plan = {
        weeks: 4,
        currentWeek: 1,
        workouts: generateWorkouts(userProfile),
        progressMetrics: {
          workoutsCompleted: 0,
          totalWorkouts: parseInt(userProfile.daysPerWeek) * 4,
          currentStreak: 0,
          totalVolume: 0,
        }
      };
      
      setWorkoutPlan(plan);
      setIsGenerating(false);
    };

    generateWorkoutPlan();
  }, [userProfile]);

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-slate-900/50 border-slate-800 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <Dumbbell className="w-16 h-16 text-cyan-400 animate-pulse" />
                <div className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full animate-pulse" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold text-white">Gerando seu plano personalizado...</h3>
                <p className="text-slate-400">A IA está analisando seu perfil e criando o treino perfeito</p>
              </div>
              <Progress value={66} className="w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Olá, {userProfile.name}!</h1>
                <p className="text-sm text-slate-400">Objetivo: {userProfile.goal}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Quick Stats */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Sequência</p>
                  <p className="text-2xl font-bold text-white">{workoutPlan.progressMetrics.currentStreak}</p>
                </div>
                <Flame className="w-8 h-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Concluídos</p>
                  <p className="text-2xl font-bold text-white">
                    {workoutPlan.progressMetrics.workoutsCompleted}/{workoutPlan.progressMetrics.totalWorkouts}
                  </p>
                </div>
                <CheckCircle2 className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Semana</p>
                  <p className="text-2xl font-bold text-white">{workoutPlan.currentWeek}/{workoutPlan.weeks}</p>
                </div>
                <Calendar className="w-8 h-8 text-cyan-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Volume Total</p>
                  <p className="text-2xl font-bold text-white">{workoutPlan.progressMetrics.totalVolume}kg</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-5 bg-slate-900/50 border border-slate-800">
            <TabsTrigger value="workout" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              <Dumbbell className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Treino</span>
            </TabsTrigger>
            <TabsTrigger value="tracking" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              <Activity className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Diário</span>
            </TabsTrigger>
            <TabsTrigger value="video" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              <Video className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Análise</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              <TrendingUp className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Progresso</span>
            </TabsTrigger>
            <TabsTrigger value="payment" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              <CreditCard className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Pagamento</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="workout" className="space-y-4">
            <WorkoutPlan workoutPlan={workoutPlan} userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="tracking" className="space-y-4">
            <DailyTracking userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="video" className="space-y-4">
            <VideoAnalysis />
          </TabsContent>

          <TabsContent value="progress" className="space-y-4">
            <ProgressStats workoutPlan={workoutPlan} />
          </TabsContent>

          <TabsContent value="payment" className="space-y-4">
            <PaymentTab userProfile={userProfile} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Função auxiliar para gerar workouts baseado no perfil
function generateWorkouts(profile: any) {
  const daysPerWeek = parseInt(profile.daysPerWeek);
  const workouts = [];
  
  const workoutTypes = profile.goal === "Ganhar Massa Muscular" 
    ? ["Peito e Tríceps", "Costas e Bíceps", "Pernas", "Ombros e Abdômen", "Full Body"]
    : profile.goal === "Perder Gordura"
    ? ["HIIT Full Body", "Circuito Superior", "Circuito Inferior", "Cardio e Core", "Metabólico"]
    : ["Força Superior", "Força Inferior", "Potência", "Hipertrofia", "Condicionamento"];

  for (let i = 0; i < daysPerWeek; i++) {
    workouts.push({
      day: i + 1,
      name: workoutTypes[i % workoutTypes.length],
      duration: profile.sessionDuration,
      exercises: generateExercises(profile, workoutTypes[i % workoutTypes.length]),
      completed: false,
    });
  }

  return workouts;
}

function generateExercises(profile: any, workoutType: string) {
  // Exercícios base adaptados ao equipamento disponível
  const exercises = [
    { name: "Aquecimento Dinâmico", sets: 1, reps: "5 min", rest: 0, load: "Peso corporal" },
    { name: "Exercício Principal", sets: 4, reps: "8-10", rest: 90, load: "Progressivo" },
    { name: "Exercício Auxiliar 1", sets: 3, reps: "10-12", rest: 60, load: "Moderado" },
    { name: "Exercício Auxiliar 2", sets: 3, reps: "12-15", rest: 60, load: "Moderado" },
    { name: "Exercício Isolado", sets: 3, reps: "15-20", rest: 45, load: "Leve" },
    { name: "Alongamento", sets: 1, reps: "5 min", rest: 0, load: "Peso corporal" },
  ];

  return exercises;
}
