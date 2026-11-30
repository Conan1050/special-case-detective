import React, { useState } from 'react';
import {
  DESK_STATION_ITEMS,
  DETECTIVE_OUTFITS,
  OFFICE_UPGRADES,
} from '../data/officeUpgrades';
import type {
  DeskItemId,
  DeskSlotId,
  DeskStationItem,
  DetectiveOutfit,
  DetectiveOutfitId,
  OfficeUpgrade,
  OfficeUpgradeId,
} from '../types/game';
import { PixelAvatar } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface OfficeShopPanelProps {
  cash: number;
  ownedUpgrades: OfficeUpgradeId[];
  ownedOutfits: DetectiveOutfitId[];
  equippedOutfit: DetectiveOutfitId;
  ownedDeskItems: DeskItemId[];
  placedDeskSlots: Partial<Record<DeskSlotId, DeskItemId>>;
  onBuyUpgrade: (upgrade: OfficeUpgrade) => void;
  onBuyOrEquipOutfit: (outfit: DetectiveOutfit) => void;
  onBuyDeskItem: (item: DeskStationItem) => void;
  onPlaceDeskItem: (slot: DeskSlotId, itemId: DeskItemId | null) => void;
  onClose: () => void;
}

export const OfficeShopPanel: React.FC<OfficeShopPanelProps> = ({
  cash,
  ownedUpgrades,
  ownedOutfits,
  equippedOutfit,
  ownedDeskItems,
  placedDeskSlots,
  onBuyUpgrade,
  onBuyOrEquipOutfit,
  onBuyDeskItem,
  onPlaceDeskItem,
  onClose,
}) => {
  const [shopTab, setShopTab] = useState<'perks' | 'station' | 'outfits'>('perks');

  return (
    <div className="pixel-panel drawer-panel">
      <div className="panel-header-row">
        <h3>
          <PixelIcon name="storefront" size={20} /> ร้านแต่งสำนักงาน & ตู้เสื้อผ้านักสืบ
        </h3>
        <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-slate" onClick={onClose}>
          ปิด
        </button>
      </div>

      <div className="shop-tabs-row">
        <button
          type="button"
          className={`pixel-btn pixel-btn-sm ${shopTab === 'perks' ? 'pixel-btn-amber' : 'pixel-btn-slate'}`}
          onClick={() => setShopTab('perks')}
        >
          <PixelIcon name="build" size={15} /> อุปกรณ์ช่วยสืบ (Perks)
        </button>
        <button
          type="button"
          className={`pixel-btn pixel-btn-sm ${shopTab === 'station' ? 'pixel-btn-amber' : 'pixel-btn-slate'}`}
          onClick={() => setShopTab('station')}
        >
          <PixelIcon name="chair" size={15} /> แต่งโต๊ะ Station (3 จุด)
        </button>
        <button
          type="button"
          className={`pixel-btn pixel-btn-sm ${shopTab === 'outfits' ? 'pixel-btn-amber' : 'pixel-btn-slate'}`}
          onClick={() => setShopTab('outfits')}
        >
          <PixelIcon name="checkroom" size={15} /> ชุดนักสืบ ({ownedOutfits.length}/{DETECTIVE_OUTFITS.length})
        </button>
      </div>

      {shopTab === 'perks' && (
        <>
          <p className="shop-subtitle">
            ซื้ออุปกรณ์เสริมด้วยเงิน ($) — ปรากฏบนฉากสำนักงานด้านบนทันทีพร้อมมอบโบนัสติดตัวถาวร!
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
        </>
      )}

      {shopTab === 'station' && (
        <>
          <p className="shop-subtitle">
            ซื้อเฟอร์นิเจอร์แล้วเลือกวางบนโต๊ะนักสืบได้ 3 ตำแหน่ง (ซ้าย / กลาง / ขวา) — ของจะไปตั้งบนฉากออฟฟิศด้านบนทันที!
          </p>
          <div className="shop-grid">
            {DESK_STATION_ITEMS.map((item) => {
              const isOwned = ownedDeskItems.includes(item.id);
              const canAfford = cash >= item.price;
              const currentSlot = (['left', 'center', 'right'] as DeskSlotId[]).find(
                (s) => placedDeskSlots[s] === item.id
              );

              return (
                <div key={item.id} className={`shop-card ${isOwned ? 'shop-owned' : ''}`}>
                  <div className="shop-card-head">
                    <span className="shop-icon">
                      <PixelIcon name={item.icon} size={28} />
                    </span>
                    <div>
                      <div className="shop-name">{item.nameThai}</div>
                      <div className="shop-price">
                        <PixelIcon name="payments" size={16} /> ${item.price.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <p className="shop-perk">{item.descThai}</p>
                  {!isOwned ? (
                    <button
                      type="button"
                      disabled={!canAfford}
                      className={`pixel-btn full-width ${canAfford ? 'pixel-btn-amber' : 'pixel-btn-slate'}`}
                      onClick={() => onBuyDeskItem(item)}
                    >
                      {canAfford ? `ซื้อเฟอร์นิเจอร์ ($${item.price})` : `เงินไม่พอ (ขาด $${item.price - cash})`}
                    </button>
                  ) : (
                    <div className="desk-slot-btns">
                      {(['left', 'center', 'right'] as DeskSlotId[]).map((slot) => {
                        const label = slot === 'left' ? 'วางซ้าย' : slot === 'center' ? 'วางกลาง' : 'วางขวา';
                        const active = currentSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            className={`pixel-btn pixel-btn-sm ${active ? 'pixel-btn-green' : 'pixel-btn-slate'}`}
                            onClick={() => onPlaceDeskItem(slot, active ? null : item.id)}
                          >
                            {active ? `✓ ${label}` : label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {shopTab === 'outfits' && (
        <>
          <p className="shop-subtitle">
            ซื้อและเปลี่ยนชุดนักสืบของคุณ — รูปโปรไฟล์และตัวละครในฉากจะเปลี่ยนตามชุดที่สวมใส่ทันที!
          </p>
          <div className="shop-grid">
            {DETECTIVE_OUTFITS.map((o) => {
              const isOwned = ownedOutfits.includes(o.id);
              const isEquipped = equippedOutfit === o.id;
              const canAfford = cash >= o.price;

              return (
                <div key={o.id} className={`shop-card ${isEquipped ? 'shop-owned' : ''}`}>
                  <div className="shop-card-head">
                    <PixelAvatar avatarId="detective" size={52} outfitId={o.id} />
                    <div>
                      <div className="shop-name">{o.nameThai}</div>
                      <div className="shop-price">
                        {o.price === 0 ? 'ชุดเริ่มต้น (ฟรี)' : `$${o.price.toLocaleString()}`}
                      </div>
                    </div>
                  </div>
                  <p className="shop-perk">{o.descThai}</p>
                  <button
                    type="button"
                    disabled={!isOwned && !canAfford}
                    className={`pixel-btn full-width ${
                      isEquipped
                        ? 'pixel-btn-green'
                        : isOwned
                        ? 'pixel-btn-primary'
                        : canAfford
                        ? 'pixel-btn-amber'
                        : 'pixel-btn-slate'
                    }`}
                    onClick={() => onBuyOrEquipOutfit(o)}
                  >
                    {isEquipped ? (
                      <>
                        <PixelIcon name="check_circle" size={16} /> กำลังสวมใส่
                      </>
                    ) : isOwned ? (
                      'สวมใส่ชุดนี้'
                    ) : canAfford ? (
                      `ซื้อชุดนี้ ($${o.price})`
                    ) : (
                      `เงินไม่พอ (ขาด $${o.price - cash})`
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
