import type { ReactNode } from 'react';
import type { CityId } from '../game/types.ts';
import { INK } from './kit.tsx';

/**
 * What a taxi looks like from above, pointing right, 28 long and 16 wide. Every city has its own.
 * The roof is the driver's colour, so you can still tell whose it is.
 */

const TAXIS: Record<CityId, (color: string) => ReactNode> = {
  // The City Standard: dented at the back, and there's something hanging from the mirror.
  normal: (color) => (
    <>
      <path d="M-15.5-5.500h3v11h-3z" fill="var(--steel)" strokeWidth={1.6} />
      <rect x={-13.5} y={-8} width={27.5} height={16} rx={5.5} fill="var(--cab)" />
      <path d="M4.5-6.300c3.6 2 3.6 10.6 0 12.600L2.5 5v-10z" fill="#fff" strokeWidth={1.5} />
      <path d="M-9.5-5.800c-1.6 3-1.6 8.6 0 11.600l1.8-1.200v-9.200z" fill="#fff" strokeWidth={1.5} />
      <rect x={-7} y={-5.2} width={9.6} height={10.4} rx={2.2} fill={color} strokeWidth={1.6} />
      <rect x={-4} y={-2.8} width={3.6} height={5.6} rx={0.9} fill="var(--cream)" strokeWidth={1.3} />
      <path d="M12.5-5.500v2.400M12.5 3.100v2.4" stroke="#fff" strokeWidth={1.8} />
      <path d="M-11.5 5.800l3.5.900M7-7l2.6.6" stroke="var(--maroon)" strokeWidth={0.9} />
      <circle cx={5.3} cy={0.2} r={0.9} fill="var(--go)" stroke="none" />
    </>
  ),
  // The Metroplex Interceptor: a wedge with the lights left on.
  future: (color) => (
    <>
      <rect x={-16} y={-10} width={31} height={20} rx={9} fill="#00e5ff" stroke="none" opacity={0.34} />
      <path d="M-14-6c0-1.6 1-2.2 2.5-2.200H4L14.5-3.200v6.400L4 8.200h-15.500c-1.5 0-2.5-.6-2.5-2.200z" fill="#465060" />
      <path d="M3-6.200l7 3.600v5.200L3 6.200c1.3-4 1.3-8.4 0-12.400z" fill="#9cf3ff" strokeWidth={1.5} />
      <path d="M-12.5-6.200H0M-12.5 6.200H0" stroke="#00e5ff" strokeWidth={1.7} />
      <rect x={-9.5} y={-4.4} width={9.6} height={8.8} rx={1.4} fill={color} strokeWidth={1.6} />
      <path d="M-6.7-1.500h4v3h-4z" fill="#ff2f92" strokeWidth={1.2} />
      <path d="M13-2.700v1.700M13 1v1.7" stroke="#fff" strokeWidth={1.7} />
      <circle cx={-12} r={1.3} fill="#c6ff2e" stroke="none" />
    </>
  ),
  // The Enchanted Carriage: the horse is wood, and has had enough.
  fantasy: (color) => (
    <>
      <path d="M-9.5-9.600h5.500M-9.5 9.600h5.500M4-9.600h5M4 9.600h5" strokeWidth={3} />
      <path d="M-13-4c0-3 2-4.3 4.5-4.300H6c3.3 0 5.3 2 5.3 5V3.300c0 3-2 5-5.3 5H-8.500C-11 8.3-13 7-13 4z" fill="#6b2f63" />
      <path d="M-10.5-5.700H6c2 0 3 1.2 3 2.800v5.800c0 1.6-1 2.8-3 2.800h-16.5" stroke="#e5a93a" strokeWidth={1.2} fill="none" />
      <path d="M11-2.200c2.4-.7 3.7-2.2 6.2-1.6 1.5.5 1.5 2.3.3 3.2 1.2 1.4.7 3.4-1 3.5-2.2.1-3.4-.5-5.5-.8z" fill="#a8703d" strokeWidth={1.5} />
      <rect x={-7.5} y={-4.2} width={10.4} height={8.4} rx={2.8} fill={color} strokeWidth={1.6} />
      <circle cx={-2.3} r={2} fill="#ffd447" strokeWidth={1.3} />
      <circle cx={9.5} cy={-6.3} r={1.7} fill="#ffe27a" strokeWidth={1.2} />
      <circle cx={9.5} cy={6.3} r={1.7} fill="#ffe27a" strokeWidth={1.2} />
    </>
  ),
  // The Municipal Bathysphere: watertight, which the brochure says is a comfort.
  eldritch: (color) => (
    <>
      <path d="M-11-3.500l-4.500-3.500v14l4.500-3.500zM-13 0h-4" fill="#b98a35" strokeWidth={1.6} />
      <path d="M-5-8.200v-1.800h5v1.800M-5 8.200v1.800h5v-1.800" fill="#b98a35" strokeWidth={1.6} />
      <path d="M-12 0c0-5.500 4-8.600 9.500-8.600H2C8.500-8.600 13-5 13 0S8.500 8.600 2 8.600h-4.500C-8 8.600-12 5.500-12 0z" fill="#2f7f7c" />
      <path d="M7-7.200c2 4.500 2 9.900 0 14.400" stroke="#d9b25a" strokeWidth={1.4} />
      <path d="M8.300-4.200c4 1.200 4 7.200 0 8.400z" fill="#d6fbe6" strokeWidth={1.5} />
      <rect x={-8.5} y={-5} width={12} height={10} rx={4.6} fill={color} strokeWidth={1.6} />
      <rect x={-4.6} y={-2.7} width={4} height={5.4} rx={1} fill="#fff3d0" strokeWidth={1.3} />
      <circle cx={14} r={1.9} fill="#b6f04a" strokeWidth={1.3} />
    </>
  ),
};

export const Taxi = ({ city, color }: { city: CityId; color: string }) => (
  <g fill="none" stroke={INK} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
    {TAXIS[city](color)}
  </g>
);
