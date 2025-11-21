"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Calendar,
  DollarSign,
  Download,
  ExternalLink
} from "lucide-react";

interface PaymentTabProps {
  userProfile: any;
}

export function PaymentTab({ userProfile }: PaymentTabProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  // Dados simulados de pagamento
  const subscription = {
    plan: "Premium",
    status: "active", // active, pending, expired, cancelled
    amount: 49.90,
    currency: "BRL",
    nextBillingDate: "2024-02-15",
    paymentMethod: {
      type: "credit_card",
      last4: "4242",
      brand: "Visa"
    },
    billingHistory: [
      {
        id: "inv_001",
        date: "2024-01-15",
        amount: 49.90,
        status: "paid",
        invoiceUrl: "#"
      },
      {
        id: "inv_002",
        date: "2023-12-15",
        amount: 49.90,
        status: "paid",
        invoiceUrl: "#"
      },
      {
        id: "inv_003",
        date: "2023-11-15",
        amount: 49.90,
        status: "paid",
        invoiceUrl: "#"
      }
    ]
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    try {
      // Aqui você integraria com a API do Stripe
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: 'price_premium_monthly',
          userId: userProfile.id || 'user_demo'
        }),
      });

      if (response.ok) {
        const { url } = await response.json();
        window.location.href = url;
      } else {
        console.error('Erro ao criar checkout');
      }
    } catch (error) {
      console.error('Erro ao processar pagamento:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { label: "Ativo", variant: "default" as const, icon: CheckCircle2, color: "text-green-400" },
      pending: { label: "Pendente", variant: "secondary" as const, icon: Clock, color: "text-yellow-400" },
      expired: { label: "Expirado", variant: "destructive" as const, icon: AlertCircle, color: "text-red-400" },
      cancelled: { label: "Cancelado", variant: "outline" as const, icon: AlertCircle, color: "text-slate-400" }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className={`w-3 h-3 ${config.color}`} />
        {config.label}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Status da Assinatura */}
      <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border-cyan-500/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Assinatura {subscription.plan}
              </CardTitle>
              <CardDescription className="text-slate-300">
                Gerencie sua assinatura e pagamentos
              </CardDescription>
            </div>
            {getStatusBadge(subscription.status)}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-400">
                <DollarSign className="w-4 h-4" />
                <span className="text-sm">Valor Mensal</span>
              </div>
              <p className="text-2xl font-bold text-white">
                {formatCurrency(subscription.amount)}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-400">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Próxima Cobrança</span>
              </div>
              <p className="text-lg font-semibold text-white">
                {formatDate(subscription.nextBillingDate)}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-700">
            <div className="flex items-center gap-2 text-slate-400 mb-2">
              <CreditCard className="w-4 h-4" />
              <span className="text-sm">Método de Pagamento</span>
            </div>
            <div className="flex items-center justify-between bg-slate-900/50 p-3 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-7 bg-gradient-to-br from-cyan-500 to-blue-600 rounded flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">
                    {subscription.paymentMethod.brand} •••• {subscription.paymentMethod.last4}
                  </p>
                  <p className="text-xs text-slate-400">Cartão de crédito</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300">
                Alterar
              </Button>
            </div>
          </div>

          {subscription.status !== "active" && (
            <Button 
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
            >
              {isProcessing ? "Processando..." : "Renovar Assinatura"}
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Histórico de Pagamentos */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Histórico de Pagamentos</CardTitle>
          <CardDescription>Suas últimas transações</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {subscription.billingHistory.map((invoice) => (
              <div 
                key={invoice.id}
                className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800/70 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-cyan-500/10 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">
                      {formatCurrency(invoice.amount)}
                    </p>
                    <p className="text-sm text-slate-400">
                      {formatDate(invoice.date)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-green-400 border-green-400/30">
                    Pago
                  </Badge>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-slate-400 hover:text-white"
                    onClick={() => window.open(invoice.invoiceUrl, '_blank')}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Planos Disponíveis */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Outros Planos</CardTitle>
          <CardDescription>Explore outras opções de assinatura</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-slate-700 rounded-lg hover:border-cyan-500/50 transition-colors">
              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-white">Plano Básico</h3>
                  <p className="text-2xl font-bold text-cyan-400 mt-1">
                    {formatCurrency(29.90)}
                    <span className="text-sm text-slate-400 font-normal">/mês</span>
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    Treinos personalizados
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    Acompanhamento básico
                  </li>
                </ul>
                <Button variant="outline" className="w-full">
                  Ver Detalhes
                </Button>
              </div>
            </div>

            <div className="p-4 border-2 border-cyan-500/50 rounded-lg bg-cyan-500/5">
              <div className="space-y-3">
                <div>
                  <Badge className="mb-2 bg-cyan-500">Atual</Badge>
                  <h3 className="text-lg font-bold text-white">Plano Premium</h3>
                  <p className="text-2xl font-bold text-cyan-400 mt-1">
                    {formatCurrency(49.90)}
                    <span className="text-sm text-slate-400 font-normal">/mês</span>
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    Tudo do Básico
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    Análise de vídeo com IA
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    Suporte prioritário
                  </li>
                </ul>
                <Button disabled className="w-full bg-slate-700">
                  Plano Atual
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ações Adicionais */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              variant="outline" 
              className="flex-1 border-slate-700 hover:border-slate-600"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Portal de Cobrança
            </Button>
            <Button 
              variant="outline" 
              className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50"
            >
              Cancelar Assinatura
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
