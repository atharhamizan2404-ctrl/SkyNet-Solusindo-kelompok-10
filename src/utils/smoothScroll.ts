import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let visibilityHandler: (() => void) | null = null;

export function initSmoothScroll(): Lenis | null {
  if (typeof window === 'undefined') return null;

  // Clean up any existing instance first
  destroySmoothScroll();

  // If user prefers reduced motion or on small mobile phone touchscreens, use native smooth scroll
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobileScreen = window.innerWidth < 768;
  const isMobileUA = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const isTouchOnly = window.matchMedia('(pointer: coarse) and (hover: none)').matches;

  if (prefersReduced || (isMobileScreen && (isMobileUA || isTouchOnly))) {
    // Keep standard browser scrolling on pure mobile phone screens to ensure 0 lag and 100% native responsiveness
    return null;
  }

  try {
    lenisInstance = new Lenis({
      duration: 1.0, // Natural cinematic editorial glide
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -9 * t)),
      smoothWheel: true,
      syncTouch: false, // Do not intercept native touchpad momentum
      wheelMultiplier: 0.95,
      infinite: false,
    });

    // Synchronize Lenis scroll with GSAP ScrollTrigger
    lenisInstance.on('scroll', ScrollTrigger.update);

    // Single unified RAF loop via GSAP ticker
    tickerCallback = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);

    // Enable GSAP lag smoothing to absorb GC hiccups gracefully
    gsap.ticker.lagSmoothing(500, 33);

    // Pause scroll/animations when tab is inactive to eliminate CPU usage
    visibilityHandler = () => {
      if (document.hidden) {
        lenisInstance?.stop();
        gsap.ticker.sleep();
      } else {
        lenisInstance?.start();
        gsap.ticker.wake();
      }
    };
    document.addEventListener('visibilitychange', visibilityHandler);

    return lenisInstance;
  } catch (err) {
    console.warn('Smooth scroll fallback to native:', err);
    return null;
  }
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollToTarget(target: string | HTMLElement, offset: number = -70): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset,
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -8 * t)),
    });
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

export function resetScrollToTop(): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate: true });
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

export function destroySmoothScroll(): void {
  if (visibilityHandler) {
    document.removeEventListener('visibilitychange', visibilityHandler);
    visibilityHandler = null;
  }

  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }

  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }

  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}
