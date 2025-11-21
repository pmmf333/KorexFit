"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dumbbell, Target, AlertCircle, Zap, ChevronRight, ChevronLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface OnboardingFlowProps {
  onComplete: (profile: any) => void;
}

const EQUIPMENT_OPTIONS = [
  "Halteres",
  "Barra",
  "Kettlebell",
  "Elásticos",
  "Máquinas",
  "Peso Corporal",
  "TRX",
  "Medicine Ball",
];

const INJURY_OPTIONS = [
  "Joelho",
  "Ombro",
  "Lombar",
  "Cotovelo",
  "Punho",
  "Tornozelo",
  "Pescoço",
  "Quadril",
];

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    name: "",
    goal: "",
    level: "",
    equipment: [] as string[],
    injuries: [] as string[],
    daysPerWeek: "3",
    sessionDuration: "60",
  });

  const handleEquipmentToggle = (item: string) => {
    setProfile((prev) => ({
      ...prev,
      equipment: prev.equipment.includes(item)
        ? prev.equipment.filter((e) => e !== item)
        : [...prev.equipment, item],
    }));
  };

  const handleInjuryToggle = (item: string) => {
    setProfile((prev) => ({
      ...prev,
      injuries: prev.injuries.includes(item)
        ? prev.injuries.filter((i) => i !== item)
        : [...prev.injuries, item],
    }));
  };

  const handleComplete = () => {
    onComplete(profile);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-slate-900/50 border-slate-800 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between mb-2">
            <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30">
              Passo {step} de 4
            </Badge>
            <div className="flex items-center gap-2">
              <Dumbbell className="w-8 h-8 text-cyan-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                KorexFit
              </span>
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-white">
            {step === 1 && "Bem-vindo ao KorexFit"}
            {step === 2 && "Seu Objetivo e Nível"}
            {step === 3 && "Equipamento Disponível"}
            {step === 4 && "Lesões e Restrições"}
          </CardTitle>
          <CardDescription className="text-slate-400">
            {step === 1 && "Vamos personalizar seu plano de treino perfeito com IA"}
            {step === 2 && "Defina seu objetivo e experiência"}
            {step === 3 && "Selecione o equipamento que você tem acesso"}
            {step === 4 && "Informe lesões para adaptarmos os exercícios"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Step 1: Nome e Informações Básicas */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white">Como você se chama?</Label>
                <Input
                  id="name"
                  placeholder="Seu nome"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="days" className="text-white">Dias por semana</Label>
                  <Input
                    id="days"
                    type="number"
                    min="1"
                    max="7"
                    value={profile.daysPerWeek}
                    onChange={(e) => setProfile({ ...profile, daysPerWeek: e.target.value })}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration" className="text-white">Duração (min)</Label>
                  <Input
                    id="duration"
                    type="number"
                    min="15"
                    max="180"
                    value={profile.sessionDuration}
                    onChange={(e) => setProfile({ ...profile, sessionDuration: e.target.value })}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Objetivo e Nível */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-cyan-400" />
                  Qual é o seu objetivo principal?
                </Label>
                <RadioGroup value={profile.goal} onValueChange={(value) => setProfile({ ...profile, goal: value })}>
                  {["Ganhar Massa Muscular", "Perder Gordura", "Aumentar Força", "Melhorar Condicionamento", "Saúde Geral"].map((goal) => (
                    <div key={goal} className="flex items-center space-x-2 p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-colors">
                      <RadioGroupItem value={goal} id={goal} className="border-slate-600" />
                      <Label htmlFor={goal} className="text-white cursor-pointer flex-1">{goal}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  Qual é o seu nível de experiência?
                </Label>
                <RadioGroup value={profile.level} onValueChange={(value) => setProfile({ ...profile, level: value })}>
                  {[
                    { value: "Iniciante", desc: "Menos de 6 meses de treino" },
                    { value: "Intermediário", desc: "6 meses a 2 anos de treino" },
                    { value: "Avançado", desc: "Mais de 2 anos de treino" },
                  ].map((level) => (
                    <div key={level.value} className="flex items-center space-x-2 p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-colors">
                      <RadioGroupItem value={level.value} id={level.value} className="border-slate-600" />
                      <div className="flex-1">
                        <Label htmlFor={level.value} className="text-white cursor-pointer block">{level.value}</Label>
                        <p className="text-xs text-slate-400">{level.desc}</p>
                      </div>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Step 3: Equipamento */}
          {step === 3 && (
            <div className="space-y-3">
              <Label className="text-white">Selecione o equipamento disponível:</Label>
              <div className="grid grid-cols-2 gap-3">
                {EQUIPMENT_OPTIONS.map((item) => (
                  <div
                    key={item}
                    onClick={() => handleEquipmentToggle(item)}
                    className={`flex items-center space-x-2 p-3 rounded-lg border cursor-pointer transition-all ${
                      profile.equipment.includes(item)
                        ? "bg-cyan-500/20 border-cyan-500"
                        : "bg-slate-800/50 border-slate-700 hover:border-slate-600"
                    }`}
                  >
                    <Checkbox
                      checked={profile.equipment.includes(item)}
                      onCheckedChange={() => handleEquipmentToggle(item)}
                      className="border-slate-600"
                    />
                    <Label className="text-white cursor-pointer flex-1">{item}</Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Lesões */}
          {step === 4 && (
            <div className="space-y-3">
              <Label className="text-white flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-orange-400" />
                Possui alguma lesão ou restrição? (Opcional)
              </Label>
              <div className="grid grid-cols-2 gap-3">
                {INJURY_OPTIONS.map((item) => (
                  <div
                    key={item}
                    onClick={() => handleInjuryToggle(item)}
                    className={`flex items-center space-x-2 p-3 rounded-lg border cursor-pointer transition-all ${
                      profile.injuries.includes(item)
                        ? "bg-orange-500/20 border-orange-500"
                        : "bg-slate-800/50 border-slate-700 hover:border-slate-600"
                    }`}
                  >
                    <Checkbox
                      checked={profile.injuries.includes(item)}
                      onCheckedChange={() => handleInjuryToggle(item)}
                      className="border-slate-600"
                    />
                    <Label className="text-white cursor-pointer flex-1">{item}</Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4">
            {step > 1 && (
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
            )}
            {step < 4 ? (
              <Button
                onClick={() => setStep(step + 1)}
                disabled={step === 1 && !profile.name}
                className="ml-auto bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
              >
                Próximo
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                disabled={!profile.goal || !profile.level}
                className="ml-auto bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
              >
                Gerar Plano de Treino
                <Zap className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
