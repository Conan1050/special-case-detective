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
  shiroko: { bg: '#064e3b', skin: '#fde4cf', hair: '#1e1b2e', outfit: '#15803d', accent: '#4ade80' },
  nongtui: { bg: '#3f2e18', skin: '#9a6338', hair: '#784924', outfit: '#9a6338', accent: '#b87e4f' },
  rita: { bg: '#4c1d95', skin: '#fde4cf', hair: '#3b2314', outfit: '#be185d', accent: '#fbcfe8' },
  conan: { bg: '#0f172a', skin: '#f1c29d', hair: '#090d16', outfit: '#1e293b', accent: '#38bdf8' },
  ton: { bg: '#172554', skin: '#c98a5b', hair: '#1e1b2e', outfit: '#1e3a8a', accent: '#ef4444' },
  frame: { bg: '#451a03', skin: '#9c643b', hair: '#0f172a', outfit: '#d97706', accent: '#f8fafc' },
};

export const PixelCharacterSprite: React.FC<{
  avatarId: PixelAvatarId;
  shocked?: boolean;
  outfitId?: DetectiveOutfitId;
}> = ({ avatarId, shocked = false, outfitId }) => {
  if (avatarId === 'shiroko') {
    return (
      <g>
        <rect x="2" y="12" width="12" height="4" fill="#15803d" />
        <rect x="6" y="12" width="4" height="4" fill="#4ade80" />
        <rect x="1" y="5" width="2" height="5" fill="#1e1b2e" />
        <rect x="2" y="4" width="1" height="2" fill="#4ade80" />
        <rect x="4" y="4" width="8" height="7" fill="#fde4cf" />
        <rect x="6" y="10" width="4" height="2" fill="#fde4cf" />
        <rect x="4" y="2" width="8" height="3" fill="#1e1b2e" />
        <rect x="5" y="7" width="2" height="1" fill="#0f172a" />
        <rect x="9" y="7" width="2" height="1" fill="#0f172a" />
        <rect x="6" y="9" width="4" height="1" fill="#e5989b" />
      </g>
    );
  }
  if (avatarId === 'nongtui') {
    return (
      <g>
        <rect x="2" y="10" width="12" height="6" fill="#9a6338" />
        <rect x="3" y="11" width="10" height="5" fill="#b87e4f" />
        <rect x="4" y="3" width="2" height="2" fill="#784924" />
        <rect x="10" y="3" width="2" height="2" fill="#784924" />
        <rect x="3" y="4" width="10" height="7" fill="#9a6338" />
        <rect x="4" y="8" width="8" height="3" fill="#b87e4f" />
        <rect x="5" y="6" width="2" height="1" fill="#0f172a" />
        <rect x="9" y="6" width="2" height="1" fill="#0f172a" />
        <rect x="7" y="8" width="2" height="1" fill="#451a03" />
        <rect x="13" y="8" width="1" height="1" fill="#bae6fd" />
        <rect x="14" y="9" width="1" height="1" fill="#38bdf8" />
      </g>
    );
  }
  if (avatarId === 'rita') {
    return (
      <g>
        <rect x="2" y="4" width="12" height="12" fill="#3b2314" />
        <rect x="3" y="12" width="10" height="4" fill="#be185d" />
        <rect x="6" y="12" width="4" height="4" fill="#fbcfe8" />
        <rect x="4" y="5" width="8" height="6" fill="#fde4cf" />
        <rect x="6" y="10" width="4" height="2" fill="#fde4cf" />
        <rect x="4" y="3" width="8" height="2" fill="#523320" />
        <rect x="10" y="3" width="2" height="1" fill="#f472b6" />
        <rect x="5" y="7" width="2" height="1" fill="#c99b7c" />
        <rect x="9" y="7" width="2" height="1" fill="#c99b7c" />
        <rect x="5" y="8" width="2" height="1" fill="#0f172a" />
        <rect x="9" y="8" width="2" height="1" fill="#0f172a" />
        <rect x="7" y="10" width="2" height="1" fill="#be185d" />
      </g>
    );
  }
  if (avatarId === 'conan') {
    return (
      <g>
        <rect x="2" y="12" width="12" height="4" fill="#1e293b" />
        <rect x="3" y="11" width="10" height="1" fill="#334155" />
        <rect x="7" y="12" width="2" height="4" fill="#38bdf8" />
        <rect x="4" y="4" width="8" height="7" fill="#f1c29d" />
        <rect x="6" y="10" width="4" height="2" fill="#f1c29d" />
        <rect x="3" y="2" width="4" height="2" fill="#090d16" />
        <rect x="9" y="2" width="4" height="2" fill="#090d16" />
        <rect x="4" y="1" width="2" height="1" fill="#334155" />
        <rect x="10" y="1" width="2" height="1" fill="#334155" />
        <rect x="3" y="4" width="2" height="3" fill="#090d16" />
        <rect x="11" y="4" width="2" height="3" fill="#090d16" />
        <rect x="3" y="6" width="10" height="1" fill="#020617" />
        <rect x="4" y="6" width="3" height="2" fill="#020617" />
        <rect x="9" y="6" width="3" height="2" fill="#020617" />
        <rect x="4" y="6" width="1" height="1" fill="#94a3b8" />
        <rect x="9" y="6" width="1" height="1" fill="#94a3b8" />
        <rect x="7" y="9" width="2" height="1" fill="#e5989b" />
      </g>
    );
  }
  if (avatarId === 'ton') {
    return (
      <g>
        <rect x="2" y="12" width="12" height="4" fill="#1e3a8a" />
        <rect x="6" y="12" width="4" height="4" fill="#f8fafc" />
        <rect x="7" y="12" width="2" height="4" fill="#ef4444" />
        <rect x="4" y="4" width="8" height="7" fill="#c98a5b" />
        <rect x="6" y="10" width="4" height="2" fill="#c98a5b" />
        <rect x="3" y="2" width="10" height="3" fill="#1e1b2e" />
        <rect x="5" y="6" width="2" height="2" fill="#0f172a" />
        <rect x="9" y="6" width="2" height="2" fill="#0f172a" />
        <rect x="6" y="9" width="4" height="1" fill="#ffffff" />
        <rect x="6" y="9" width="1" height="1" fill="#38bdf8" />
        <rect x="8" y="9" width="1" height="1" fill="#38bdf8" />
      </g>
    );
  }
  if (avatarId === 'frame') {
    return (
      <g>
        <rect x="2" y="12" width="12" height="4" fill="#d97706" />
        <rect x="4" y="12" width="8" height="4" fill="#f8fafc" />
        <rect x="4" y="4" width="8" height="7" fill="#9c643b" />
        <rect x="6" y="10" width="4" height="2" fill="#9c643b" />
        <rect x="5" y="1" width="2" height="2" fill="#0f172a" />
        <rect x="8" y="1" width="2" height="2" fill="#0f172a" />
        <rect x="4" y="2" width="8" height="2" fill="#0f172a" />
        <rect x="5" y="7" width="2" height="1" fill="#0f172a" />
        <rect x="9" y="7" width="2" height="1" fill="#0f172a" />
        <rect x="7" y="9" width="2" height="1" fill="#451a03" />
      </g>
    );
  }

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
