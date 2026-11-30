import React from 'react';
import { OUTFIT_MAP } from '../data/officeUpgrades';
import type { DetectiveOutfitId, PixelAvatarId } from '../types/game';

interface PixelAvatarProps {
  avatarId: PixelAvatarId;
  size?: number;
  className?: string;
  outfitId?: DetectiveOutfitId;
}

interface Palette {
  bg: string;
  skin: string;
  hair: string;
  outfit: string;
  accent: string;
  hat?: string;
  glasses?: string;
}

const AVATAR_PALETTES: Record<PixelAvatarId, Palette> = {
  detective: {
    bg: '#1e293b',
    skin: '#f3c6a5',
    hair: '#4a3525',
    outfit: '#9a7b56',
    accent: '#d97706',
    hat: '#785a3c',
  },
  chief: {
    bg: '#172554',
    skin: '#e8b490',
    hair: '#94a3b8',
    outfit: '#1d4ed8',
    accent: '#facc15',
    hat: '#1e3a8a',
  },
  hacker: {
    bg: '#0f172a',
    skin: '#f5d0b5',
    hair: '#06b6d4',
    outfit: '#334155',
    accent: '#22d3ee',
    glasses: '#38bdf8',
  },
  accountant: {
    bg: '#27272a',
    skin: '#f2c2a0',
    hair: '#7c2d12',
    outfit: '#be123c',
    accent: '#fda4af',
    glasses: '#e2e8f0',
  },
  diplomat: {
    bg: '#2e1065',
    skin: '#e5b28e',
    hair: '#cbd5e1',
    outfit: '#312e81',
    accent: '#c084fc',
  },
  butler: {
    bg: '#1c1917',
    skin: '#eac0a2',
    hair: '#64748b',
    outfit: '#0f172a',
    accent: '#f8fafc',
    glasses: '#facc15',
  },
  smuggler: {
    bg: '#14532d',
    skin: '#d49a73',
    hair: '#1e293b',
    outfit: '#3f6212',
    accent: '#a3e635',
    hat: '#365314',
  },
  chemist: {
    bg: '#064e3b',
    skin: '#f3cbb0',
    hair: '#1e1b4b',
    outfit: '#e2e8f0',
    accent: '#34d399',
    glasses: '#6ee7b7',
  },
  executive: {
    bg: '#3f1d28',
    skin: '#ecc1a1',
    hair: '#292524',
    outfit: '#1e293b',
    accent: '#f43f5e',
  },
  guard: {
    bg: '#1f2937',
    skin: '#d9a07b',
    hair: '#374151',
    outfit: '#1e40af',
    accent: '#93c5fd',
    hat: '#172554',
  },
};

export const PixelCharacterSprite: React.FC<{
  avatarId: PixelAvatarId;
  shocked?: boolean;
  outfitId?: DetectiveOutfitId;
}> = ({ avatarId, shocked = false, outfitId }) => {
  const base = AVATAR_PALETTES[avatarId];
  const custom = avatarId === 'detective' && outfitId ? OUTFIT_MAP[outfitId] : null;
  const p = custom ? { ...base, hat: custom.hat, outfit: custom.outfit, accent: custom.accent } : base;

  return (
    <g>
      {/* Shoulders / Outfit */}
      <rect x="2" y="12" width="12" height="4" fill={p.outfit} />
      <rect x="3" y="11" width="10" height="1" fill={p.outfit} />
      {/* Collar / Tie / Accent */}
      <rect x="6" y="12" width="4" height="4" fill="#f8fafc22" />
      <rect x="7" y="12" width="2" height="4" fill={p.accent} />

      {/* Neck & Head */}
      <rect x="6" y="10" width="4" height="2" fill={p.skin} />
      <rect x="4" y="4" width="8" height="7" fill={p.skin} />
      <rect x="5" y="11" width="6" height="1" fill={p.skin} />

      {/* Hair */}
      <rect x="4" y="3" width="8" height="2" fill={p.hair} />
      <rect x="3" y="4" width="1" height="4" fill={p.hair} />
      <rect x="12" y="4" width="1" height="4" fill={p.hair} />

      {/* Optional Hat (Detective / Chief / Guard / Smuggler) */}
      {p.hat && (
        <>
          <rect x="3" y="2" width="10" height="2" fill={p.hat} />
          <rect x="2" y="4" width="12" height="1" fill={p.hat} />
          <rect x="5" y="3" width="6" height="1" fill={p.accent} />
        </>
      )}

      {/* Eyes */}
      <rect x="5" y="6" width="2" height="2" fill="#0f172a" />
      <rect x="9" y="6" width="2" height="2" fill="#0f172a" />
      <rect x="5" y="6" width="1" height="1" fill="#ffffff" />
      <rect x="9" y="6" width="1" height="1" fill="#ffffff" />

      {/* Optional Glasses / Visor */}
      {p.glasses && (
        <>
          <rect x="4" y="6" width="3" height="2" fill="none" stroke={p.glasses} strokeWidth="0.4" />
          <rect x="9" y="6" width="3" height="2" fill="none" stroke={p.glasses} strokeWidth="0.4" />
          <rect x="7" y="6" width="2" height="1" fill={p.glasses} />
        </>
      )}

      {/* Mouth */}
      {shocked ? (
        <rect x="7" y="9" width="2" height="2" fill="#7f1d1d" />
      ) : (
        <rect x="7" y="9" width="2" height="1" fill="#9a5b42" />
      )}
    </g>
  );
};

export const PixelAvatar: React.FC<PixelAvatarProps> = ({
  avatarId,
  size = 96,
  className = '',
  outfitId,
}) => {
  const p = AVATAR_PALETTES[avatarId];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`pixel-avatar ${className}`}
      aria-label={avatarId}
    >
      {/* Background */}
      <rect width="16" height="16" fill={p.bg} />
      <rect x="0" y="0" width="16" height="1" fill="#00000033" />
      <rect x="0" y="15" width="16" height="1" fill="#00000055" />
      <PixelCharacterSprite avatarId={avatarId} outfitId={outfitId} />
    </svg>
  );
};
