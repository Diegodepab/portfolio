import { createContext, type ComponentType } from 'react';
import type { ThinkingOrbProps } from '../components/ui/thinking-orbs/types';

export const ThinkingOrbOverrideContext = createContext<ComponentType<ThinkingOrbProps> | null>(null);
