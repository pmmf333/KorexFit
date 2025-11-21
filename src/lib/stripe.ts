import Stripe from 'stripe';

// Verificar se estamos em build time ou runtime
const isBuildTime = process.env.NEXT_PHASE === 'phase-production-build';

// Durante o build, usar valor placeholder para evitar erro
const stripeKey = isBuildTime 
  ? 'sk_test_placeholder_for_build' 
  : process.env.STRIPE_SECRET_KEY;

if (!isBuildTime && !process.env.STRIPE_SECRET_KEY) {
  console.warn('⚠️ STRIPE_SECRET_KEY não está definida. Configure no painel de variáveis de ambiente.');
}

export const stripe = new Stripe(stripeKey || 'sk_test_placeholder_for_build', {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
});

// ID do preço do plano mensal (será criado no Stripe Dashboard)
export const MONTHLY_PRICE_ID = process.env.STRIPE_MONTHLY_PRICE_ID || '';
