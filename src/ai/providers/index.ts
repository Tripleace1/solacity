import { claudeProvider } from './claudeProvider';
import { geminiProvider } from './geminiProvider';
import { freellmProvider } from './freellmProvider';
import type { TutorProvider } from './types';

export type ProviderName = TutorProvider['name'];

const REGISTRY: Record<ProviderName, TutorProvider> = {
  claude: claudeProvider,
  gemini: geminiProvider,
  freellm: freellmProvider,
};

export function resolveProviderName(): ProviderName {
  const raw = (import.meta.env.VITE_TUTOR_PROVIDER ?? 'claude').toLowerCase();
  if (raw === 'gemini' || raw === 'freellm' || raw === 'claude') return raw;
  return 'claude';
}

export function getProvider(name?: ProviderName): TutorProvider {
  return REGISTRY[name ?? resolveProviderName()];
}

export const PROVIDER_LABELS: Record<ProviderName, string> = {
  claude: 'Claude Opus 4.7',
  gemini: 'Gemini 2.5 Flash',
  freellm: 'freellmapi gateway',
};
