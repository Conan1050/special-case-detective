import React from 'react';
import type { DeskItemId, DeskSlotId, OfficeUpgradeId } from '../types/game';

interface PixelSceneBannerProps {
  ownedUpgrades: OfficeUpgradeId[];
  placedDeskSlots?: Partial<Record<DeskSlotId, DeskItemId>>;
}

function renderDeskItem(itemId: DeskItemId | undefined, x: number) {
  if (!itemId) return null;
  switch (itemId) {
    case 'potted_plant':
      return (
        <g transform={`translate(${x}, 10)`}>
          <rect x="1" y="3" width="3" height="2" fill="#b45309" />
          <rect x="2" y="1" width="1" height="2" fill="#22c55e" />
          <rect x="1" y="2" width="1" height="1" fill="#4ade80" />
          <rect x="3" y="2" width="1" height="1" fill="#16a34a" />
        </g>
      );
    case 'typewriter':
      return (
        <g transform={`translate(${x}, 10)`}>
          <rect x="0" y="2" width="5" height="3" fill="#334155" />
          <rect x="1" y="0" width="3" height="2" fill="#f8fafc" />
          <rect x="1" y="3" width="3" height="1" fill="#94a3b8" />
        </g>
      );
    case 'gramophone':
      return (
        <g transform={`translate(${x}, 10)`}>
          <rect x="0" y="3" width="5" height="2" fill="#78350f" />
          <rect x="1" y="1" width="2" height="2" fill="#facc15" />
          <rect x="2" y="0" width="3" height="2" fill="#fbbf24" />
        </g>
      );
    case 'globe':
      return (
        <g transform={`translate(${x}, 10)`}>
          <rect x="1" y="4" width="3" height="1" fill="#d97706" />
          <rect x="1" y="1" width="3" height="3" fill="#0284c7" />
          <rect x="2" y="1" width="1" height="2" fill="#4ade80" />
        </g>
      );
  }
}

