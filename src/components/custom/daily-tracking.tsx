"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar,
  Plus,
  Dumbbell,
  Heart,
  Droplets,
  Moon,
  TrendingUp,
  CheckCircle2,
  Edit
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";

interface DailyTrackingProps {
  userProfile: any;
}

export function DailyTracking({ userProfile }: DailyTrackingProps) {
  const [todayLog, setTodayLog] = useState({
    weight: "",
    sleep: 7,
    water: 2,
    energy: 7,
    soreness: 3,
    notes: "",
  });

  const [workoutLog, setWorkoutLog] = useState({
    exercise: "",
    sets: "",
    reps: "",
    load: "",
  });

  const [logs, setLogs] = useState<any[]>([]);

  const handleAddExerciseLog = () => {
    if (workoutLog.exercise && workoutLog.sets && workoutLog.reps) {
      setLogs([...logs, { ...workoutLog, id: Date.now() }]);
      setWorkoutLog({ exercise: "", sets: "", reps: "", load: "" });
    }
  };

  return (
    <div className="space-y-4">
      {/* Daily Metrics */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cyan-400" />
            Acompanhamento Diário
          </CardTitle>
          <CardDescription className="text-slate-400">
            Registre suas métricas para ajustes automáticos do plano
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Weight */}
          <div className="space-y-2">
            <Label htmlFor="weight" className="text-white">Peso Atual (kg)</Label>
            <Input
              id="weight"
              type="number"
              step="0.1"
              placeholder="Ex: 75.5"
              value={todayLog.weight}
              onChange={(e) => setTodayLog({ ...todayLog, weight: e.target.value })}
              className="bg-slate-800 border-slate-700 text-white"
            />
          </div>

          <Separator className="bg-slate-700" />

          {/* Sleep */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-white flex items-center gap-2">
                <Moon className="w-4 h-4 text-purple-400" />
                Horas de Sono
              </Label>
              <Badge variant="outline" className="bg-purple-500/10 text-purple-400 border-purple-500/30">
                {todayLog.sleep}h
              </Badge>
            </div>
            <Slider
              value={[todayLog.sleep]}
              onValueChange={(value) => setTodayLog({ ...todayLog, sleep: value[0] })}
              min={0}
              max={12}
              step={0.5}
              className="w-full"
            />
          </div>

          {/* Water */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-white flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-400" />
                Litros de Água
              </Label>
              <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/30">
                {todayLog.water}L
              </Badge>
            </div>
            <Slider
              value={[todayLog.water]}
              onValueChange={(value) => setTodayLog({ ...todayLog, water: value[0] })}
              min={0}
              max={5}
              step={0.5}
              className="w-full"
            />
          </div>

          {/* Energy Level */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-white flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-400" />
                Nível de Energia
              </Label>
              <Badge variant="outline" className="bg-red-500/10 text-red-400 border-red-500/30">
                {todayLog.energy}/10
              </Badge>
            </div>
            <Slider
              value={[todayLog.energy]}
              onValueChange={(value) => setTodayLog({ ...todayLog, energy: value[0] })}
              min={1}
              max={10}
              step={1}
              className="w-full"
            />
          </div>

          {/* Soreness */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-white flex items-center gap-2">
                <Dumbbell className="w-4 h-4 text-orange-400" />
                Dor Muscular
              </Label>
              <Badge variant="outline" className="bg-orange-500/10 text-orange-400 border-orange-500/30">
                {todayLog.soreness}/10
              </Badge>
            </div>
            <Slider
              value={[todayLog.soreness]}
              onValueChange={(value) => setTodayLog({ ...todayLog, soreness: value[0] })}
              min={0}
              max={10}
              step={1}
              className="w-full"
            />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-white">Observações</Label>
            <Textarea
              id="notes"
              placeholder="Como você se sentiu hoje? Alguma dificuldade?"
              value={todayLog.notes}
              onChange={(e) => setTodayLog({ ...todayLog, notes: e.target.value })}
              className="bg-slate-800 border-slate-700 text-white min-h-[100px]"
            />
          </div>
        </CardContent>
      </Card>

      {/* Workout Log */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-cyan-400" />
            Registro de Treino
          </CardTitle>
          <CardDescription className="text-slate-400">
            Adicione os exercícios realizados hoje
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="exercise" className="text-white">Exercício</Label>
              <Input
                id="exercise"
                placeholder="Ex: Supino Reto"
                value={workoutLog.exercise}
                onChange={(e) => setWorkoutLog({ ...workoutLog, exercise: e.target.value })}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sets" className="text-white">Séries</Label>
              <Input
                id="sets"
                type="number"
                placeholder="Ex: 4"
                value={workoutLog.sets}
                onChange={(e) => setWorkoutLog({ ...workoutLog, sets: e.target.value })}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reps" className="text-white">Repetições</Label>
              <Input
                id="reps"
                placeholder="Ex: 8-10"
                value={workoutLog.reps}
                onChange={(e) => setWorkoutLog({ ...workoutLog, reps: e.target.value })}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="load" className="text-white">Carga (kg)</Label>
              <Input
                id="load"
                placeholder="Ex: 60"
                value={workoutLog.load}
                onChange={(e) => setWorkoutLog({ ...workoutLog, load: e.target.value })}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>
          </div>

          <Button 
            onClick={handleAddExerciseLog}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Exercício
          </Button>

          {/* Logged Exercises */}
          {logs.length > 0 && (
            <>
              <Separator className="bg-slate-700" />
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-white">Exercícios Registrados</h4>
                {logs.map((log) => (
                  <Card key={log.id} className="bg-slate-800/50 border-slate-700">
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-white">{log.exercise}</p>
                          <p className="text-sm text-slate-400">
                            {log.sets} séries × {log.reps} reps {log.load && `• ${log.load}kg`}
                          </p>
                        </div>
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            Insights da IA
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2" />
              <p className="text-sm text-slate-200">
                Seu nível de energia está ótimo! Considere aumentar a intensidade no próximo treino.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-orange-400 mt-2" />
              <p className="text-sm text-slate-200">
                Dor muscular moderada detectada. O plano será ajustado para incluir mais recuperação ativa.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 mt-2" />
              <p className="text-sm text-slate-200">
                Hidratação adequada! Continue mantendo {todayLog.water}L por dia.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white h-12">
        <CheckCircle2 className="w-5 h-5 mr-2" />
        Salvar Registro do Dia
      </Button>
    </div>
  );
}
