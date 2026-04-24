import type { ProviderOptions } from '@ai-sdk/gateway';

export type Mode = 'auto' | 'fast' | 'smart' | 'deep';

export interface Policy {
  model: string;
  fallbackModels?: string[];
  providerOptions: { gateway: Record<string, unknown> };
}

export const POLICIES: Record<Mode, Policy> = {
  /**
   * auto — Gateway сам выбирает провайдера по uptime + latency.
   * Fallback: claude-opus → gpt-4o
   */
  auto: {
    model: 'anthropic/claude-opus-4',
    fallbackModels: ['openai/gpt-4o'],
    providerOptions: {
      gateway: {}
    }
  },

  /**
   * fast — сортировка по Time-To-First-Token.
   * Дешёвая, быстрая модель для коротких запросов.
   */
  fast: {
    model: 'openai/gpt-4o-mini',
    fallbackModels: ['anthropic/claude-haiku-3-5'],
    providerOptions: {
      gateway: { sort: 'ttft' }
    }
  },

  /**
   * smart — баланс качества и стоимости, дефолтный режим.
   */
  smart: {
    model: 'anthropic/claude-sonnet-4',
    fallbackModels: ['openai/gpt-4o', 'google/gemini-2.0-flash'],
    providerOptions: {
      gateway: { sort: 'ttft' }
    }
  },

  /**
   * deep — максимальное качество для сложных задач.
   * Сортировка по стоимости среди топ-провайдеров.
   */
  deep: {
    model: 'anthropic/claude-opus-4',
    fallbackModels: ['openai/gpt-4o', 'google/gemini-2.5-pro'],
    providerOptions: {
      gateway: {
        sort: 'cost',
        only: ['anthropic', 'openai', 'vertex']
      }
    }
  }
};
