import { imageAssets } from '../../data/imageAssets';
import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useTour } from '../../hooks/useTour';
import { useLanguage } from '../../context/LanguageContext';
import { useTypewriter } from '../../hooks/useTypewriter';
import './AvatarGuide.css';

const LazyMetalFx = lazy(() =>
  import('./metal-fx').then((m) => ({ default: m.MetalFx }))
);

interface AvatarGuideProps {
  /** Called when the user presses "Chat" on the first tour step */
  onOpenChat?: () => void;
}

export const AvatarGuide: React.FC<AvatarGuideProps> = ({ onOpenChat }) => {
  const { startTour, isStarting, startError, isActive, currentStep, nextStep, prevStep, endTour, isLastStep, popoverWrapper } = useTour();
  const { lang } = useLanguage();
  const location = useLocation();
  useEffect(() => {
    if (!popoverWrapper) return;
    // Driver measures before React mounts its portal. Refresh after layout,
    // coalesced via rAF and guarded by size delta to prevent resize loops.
    let rafId = 0;
    let lastWidth = 0;
    let lastHeight = 0;
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (Math.abs(w - lastWidth) < 2 && Math.abs(h - lastHeight) < 2) return;
      lastWidth = w;
      lastHeight = h;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        window.dispatchEvent(new Event('resize'));
      });
    });
    const content = popoverWrapper.querySelector('.avatar-dialog-container');
    if (content) observer.observe(content);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [popoverWrapper, isActive]);
  const [isScrolled, setIsScrolled] = useState(false);
  const secondaryActionRef = useRef<HTMLButtonElement>(null);
  const reflectionTargets = useMemo(() => [secondaryActionRef], []);
  
  // Track scroll position to hide trigger
  useEffect(() => {
    const handleScroll = () => {
      const hasSectionHash = Boolean(location.hash) && location.hash !== '#hero' && location.hash !== '#top';
      setIsScrolled(window.scrollY > 100 || hasSectionHash);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.hash]);

  const shouldShowTrigger = !isActive && location.pathname === '/' && !isScrolled;

  const isFirstStep = currentStep?.element === 'body' || currentStep?.element === '#hero';

  // Manage typewriter effect for current step description
  const { displayedText, isTyping, forceComplete } = useTypewriter(
    currentStep?.popover?.description, 
    8
  );

  const handleNextClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isTyping) {
      forceComplete();
    } else {
      nextStep();
    }
  };

  const handlePrevClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isTyping) {
      forceComplete();
    } else {
      prevStep();
    }
  };

  const handleCloseClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    endTour();
  };

  const handleChatClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    endTour();
    onOpenChat?.();
  };

  const secondaryAction = isFirstStep
    ? { label: 'Chat', onClick: handleChatClick }
    : { label: lang === 'en' ? 'Back' : 'Atrás', onClick: handlePrevClick };

  const primaryAction = isFirstStep
    ? { label: lang === 'en' ? 'Follow tutorial' : 'Seguir tutorial', onClick: handleNextClick }
    : isLastStep
      ? { label: lang === 'en' ? 'Finish' : 'Finalizar', onClick: handleNextClick }
      : {
          label: isTyping
            ? (lang === 'en' ? 'Skip' : 'Saltar')
            : (lang === 'en' ? 'Next' : 'Siguiente'),
          onClick: handleNextClick,
        };

  const primaryButton = (
    <button
      type="button"
      onClick={primaryAction.onClick}
      className="avatar-dialog-next-btn avatar-dialog-next-btn--primary"
    >
      {primaryAction.label}
    </button>
  );

  return (
    <>
      {startError && <p role="status">{lang === 'en' ? 'The tour could not start. Please try again.' : 'No se pudo iniciar el recorrido. Inténtalo de nuevo.'}</p>}
      <AnimatePresence>
        {shouldShowTrigger && (
          <m.button
            type="button"
            key="start-btn"
            className="avatar-guide-trigger"
            onClick={startTour}
            disabled={isStarting}
            aria-busy={isStarting}
            initial={{ scale: 0, opacity: 0, y: 50 }}
            animate={{
              scale: 1,
              opacity: 1,
              y: 0,
              transition: { type: 'spring', stiffness: 300, damping: 24, delay: 0.35 },
            }}
            exit={{
              scale: 0,
              opacity: 0,
              y: 50,
              transition: { duration: 0.15 },
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={lang === 'en' ? 'Can I guide you? Start guided tour' : '¿Te puedo guiar? Iniciar tour guiado'}
          >
            <img 
              src={imageAssets['/images/avatar-pixel.webp'].src}
              srcSet={imageAssets['/images/avatar-pixel.webp'].srcSet} sizes="52px" 
              alt="dIAgo" 
              className="avatar-guide-trigger-img"
              width={52}
              height={52}
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgY3Vyb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjAgMjF2LTJhNCA0IDAgMCAwLTRtLTRoNGE0IDQgMCAwIDAtNC00SDhhNCA0IDAgMCAwLTQgNHYyIi8+PGNpcmNsZSBjeD0iMTIiIGN5PSI3IiByPSI0Ii8+PC9zdmc+';
              }}
            />
            <div className="avatar-guide-trigger-text">
              {lang === 'en' ? 'Can I guide you?' : '¿Te puedo guiar?'}
            </div>
          </m.button>
        )}
      </AnimatePresence>

      {popoverWrapper && createPortal(
        <AnimatePresence>
          {isActive && currentStep && (
            <m.div 
              key="dialog-box"
              className="avatar-dialog-wrapper"
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 150, opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
	              <div
                  className="avatar-dialog-container"
                  role="dialog"
                  aria-modal="false"
                  aria-labelledby="avatar-dialog-title"
                >
                <div className="avatar-dialog-portrait-wrapper">
                  <img 
                    src={imageAssets['/images/avatar-pixel.webp'].src}
                    srcSet={imageAssets['/images/avatar-pixel.webp'].srcSet} sizes="64px" 
                    alt="dIAgo" 
                    className={`avatar-dialog-portrait ${isTyping ? 'is-talking' : ''}`}
                    width={64}
                    height={64}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgY3Vyb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjAgMjF2LTJhNCA0IDAgMCAwLTRtLTRoNGE0IDQgMCAwIDAtNC00SDhhNCA0IDAgMCAwLTQgNHYyIi8+PGNpcmNsZSBjeD0iMTIiIGN5PSI3IiByPSI0Ii8+PC9zdmc+';
                      (e.target as HTMLImageElement).style.padding = '12px';
                      (e.target as HTMLImageElement).style.backgroundColor = 'var(--color-bg-primary)';
                    }}
                  />
                </div>
                <div className="avatar-dialog-content">
                  <div className="avatar-dialog-header">
	                    <h3 id="avatar-dialog-title">{currentStep.popover?.title}</h3>
	                    <button type="button" onClick={handleCloseClick} className="avatar-dialog-close" aria-label={lang === 'en' ? 'Close tour' : 'Cerrar recorrido'}>
                      &times;
                    </button>
                  </div>
	                  <div className="avatar-dialog-body">
                    <p>{displayedText}</p>
                    <span className={`avatar-dialog-cursor ${isTyping ? 'is-hidden' : ''}`}>▼</span>
                  </div>
                  <div className="avatar-dialog-actions">
                    <button
                      ref={secondaryActionRef}
                      type="button"
                      onClick={secondaryAction.onClick}
                      className="avatar-dialog-next-btn avatar-dialog-next-btn--secondary"
                    >
                      <span>{secondaryAction.label}</span>
                    </button>
                    <Suspense fallback={primaryButton}>
                      <LazyMetalFx
                        theme="dark"
                        variant="button"
                        preset="silver"
                        strength={0.42}
                        normalizeHostStyles={false}
                        reflectionTargets={reflectionTargets}
                        disableGlow
                        className="avatar-dialog-metal-action"
                      >
                        {primaryButton}
                      </LazyMetalFx>
                    </Suspense>
                  </div>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>,
        popoverWrapper as Element
      )}
    </>
  );
};
