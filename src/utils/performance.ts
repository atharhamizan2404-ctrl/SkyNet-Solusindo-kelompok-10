// Performance & Adaptive Device Profiler for SkyNet Solusindo
export interface DeviceProfile {
  isMobile: boolean;
  isLowPower: boolean;
  dpr: number;
  particleCount: number;
  globeRings: number;
  reducedMotion: boolean;
}

export function getDeviceProfile(): DeviceProfile {
  if (typeof window === 'undefined') {
    return {
      isMobile: false,
      isLowPower: false,
      dpr: 1,
      particleCount: 200,
      globeRings: 2,
      reducedMotion: false,
    };
  }

  const isMobile = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency || 4;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Detect low power devices (<= 4 cores or mobile or small screen)
  const isLowPower = isMobile || cores <= 4 || reducedMotion;

  // Never exceed 1.5 DPR to prevent 4K/Retina GPU thermal thrashing
  const rawDpr = window.devicePixelRatio || 1;
  const dpr = isLowPower ? 1 : Math.min(rawDpr, 1.5);

  const particleCount = reducedMotion ? 40 : isLowPower ? 120 : 280;
  const globeRings = isLowPower ? 1 : 2;

  return {
    isMobile,
    isLowPower,
    dpr,
    particleCount,
    globeRings,
    reducedMotion,
  };
}

