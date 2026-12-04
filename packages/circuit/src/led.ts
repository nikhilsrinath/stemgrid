// The LED model: a Shockley diode junction in series with a resistance, with parameters per colour fitted
// so the forward voltage at 20 mA matches a typical 5 mm LED.
import type { LedColor } from './types.ts';

/** Thermal voltage at room temperature (V). */
export const VT = 0.02585;
/** Current for full brightness (A). */
export const LED_FULL_AMPS = 0.02;

/** Forward voltage at 20 mA, ideality factor and series resistance per colour. */
const FIT: Record<LedColor, { vf: number; n: number; Rs: number }> = {
  red: { vf: 1.9, n: 2.0, Rs: 10 },
  yellow: { vf: 2.0, n: 2.0, Rs: 10 },
  green: { vf: 2.1, n: 2.0, Rs: 10 },
  blue: { vf: 3.0, n: 2.6, Rs: 12 },
  white: { vf: 3.0, n: 2.6, Rs: 12 },
};

/** Is (saturation current, A), n (ideality) and Rs (series resistance, Ω) per colour. */
export const LED_MODEL: Record<LedColor, { Is: number; n: number; Rs: number }> = Object.fromEntries(
  (Object.keys(FIT) as LedColor[]).map(c => {
    const { vf, n, Rs } = FIT[c];
    const Is = LED_FULL_AMPS / (Math.exp((vf - LED_FULL_AMPS * Rs) / (n * VT)) - 1);
    return [c, { Is, n, Rs }];
  }),
) as Record<LedColor, { Is: number; n: number; Rs: number }>;

/** How bright an LED looks, 0..1, from its current: dark below 0.05 mA, full at 20 mA, perceptual in between. */
export function ledBrightness(current: number): number {
  if (!(current > 5e-5)) return 0;
  return Math.min(1, Math.sqrt(current / LED_FULL_AMPS));
}

/** SPICE's junction-voltage limiting: keeps a Newton step from jumping far up the exponential. */
export function limitJunction(vNew: number, vOld: number, nVt: number, Is: number): { v: number; limited: boolean } {
  const vcrit = nVt * Math.log(nVt / (Math.SQRT2 * Is));
  if (vNew > vcrit && Math.abs(vNew - vOld) > 2 * nVt) {
    if (vOld > 0) {
      const arg = 1 + (vNew - vOld) / nVt;
      return { v: arg > 0 ? vOld + nVt * Math.log(arg) : vcrit, limited: true };
    }
    return { v: nVt * Math.log(vNew / nVt), limited: true };
  }
  return { v: vNew, limited: false };
}

/** Junction current and its slope at vd, with the exponential continued as a straight line past a cap
 *  so a wild guess can't overflow. */
export function junction(vd: number, Is: number, nVt: number): { i: number; g: number } {
  const cap = 40;
  const x = vd / nVt;
  if (x > cap) {
    const e = Math.exp(cap);
    return { i: Is * (e * (1 + x - cap) - 1), g: (Is * e) / nVt };
  }
  const e = Math.exp(x);
  return { i: Is * (e - 1), g: (Is * e) / nVt };
}
