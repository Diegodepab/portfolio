import { useEffect, type ReactNode } from 'react';
import { LazyMotion, MotionConfig } from 'motion/react';
import { startEffectsPolicy } from './effectsStore';
import { useVisualEffects } from './useVisualEffects';
import './visualEffects.css';

const loadMotionFeatures = () => import('./motionFeatures').then((mod) => mod.default);

export function VisualEffectsProvider({ children }: { children: ReactNode }) {
  const { reducedMotion, userReduced } = useVisualEffects();
  useEffect(startEffectsPolicy, []);
  return (
    <LazyMotion features={loadMotionFeatures}>
      <MotionConfig reducedMotion={reducedMotion || userReduced ? 'always' : 'user'}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