export const PixelSceneBanner: React.FC<PixelSceneBannerProps> = ({
  ownedUpgrades,
  placedDeskSlots = {},
}) => {
  const has = (id: OfficeUpgradeId) => ownedUpgrades.includes(id);

  return (
    <div className="pixel-scene-banner" aria-hidden="true">
      <svg
        viewBox="0 0 64 16"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
        className="pixel-scene-svg"
      >
        {/* Cozy Wood & Brick Detective Office Wall */}
        <rect width="64" height="16" fill="#2d1e18" />
        <rect x="0" y="12" width="64" height="4" fill="#432818" />
        <rect x="0" y="11" width="64" height="1" fill="#6f4518" />

        {/* Night Window with City Lights */}
        <rect x="3" y="2" width="11" height="8" fill="#0f172a" />
        <rect x="2" y="1" width="13" height="1" fill="#8b5a2b" />
        <rect x="2" y="10" width="13" height="1" fill="#8b5a2b" />
        <rect x="2" y="2" width="1" height="8" fill="#8b5a2b" />
        <rect x="14" y="2" width="1" height="8" fill="#8b5a2b" />
        <rect x="8" y="2" width="1" height="8" fill="#8b5a2b" />
        <rect x="4" y="3" width="2" height="2" fill="#facc15" />
        <rect x="10" y="6" width="1" height="3" fill="#38bdf8" />
        <rect x="11" y="4" width="2" height="2" fill="#fde047" />

        {/* Upgrade: Bookshelf on Left Wall */}
        {has('bookshelf') && (
          <g>
            <rect x="16" y="2" width="7" height="9" fill="#5c3a21" />
            <rect x="17" y="3" width="5" height="3" fill="#2b1b12" />
            <rect x="17" y="7" width="5" height="3" fill="#2b1b12" />
            <rect x="17" y="4" width="1" height="2" fill="#ef4444" />
            <rect x="18" y="3" width="1" height="3" fill="#38bdf8" />
            <rect x="20" y="4" width="1" height="2" fill="#facc15" />
            <rect x="17" y="8" width="1" height="2" fill="#4ade80" />
            <rect x="19" y="7" width="2" height="3" fill="#a78bfa" />
          </g>
        )}

        {/* Corkboard / Case Board (expands if big_board is owned!) */}
        <rect
          x={has('big_board') ? 24 : 25}
          y="2"
          width={has('big_board') ? 21 : 17}
          height="8"
          fill="#b47b44"
        />
        <rect
          x={has('big_board') ? 23 : 24}
          y="1"
          width={has('big_board') ? 23 : 19}
          height="1"
          fill="#5c3a21"
        />
        <rect
          x={has('big_board') ? 23 : 24}
          y="10"
          width={has('big_board') ? 23 : 19}
          height="1"
          fill="#5c3a21"
        />
        <rect x={has('big_board') ? 23 : 24} y="2" width="1" height="8" fill="#5c3a21" />
        <rect x={has('big_board') ? 45 : 42} y="2" width="1" height="8" fill="#5c3a21" />
        <rect x="26" y="3" width="4" height="4" fill="#fef3c7" />
        <rect x="27" y="3" width="1" height="1" fill="#ef4444" />
        <rect x="32" y="4" width="5" height="4" fill="#e0f2fe" />
        <rect x="34" y="4" width="1" height="1" fill="#ef4444" />
        <rect x="38" y="3" width="3" height="3" fill="#dcfce7" />
        <rect x="28" y="4" width="6" height="1" fill="#ef4444aa" />
        {has('big_board') && (
          <>
            <rect x="41" y="5" width="3" height="4" fill="#fde68a" />
            <rect x="36" y="5" width="6" height="1" fill="#ef4444aa" />
          </>
        )}

        {/* Upgrade: Coffee Machine on Counter */}
        {has('coffee_machine') && (
          <g>
            <rect x="47" y="7" width="4" height="4" fill="#475569" />
            <rect x="48" y="8" width="2" height="2" fill="#0f172a" />
            <rect x="48" y="10" width="2" height="1" fill="#f8fafc" />
            <rect x="48" y="5" width="1" height="1" fill="#e2e8f088" />
            <rect x="49" y="4" width="1" height="1" fill="#e2e8f066" />
          </g>
        )}

        {/* Upgrade: Brass Desk Lamp (brighter warm glow when owned!) */}
        <rect x="53" y="9" width="3" height="2" fill={has('brass_lamp') ? '#f59e0b' : '#92400e'} />
        <rect x="54" y="7" width="1" height="2" fill={has('brass_lamp') ? '#fbbf24' : '#b45309'} />
        <rect x="52" y="5" width="5" height="2" fill={has('brass_lamp') ? '#fde047' : '#d97706'} />
        {has('brass_lamp') && <rect x="50" y="7" width="9" height="5" fill="#fef08a33" />}

        {/* Upgrade: Office Tuxedo Cat */}
        {has('office_cat') && (
          <g>
            <rect x="29" y="12" width="4" height="2" fill="#0f172a" />
            <rect x="32" y="11" width="2" height="2" fill="#0f172a" />
            <rect x="32" y="10" width="1" height="1" fill="#0f172a" />
            <rect x="33" y="10" width="1" height="1" fill="#0f172a" />
            <rect x="33" y="11" width="1" height="1" fill="#facc15" />
            <rect x="28" y="11" width="1" height="2" fill="#0f172a" />
            <rect x="30" y="13" width="2" height="1" fill="#f8fafc" />
          </g>
        )}

        {/* Police Badge Wall Plaque */}
        <rect x="59" y="3" width="3" height="4" fill="#facc15" />
        <rect x="60" y="4" width="1" height="2" fill="#1d4ed8" />

        {/* Heartopia-style Placed Desk Station Items */}
        {renderDeskItem(placedDeskSlots.left, 7)}
        {renderDeskItem(placedDeskSlots.center, 22)}
        {renderDeskItem(placedDeskSlots.right, 41)}
      </svg>
    </div>
  );
};
