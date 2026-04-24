import type { Mode } from './policies';

const FAST_KEYWORDS = [
  'translate', 'fix', 'correct', 'short', 'brief',
  'summarize in one', 'tldr', 'list', 'convert'
];

const DEEP_KEYWORDS = [
  'analyze', 'analyse', 'research', 'compare', 'explain in detail',
  'write a', 'generate a', 'architecture', 'design', 'review',
  'comprehensive', 'step by step'
];

/**
 * Автоматически определяет режим по содержимому запроса.
 * Явный `mode` от клиента всегда имеет приоритет.
 */
export function classifyRequest(
  message: string,
  clientMode?: string
): Mode {
  // 1. Клиент явно передал режим — доверяем ему
  if (clientMode && ['auto', 'fast', 'smart', 'deep'].includes(clientMode)) {
    return clientMode as Mode;
  }

  const lower = message.toLowerCase();
  const len = message.length;

  // 2. Очень короткий запрос → fast
  if (len < 80) return 'fast';

  // 3. Длинный запрос или сложные ключевые слова → deep
  if (len > 1200 || DEEP_KEYWORDS.some(kw => lower.includes(kw))) {
    return 'deep';
  }

  // 4. Быстрые ключевые слова → fast
  if (FAST_KEYWORDS.some(kw => lower.includes(kw))) {
    return 'fast';
  }

  // 5. Всё остальное → smart (дефолт)
  return 'smart';
}
