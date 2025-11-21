"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Dumbbell, 
  Clock, 
  Repeat, 
  Timer,
  ChevronDown,
  ChevronUp,
  Play,
  CheckCircle2,
  Info
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface WorkoutPlanProps {
  workoutPlan: any;
  userProfile: any;
}

export function WorkoutPlan({ workoutPlan, userProfile }: WorkoutPlanProps) {
  const [selectedWorkout, setSelectedWorkout] = useState(0);
  const [expandedExercise, setExpandedExercise] = useState<number | null>(null);

  const currentWorkout = workoutPlan.workouts[selectedWorkout];

  return (
    <div className="space-y-4">
      {/* Workout Selector */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-cyan-400" />
            Plano Semanal - Semana {workoutPlan.currentWeek}
          </CardTitle>
          <CardDescription className="text-slate-400">
            Selecione o treino do dia
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {workoutPlan.workouts.map((workout: any, index: number) => (
              <Button
                key={index}
                variant={selectedWorkout === index ? "default" : "outline"}
                onClick={() => setSelectedWorkout(index)}
                className={`h-auto flex-col items-start p-4 ${
                  selectedWorkout === index
                    ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white border-0"
                    : "bg-slate-800/50 border-slate-700 text-white hover:bg-slate-800"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <span className="text-xs font-semibold">Dia {workout.day}</span>
                  {workout.completed && (
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                  )}
                </div>
                <span className="text-sm font-medium text-left">{workout.name}</span>
                <span className="text-xs opacity-70 mt-1">{workout.duration} min</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Current Workout Details */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-white">{currentWorkout.name}</CardTitle>
              <CardDescription className="text-slate-400 mt-1">
                {currentWorkout.exercises.length} exercícios • {currentWorkout.duration} minutos
              </CardDescription>
            </div>
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white">
              <Play className="w-4 h-4 mr-2" />
              Iniciar
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* AI Recommendations */}
          <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-cyan-400">Recomendações da IA</p>
                <p className="text-sm text-slate-300">
                  Com base no seu progresso, aumente a carga em 2.5kg nos exercícios principais.
                  {userProfile.injuries.length > 0 && ` Evite sobrecarga em: ${userProfile.injuries.join(", ")}.`}
                </p>
              </div>
            </div>
          </div>

          {/* Exercise List */}
          <Accordion type="single" collapsible className="space-y-3">
            {currentWorkout.exercises.map((exercise: any, index: number) => (
              <AccordionItem
                key={index}
                value={`exercise-${index}`}
                className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden"
              >
                <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-slate-800/70 transition-colors">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                        <span className="text-sm font-bold text-cyan-400">{index + 1}</span>
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-white">{exercise.name}</p>
                        <p className="text-xs text-slate-400">
                          {exercise.sets} séries • {exercise.reps} reps
                        </p>
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <Separator className="mb-4 bg-slate-700" />
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-slate-400">
                          <Repeat className="w-4 h-4" />
                          <span className="text-xs">Séries</span>
                        </div>
                        <p className="text-lg font-bold text-white">{exercise.sets}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-slate-400">
                          <Dumbbell className="w-4 h-4" />
                          <span className="text-xs">Reps</span>
                        </div>
                        <p className="text-lg font-bold text-white">{exercise.reps}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-slate-400">
                          <Timer className="w-4 h-4" />
                          <span className="text-xs">Descanso</span>
                        </div>
                        <p className="text-lg font-bold text-white">{exercise.rest}s</p>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-900/50 rounded-lg">
                      <p className="text-xs text-slate-400 mb-1">Carga Sugerida</p>
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-white">{exercise.load}</p>
                        <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30">
                          IA Ajustada
                        </Badge>
                      </div>
                    </div>

                    <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-xs font-semibold text-blue-400 mb-1">Dica de Técnica</p>
                      <p className="text-xs text-slate-300">
                        Mantenha o core contraído durante todo o movimento. Controle a fase excêntrica (descida) em 2-3 segundos.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Volume Tracking */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Volume Total Estimado</span>
                  <span className="text-white font-semibold">~2,400 kg</span>
                </div>
                <Progress value={0} className="h-2" />
                <p className="text-xs text-slate-500">Complete o treino para registrar o volume</p>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
