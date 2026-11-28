import React from 'react';
import { OFFICE_UPGRADES } from '../data/officeUpgrades';
import type { OfficeUpgrade, OfficeUpgradeId } from '../types/game';
import { PixelIcon } from './PixelIcon';

interface OfficeShopPanelProps {
  cash: number;
  ownedUpgrades: OfficeUpgradeId[];
  onBuyUpgrade: (upgrade: OfficeUpgrade) => void;
  onClose: () => void;
}

export const OfficeShopPanel: React.FC<OfficeShopPanelProps> = ({
  cash,
  ownedUpgrades,
  onBuyUpgrade,
  onClose,
}) => {
  return (
    <div className="pixel-panel drawer-panel">
      <div className="panel-header-row">
        <h3>
          <PixelIcon name="storefront" size={20} /> ร้านแต่งสำนักงานนักสืบ (Cozy Pixel Office Shop)
        </h3>
        <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-slate" onClick={onClose}>
          ปิด
        </button>
      </div>
      <p className="shop-subtitle">
        ซื้อเฟอร์นิเจอร์และอุปกรณ์ด้วยเงิน ($) — ของที่ซื้อจะปรากฏบนฉากสำนักงานด้านบนทันทีพร้อมมอบโบนัสติดตัวถาวร!
      </p>

      <div className="shop-grid">
        {OFFICE_UPGRADES.map((u) => {
          const isOwned = ownedUpgrades.includes(u.id);
          const canAfford = cash >= u.price;

          return (
            <div key={u.id} className={`shop-card ${isOwned ? 'shop-owned' : ''}`}>
              <div className="shop-card-head">
                <span className="shop-icon">
                  <PixelIcon name={u.icon} size={28} />
                </span>
                <div>
                  <div className="shop-name">{u.nameThai}</div>
                  <div className="shop-price">
                    <PixelIcon name="payments" size={16} /> ${u.price.toLocaleString()}
                  </div>
                </div>
              </div>
              <p className="shop-perk">{u.perkThai}</p>
              <button
                type="button"
                disabled={isOwned || !canAfford}
                className={`pixel-btn full-width ${
                  isOwned ? 'pixel-btn-green' : canAfford ? 'pixel-btn-amber' : 'pixel-btn-slate'
                }`}
                onClick={() => onBuyUpgrade(u)}
              >
                {isOwned ? (
                  <>
                    <PixelIcon name="check_circle" size={16} /> ติดตั้งในออฟฟิศแล้ว
                  </>
                ) : canAfford ? (
                  <>
                    <PixelIcon name="shopping_cart" size={16} /> ซื้อติดตั้ง (${u.price})
                  </>
                ) : (
                  <>
                    <PixelIcon name="lock" size={16} /> เงินไม่พอ (ขาด ${u.price - cash})
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
