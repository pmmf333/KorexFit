"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Video, 
  Upload, 
  Camera,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Eye,
  Zap
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

export function VideoAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleVideoUpload = async () => {
    setIsAnalyzing(true);
    
    // Simula análise de vídeo com IA
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setAnalysisResult({
      exercise: "Agachamento Livre",
      overallScore: 85,
      aspects: [
        { name: "Postura", score: 90, status: "good", feedback: "Coluna neutra mantida corretamente" },
        { name: "Profundidade", score: 95, status: "excellent", feedback: "Profundidade adequada abaixo do paralelo" },
        { name: "Joelhos", score: 75, status: "warning", feedback: "Leve valgo de joelho detectado - fortaleça abdutores" },
        { name: "Cadência", score: 80, status: "good", feedback: "Velocidade controlada, pode melhorar a fase excêntrica" },
      ],
      recommendations: [
        "Foque em empurrar os joelhos para fora durante a subida",
        "Adicione exercícios de ativação de glúteo médio no aquecimento",
        "Considere reduzir 10% da carga para trabalhar a técnica perfeita",
      ]
    });
    
    setIsAnalyzing(false);
  };

  return (
    <div className="space-y-4">
      {/* Upload Section */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Video className="w-5 h-5 text-cyan-400" />
            Análise de Técnica com IA
          </CardTitle>
          <CardDescription className="text-slate-400">
            Envie um vídeo do seu exercício para análise detalhada
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!analysisResult && !isAnalyzing && (
            <div className="border-2 border-dashed border-slate-700 rounded-lg p-8 text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-cyan-500/10 rounded-full">
                  <Camera className="w-12 h-12 text-cyan-400" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">Envie seu vídeo</h3>
                <p className="text-sm text-slate-400">
                  Grave um vídeo lateral do exercício (máx. 30 segundos)
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button 
                  onClick={handleVideoUpload}
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Enviar Vídeo
                </Button>
                <Button 
                  variant="outline"
                  className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Gravar Agora
                </Button>
              </div>
            </div>
          )}

          {isAnalyzing && (
            <div className="space-y-4 py-8">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <Eye className="w-16 h-16 text-cyan-400 animate-pulse" />
                  <div className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full animate-pulse" />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold text-white">Analisando técnica...</h3>
                  <p className="text-slate-400">A IA está processando seu vídeo</p>
                </div>
                <Progress value={66} className="w-full max-w-md" />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysisResult && (
        <>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white">{analysisResult.exercise}</CardTitle>
                  <CardDescription className="text-slate-400">Análise completa</CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">{analysisResult.overallScore}</div>
                  <div className="text-xs text-slate-400">Pontuação Geral</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Overall Progress */}
              <div className="space-y-2">
                <Progress value={analysisResult.overallScore} className="h-3" />
                <p className="text-xs text-slate-400 text-center">
                  {analysisResult.overallScore >= 90 ? "Excelente técnica!" : 
                   analysisResult.overallScore >= 75 ? "Boa técnica, pequenos ajustes" :
                   "Técnica precisa de melhorias"}
                </p>
              </div>

              <Separator className="bg-slate-700" />

              {/* Detailed Aspects */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-white">Análise Detalhada</h4>
                {analysisResult.aspects.map((aspect: any, index: number) => (
                  <Card key={index} className="bg-slate-800/50 border-slate-700">
                    <CardContent className="pt-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {aspect.status === "excellent" && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                            {aspect.status === "good" && <CheckCircle2 className="w-5 h-5 text-cyan-400" />}
                            {aspect.status === "warning" && <AlertCircle className="w-5 h-5 text-orange-400" />}
                            <span className="font-semibold text-white">{aspect.name}</span>
                          </div>
                          <Badge 
                            variant="outline" 
                            className={`
                              ${aspect.status === "excellent" ? "bg-green-500/10 text-green-400 border-green-500/30" : ""}
                              ${aspect.status === "good" ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30" : ""}
                              ${aspect.status === "warning" ? "bg-orange-500/10 text-orange-400 border-orange-500/30" : ""}
                            `}
                          >
                            {aspect.score}%
                          </Badge>
                        </div>
                        <Progress value={aspect.score} className="h-2" />
                        <p className="text-sm text-slate-300">{aspect.feedback}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400" />
                Recomendações da IA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {analysisResult.recommendations.map((rec: string, index: number) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-cyan-400">{index + 1}</span>
                    </div>
                    <p className="text-sm text-slate-200">{rec}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button 
              onClick={() => setAnalysisResult(null)}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
            >
              <Upload className="w-4 h-4 mr-2" />
              Analisar Outro Vídeo
            </Button>
            <Button 
              variant="outline"
              className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Ver Histórico
            </Button>
          </div>
        </>
      )}

      {/* Previous Analyses */}
      {!analysisResult && !isAnalyzing && (
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white text-lg">Análises Anteriores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-slate-400">
              <Video className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">Nenhuma análise anterior</p>
              <p className="text-xs mt-1">Envie seu primeiro vídeo para começar</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
