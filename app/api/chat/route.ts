import { createGateway } from '@ai-sdk/gateway';
import { streamText } from 'ai';
import { classifyRequest } from '@/lib/classifier';
import { POLICIES } from '@/lib/policies';

export const runtime = 'edge';

const gateway = createGateway({
  apiKey: process.env.VERCEL_AI_GATEWAY_KEY
});

export async function POST(req: Request) {
  const { message, mode: clientMode } = await req.json();

  if (!message || typeof message !== 'string') {
    return Response.json({ error: 'message is required' }, { status: 400 });
  }

  // Сервер сам выбирает policy — клиент не знает о моделях
  const mode = classifyRequest(message, clientMode);
  const policy = POLICIES[mode];

  console.log(`[chat] mode=${mode} model=${policy.model} len=${message.length}`);

  // Строим список моделей: основная + fallback-цепочка
  const models = [policy.model, ...(policy.fallbackModels ?? [])].map(m =>
    gateway(m, { providerOptions: policy.providerOptions })
  );

  const result = streamText({
    // Первая модель — основная; Gateway fallback-ает на следующие при сбое
    model: models[0],
    prompt: message,
    experimental_providerMetadata: {
      gateway: policy.providerOptions.gateway
    }
  });

  return result.toUIMessageStreamResponse();
}
