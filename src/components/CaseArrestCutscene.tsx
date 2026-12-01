import React, { useEffect, useState } from 'react';
import { CATEGORY_META } from '../data/cases';
import type { DetectiveCase, Suspect } from '../types/game';
import { playPixelSfx } from '../utils/audio';
import { PixelCharacterSprite } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface CaseArrestCutsceneProps {
  caseItem: DetectiveCase;
  culprit: Suspect;
  soundEnabled: boolean;
  onFinish: () => void;
}

const ARREST_CAPTIONS: Record<string, [string, string, string]> = {
  'case-cyber-01': [
    'ผู้กำกับและคุณบุกห้อง 408 โรงแรมแกรนด์! พบ Victor Vance กำลังดูดข้อมูลผ่าน VPN!',
    'ล็อกตัว Victor Vance พร้อมยึดแล็ปท็อปของกลางและรหัสผ่านฐานข้อมูลคืนครบ!',
    'จับกุมผู้ต้องหาตัวจริงสำเร็จ! ส่งตัว Victor Vance ขึ้นรถตำรวจดำเนินคดี!',
  ],
  'case-finance-01': [
    'ดักหน้าลิฟต์ตึก BlueWater! Claire Bennett กำลังหอบกระเป๋าเอกสาร $45,000 หนี!',
    'ล็อกตัว Claire Bennett พร้อมอายัดยอดโอน $45,000 จากบัญชีต่างประเทศคืนบริษัท!',
    'ปิดคดีทุจริตทางการเงินสำเร็จ! อายัดทรัพย์สินและส่งตัว Claire ดำเนินคดีเรียบร้อย!',
  ],
  'case-intl-01': [
    'ฉายไฟสปอตไลต์ลานบินโซน C! ดักจับ Julian Sterling ขณะจะขนลังไม้ขึ้นเครื่อง!',
    'ล็อกตัว Julian Sterling พร้อมเปิดลังยึดวัตถุโบราณผิดกฎหมายคืนกรมศุลกากร!',
    'รถสายตรวจศุลกากรเข้าควบคุมพื้นที่! ส่งตัว Julian Sterling ดำเนินคดีข้ามชาติ!',
  ],
  'case-narcotics-01': [
    'ปิดล้อมท่าเรือ Pier 9! พบ Dr. Helena Wu กำลังปลอมป้ายสารเคมีข้างกระสอบกาแฟ!',
    'ล็อกตัว Dr. Helena Wu พร้อมตรวจยึดขวดสารสังเคราะห์ Batch #404 ทั้งหมด!',
    'เรือตรวจการณ์ตำรวจน้ำคุมตัว Dr. Helena Wu ออกจากท่าเรือดำเนินคดีแล้ว!',
  ],
  'case-murder-01': [
    'ดักจับ Sebastian Graves หน้าทางลับหลังชั้นหนังสือคฤหาสน์ Redwood!',
    'ล็อกตัว Sebastian Graves พร้อมยึดกุญแจมาสเตอร์และพินัยกรรมคืนครบ!',
    'รถตำรวจหน้าประตูคฤหาสน์ Redwood คุมตัว Sebastian Graves ดำเนินคดีฆาตกรรม!',
  ],
  'case-cyber-02': [
    'บุกร้านกาแฟ Bean & Byte ยามเช้า! พบ Leo มุดโต๊ะกำลังถอดปลั๊กเราเตอร์หนี!',
    'ล็อกตัว Leo พร้อมยึดแล็ปท็อปและกู้คืนสัญญาณ Wi-Fi ให้ร้านกาแฟกลับมาเขียวปกติ!',
    'ปิดคดีป่วน Wi-Fi ร้านกาแฟเรียบร้อย! ส่งตัว Leo ไปรับทราบข้อกล่าวหาแล้ว!',
  ],
  'case-narcotics-02': [
    'ขวางทางหนีกลางซอย Sunny Village! ดักจับไรเดอร์ Pete พร้อมรถส่งของและกล่องยา!',
    'ล็อกตัว Pete พร้อมตรวจยึดกล่องพัสดุสีขาวของกลางจากบ้านเลขที่ 24 คืนครบ!',
    'รถสายตรวจหมู่บ้านคุมตัว Pete ออกจากซอยไปสอบสวนขยายผลเรียบร้อย!',
  ],
  'case-murder-02': [
    'บุกร้านเบเกอรี่ Sweet Crumb! Max ลื่นคราบแยมสตรอว์เบอร์รีพร้อมกล่องเค้กในมือ!',
    'จับตัว Max ได้คาหนังคาเขา! เชฟ Paul ยิ้มโล่งอกได้กล่องเค้กช็อกโกแลตคืน!',
    'ปิดคดีฮาๆ ประจำวัน! Max โดนลงโทษใส่ผ้ากันเปื้อนเช็ดพื้นร้านชดใช้ความผิด!',
  ],
  'event-case-01': [
    'ชี้ตัวผิดหมดเลย! นักสืบเดินคอตกวนหาหลักฐานในห้อง VIP อีกรอบ...',
    'แผละ!! นักสืบเดินเหยียบกองอึของน้องตุ้ยกลางห้อง — แต่มีแสงสีทองแฟลชไดร์ฟโผล่ออกมา!!',
    'ล้างเปิดดูเจอข้อมูลพันล้านครบ 100%! ไม่มีคนร้าย... น้องตุ้ยแค่เผลอกินเข้าไปเอง!!',
  ],
};

function SirenWindow({ x = 3, y = 3 }: { x?: number; y?: number }) {
  return (
    <g>
      <rect x={x} y={y} width="12" height="6" fill="#090d16" />
      <rect x={x + 1} y={y + 1} width="5" height="4" fill="#ef4444" opacity="0.65" style={{ animation: 'ledBlink 0.45s infinite' }} />
      <rect x={x + 6} y={y + 1} width="5" height="4" fill="#38bdf8" opacity="0.65" style={{ animation: 'sirenAlt 0.45s infinite' }} />
    </g>
  );
}

function Handcuffs({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="10" height="1" fill="#94a3b8" />
      <rect x={x + 2} y={y - 1} width="2" height="2" fill="#e2e8f0" />
      <rect x={x + 6} y={y - 1} width="2" height="2" fill="#e2e8f0" />
    </g>
  );
}

function renderArrestArtwork(caseId: string, phase: 1 | 2 | 3, culprit: Suspect) {
  if (caseId === 'event-case-01') {
    if (phase === 1) {
      return (
        <g>
          {/* Phase 1: Grand VIP Studio Hall with Chandelier & Red Carpet */}
          <rect width="64" height="20" fill="#1e1b2e" />
          <rect y="20" width="64" height="6" fill="#451a03" />
          <rect x="14" y="20" width="36" height="6" fill="#7f1d1d" />
          <rect x="27" y="1" width="10" height="2" fill="#facc15" />
          <polygon points="20,4 44,4 50,20 14,20" fill="#fef08a" opacity="0.08" />
          <rect x="48" y="12" width="12" height="8" fill="#78350f" />
          <g transform="translate(15, 8) scale(0.8)">
            <g style={{ animation: 'walkRightShort 2.8s linear forwards' }}>
              <g style={{ animation: 'silhouetteBob 0.6s infinite' }}>
                <PixelCharacterSprite avatarId="detective" />
              </g>
            </g>
          </g>
          {/* Poop pile waiting ahead */}
          <rect x="33" y="21" width="6" height="2" fill="#78350f" />
          <rect x="34" y="20" width="4" height="1" fill="#92400e" />
        </g>
      );
    }
    if (phase === 2) {
      return (
        <g>
          {/* Phase 2: SQUISH! Stepped on Nong Tui's poop + Golden Flash Drive pops beside boot! */}
          <rect width="64" height="20" fill="#1e1b2e" />
          <rect y="20" width="64" height="6" fill="#451a03" />
          <rect x="14" y="20" width="36" height="6" fill="#7f1d1d" />
          <polygon points="32,0 46,0 50,22 28,22" fill="#fde047" opacity="0.22" />
          <g transform="translate(23, 8) scale(0.8)">
            <PixelCharacterSprite avatarId="detective" shocked />
          </g>
          <rect x="27" y="21" width="9" height="2" fill="#78350f" />
          {/* Green stink wisps */}
          <rect x="30" y="18" width="1" height="2" fill="#84cc16" style={{ animation: 'stinkWave 1.1s infinite' }} />
          <rect x="33" y="17" width="1" height="2" fill="#a3e635" style={{ animation: 'stinkWave 1.3s 0.3s infinite' }} />
          <g style={{ animation: 'drivePop 0.7s ease-out forwards' }}>
            <rect x="38" y="17" width="6" height="3" fill="#facc15" />
            <rect x="39" y="16" width="4" height="1" fill="#38bdf8" />
          </g>
          <rect x="36" y="14" width="1" height="1" fill="#fef08a" style={{ animation: 'ledBlink 0.5s infinite' }} />
          <rect x="45" y="15" width="1" height="1" fill="#fef08a" style={{ animation: 'ledBlink 0.6s infinite' }} />
        </g>
      );
    }
    return (
      <g>
        {/* Phase 3: Grand Stage Finale — Detective + Chief + All 6 Characters + DATA 100% + Confetti! */}
        <rect width="64" height="20" fill="#0f172a" />
        <rect y="20" width="64" height="6" fill="#1e293b" />
        <rect x="16" y="2" width="32" height="7" fill="#064e3b" stroke="#10b981" strokeWidth="0.7" />
        <rect x="19" y="5" width="26" height="2" fill="#4ade80" />
        {/* Celebration confetti */}
        <rect x="8" y="2" width="1" height="1" fill="#facc15" style={{ animation: 'confettiFall 1.8s infinite' }} />
        <rect x="20" y="1" width="1" height="1" fill="#38bdf8" style={{ animation: 'confettiFall 2.1s 0.4s infinite' }} />
        <rect x="44" y="2" width="1" height="1" fill="#f472b6" style={{ animation: 'confettiFall 1.9s 0.2s infinite' }} />
        <rect x="55" y="1" width="1" height="1" fill="#4ade80" style={{ animation: 'confettiFall 2.2s 0.6s infinite' }} />
        <g transform="translate(1, 11) scale(0.48)"><PixelCharacterSprite avatarId="detective" /></g>
        <g transform="translate(8, 11) scale(0.48)"><PixelCharacterSprite avatarId="chief" /></g>
        <g transform="translate(16, 11) scale(0.48)"><PixelCharacterSprite avatarId="shiroko" /></g>
        <g transform="translate(23, 11) scale(0.48)"><PixelCharacterSprite avatarId="rita" /></g>
        <g transform="translate(30, 11) scale(0.48)"><PixelCharacterSprite avatarId="conan" /></g>
        <g transform="translate(37, 11) scale(0.48)"><PixelCharacterSprite avatarId="ton" /></g>
        <g transform="translate(44, 11) scale(0.48)"><PixelCharacterSprite avatarId="frame" /></g>
        <g transform="translate(52, 10) scale(0.65)">
          <g style={{ animation: 'silhouetteBob 0.9s infinite' }}>
            <PixelCharacterSprite avatarId="nongtui" />
          </g>
        </g>
        <rect x="57" y="19" width="4" height="1" fill="#4ade80" />
      </g>
    );
  }

  switch (caseId) {
    case 'case-finance-01': {
      if (phase === 3) {
        return (
          <g>
            {/* Skyscraper Lobby Exit */}
            <rect width="64" height="20" fill="#1e293b" />
            <rect y="20" width="64" height="6" fill="#334155" />
            <rect x="4" y="2" width="16" height="18" fill="#0f172a" />
            <rect x="6" y="4" width="5" height="5" fill="#fef08a" opacity="0.5" />
            <rect x="13" y="4" width="5" height="5" fill="#38bdf8" opacity="0.4" />
            <g transform="translate(22, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
            <g transform="translate(33, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
            <g transform="translate(46, 8) scale(0.75)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
            <Handcuffs x={47} y={17} />
          </g>
        );
      }
      return (
        <g>
          {/* BlueWater Elevator Hallway */}
          <rect width="64" height="20" fill="#1e1b2e" />
          <rect y="20" width="64" height="6" fill="#312e4a" />
          <rect x="44" y="4" width="16" height="16" fill="#475569" />
          <rect x="45" y="5" width="7" height="15" fill="#0f172a" />
          <rect x="52" y="5" width="7" height="15" fill="#0f172a" />
          <rect x="51" y="2" width="2" height="2" fill="#ef4444" style={{ animation: 'ledBlink 0.5s infinite' }} />
          <g transform="translate(8, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
          <g transform="translate(20, 8) scale(0.75)"><g style={{ animation: 'silhouetteBob 0.8s infinite' }}><PixelCharacterSprite avatarId="detective" /></g></g>
          <g transform="translate(34, 8) scale(0.75)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          {/* Briefcase with $45K */}
          <rect x="37" y="16" width="6" height="4" fill="#78350f" />
          <rect x="39" y="17" width="2" height="2" fill="#4ade80" />
          {phase === 2 && <Handcuffs x={35} y={17} />}
        </g>
      );
    }

    case 'case-intl-01': {
      if (phase === 3) {
        return (
          <g>
            {/* Airport Tarmac + Customs Jeep */}
            <rect width="64" height="20" fill="#0f172a" />
            <rect y="20" width="64" height="6" fill="#1e293b" />
            <rect x="28" y="10" width="24" height="10" fill="#1e3a8a" />
            <rect x="44" y="11" width="7" height="4" fill="#38bdf8" />
            <rect x="31" y="19" width="4" height="3" fill="#090d16" />
            <rect x="46" y="19" width="4" height="3" fill="#090d16" />
            <rect x="37" y="8" width="4" height="2" fill="#ef4444" style={{ animation: 'ledBlink 0.45s infinite' }} />
            <g transform="translate(6, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
            <g transform="translate(17, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
            <rect x="30" y="11" width="10" height="5" fill="#090d16" />
            <g transform="translate(30.5, 10) scale(0.6)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
            <rect x="33" y="11" width="1" height="5" fill="#94a3b8" />
            <rect x="37" y="11" width="1" height="5" fill="#94a3b8" />
          </g>
        );
      }
      return (
        <g>
          {/* Airport Spotlight & Diplomatic Crate */}
          <rect width="64" height="20" fill="#0b1120" />
          <rect y="20" width="64" height="6" fill="#334155" />
          <polygon points="8,0 26,0 44,20 24,20" fill="#fef08a" opacity="0.12" />
          <rect x="46" y="11" width="14" height="9" fill="#92400e" />
          <rect x="48" y="13" width="10" height="3" fill="#facc15" />
          {phase === 2 && <rect x="51" y="7" width="4" height="4" fill="#fbbf24" style={{ animation: 'ledBlink 0.6s infinite' }} />}
          <g transform="translate(5, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
          <g transform="translate(17, 8) scale(0.75)"><g style={{ animation: 'silhouetteBob 0.8s infinite' }}><PixelCharacterSprite avatarId="detective" /></g></g>
          <g transform="translate(33, 8) scale(0.75)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          {phase === 2 && <Handcuffs x={34} y={17} />}
        </g>
      );
    }

    case 'case-narcotics-01': {
      if (phase === 3) {
        return (
          <g>
            {/* Harbor Patrol Boat */}
            <rect width="64" height="16" fill="#020617" />
            <rect y="16" width="64" height="10" fill="#0c4a6e" />
            <rect x="4" y="18" width="10" height="1" fill="#38bdf8" opacity="0.5" />
            <rect x="48" y="21" width="12" height="1" fill="#38bdf8" opacity="0.5" />
            <polygon points="24,14 58,14 54,19 28,19" fill="#1e3a8a" />
            <rect x="33" y="9" width="16" height="5" fill="#f8fafc" />
            <rect x="40" y="7" width="3" height="2" fill="#ef4444" style={{ animation: 'ledBlink 0.45s infinite' }} />
            <g transform="translate(4, 6) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
            <g transform="translate(14, 6) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
            <g transform="translate(36, 9) scale(0.55)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          </g>
        );
      }
      return (
        <g>
          <rect width="64" height="20" fill="#064e3b" />
          <rect y="20" width="64" height="6" fill="#1e293b" />
          <SirenWindow x={4} y={3} />
          <rect x="47" y="13" width="6" height="7" fill="#78350f" />
          <rect x="54" y="14" width="6" height="6" fill="#92400e" />
          <rect x="50" y="9" width="2" height="4" fill="#34d399" style={{ animation: 'ledBlink 0.6s infinite' }} />
          <g transform="translate(8, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
          <g transform="translate(19, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
          <g transform="translate(33, 8) scale(0.75)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          {phase === 2 && <Handcuffs x={34} y={17} />}
        </g>
      );
    }

    case 'case-murder-01': {
      if (phase === 3) {
        return (
          <g>
            {/* Redwood Manor Gate + Police Cruiser */}
            <rect width="64" height="20" fill="#170f1d" />
            <rect y="20" width="64" height="6" fill="#1e293b" />
            <rect x="52" y="4" width="4" height="4" fill="#fef08a" />
            <rect x="26" y="12" width="28" height="8" fill="#0f172a" />
            <rect x="32" y="9" width="15" height="4" fill="#f8fafc" />
            <rect x="38" y="7" width="3" height="2" fill="#ef4444" style={{ animation: 'ledBlink 0.45s infinite' }} />
            <rect x="41" y="7" width="3" height="2" fill="#38bdf8" style={{ animation: 'sirenAlt 0.45s infinite' }} />
            <rect x="30" y="19" width="4" height="3" fill="#090d16" />
            <rect x="46" y="19" width="4" height="3" fill="#090d16" />
            <g transform="translate(4, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
            <g transform="translate(15, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
            <g transform="translate(35, 9) scale(0.55)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          </g>
        );
      }
      return (
        <g>
          {/* Redwood Library Secret Passage */}
          <rect width="64" height="20" fill="#2e1018" />
          <rect y="20" width="64" height="6" fill="#451a03" />
          <rect x="46" y="4" width="14" height="16" fill="#78350f" />
          <rect x="48" y="6" width="10" height="14" fill="#090d16" />
          <rect x="43" y="18" width="5" height="2" fill="#cbd5e1" />
          <g transform="translate(6, 8) scale(0.75)"><g style={{ animation: 'silhouetteBob 0.8s infinite' }}><PixelCharacterSprite avatarId="detective" /></g></g>
          <g transform="translate(18, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
          <g transform="translate(34, 8) scale(0.75)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          {phase === 2 && <Handcuffs x={35} y={17} />}
        </g>
      );
    }

    case 'case-cyber-02': {
      if (phase === 3) {
        return (
          <g>
            {/* Sunny Morning Outside Café */}
            <rect width="64" height="20" fill="#38bdf8" />
            <rect y="20" width="64" height="6" fill="#475569" />
            <rect x="4" y="5" width="16" height="15" fill="#78350f" />
            <rect x="6" y="7" width="12" height="5" fill="#bae6fd" />
            <rect x="30" y="11" width="26" height="9" fill="#1e3a8a" />
            <rect x="46" y="12" width="8" height="4" fill="#bae6fd" />
            <rect x="39" y="9" width="4" height="2" fill="#ef4444" style={{ animation: 'ledBlink 0.45s infinite' }} />
            <g transform="translate(8, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
            <g transform="translate(19, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
            <g transform="translate(35, 11) scale(0.55)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          </g>
        );
      }
      return (
        <g>
          {/* Cozy Café Interior */}
          <rect width="64" height="20" fill="#292524" />
          <rect y="20" width="64" height="6" fill="#44403c" />
          <rect x="46" y="13" width="15" height="7" fill="#78350f" />
          <rect x="50" y="10" width="6" height="3" fill="#0f172a" />
          <rect x="52" y="11" width="2" height="1" fill={phase === 2 ? '#22c55e' : '#ef4444'} />
          <g transform="translate(6, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
          <g transform="translate(18, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
          <g transform="translate(33, 9) scale(0.75)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          {phase === 2 && <Handcuffs x={34} y={18} />}
        </g>
      );
    }

    case 'case-narcotics-02': {
      if (phase === 3) {
        return (
          <g>
            {/* Sunny Village Street */}
            <rect width="64" height="20" fill="#1e3a5f" />
            <rect y="20" width="64" height="6" fill="#334155" />
            <rect x="4" y="9" width="12" height="11" fill="#fef6e4" />
            <rect x="3" y="7" width="14" height="2" fill="#b45309" />
            <rect x="30" y="11" width="26" height="9" fill="#1e3a8a" />
            <rect x="40" y="9" width="4" height="2" fill="#ef4444" style={{ animation: 'ledBlink 0.45s infinite' }} />
            <g transform="translate(8, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
            <g transform="translate(19, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
            <g transform="translate(35, 11) scale(0.55)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          </g>
        );
      }
      return (
        <g>
          <rect width="64" height="20" fill="#1e3a5f" />
          <rect y="20" width="64" height="6" fill="#334155" />
          {/* Delivery Scooter + Medicine Box */}
          <rect x="44" y="15" width="12" height="4" fill="#ef4444" />
          <rect x="46" y="18" width="3" height="2" fill="#090d16" />
          <rect x="52" y="18" width="3" height="2" fill="#090d16" />
          <rect x="48" y="12" width="5" height="3" fill="#f8fafc" />
          <g transform="translate(6, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
          <g transform="translate(18, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
          <g transform="translate(32, 8) scale(0.75)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          {phase === 2 && <Handcuffs x={33} y={17} />}
        </g>
      );
    }

    case 'case-murder-02': {
      if (phase === 3) {
        return (
          <g>
            {/* Funny Bakery Apology: Max cleaning jam floor! */}
            <rect width="64" height="20" fill="#3f1d28" />
            <rect y="20" width="64" height="6" fill="#475569" />
            <rect x="49" y="5" width="11" height="15" fill="#e2e8f0" />
            <g transform="translate(5, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
            <g transform="translate(16, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
            <g transform="translate(27, 8) scale(0.75)"><PixelCharacterSprite avatarId="accountant" /></g>
            {/* Max with mop & apron */}
            <g transform="translate(39, 10) scale(0.75)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
            <rect x="46" y="12" width="1" height="10" fill="#a46b3e" />
            <rect x="44" y="21" width="5" height="2" fill="#cbd5e1" />
          </g>
        );
      }
      return (
        <g>
          <rect width="64" height="20" fill="#3f1d28" />
          <rect y="20" width="64" height="6" fill="#475569" />
          <rect x="49" y="5" width="11" height="15" fill="#e2e8f0" />
          <rect x="33" y="21" width="10" height="2" fill="#dc2626" />
          <rect x="43" y="16" width="5" height="4" fill="#78350f" />
          <g transform="translate(6, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
          <g transform="translate(18, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
          <g transform="translate(32, 8) scale(0.75)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          {phase === 2 && <Handcuffs x={33} y={17} />}
        </g>
      );
    }

    case 'case-cyber-01':
    default: {
      if (phase === 3) {
        return (
          <g>
            <rect width="64" height="20" fill="#0f172a" />
            <rect y="20" width="64" height="6" fill="#1e293b" />
            <rect x="28" y="9" width="28" height="11" fill="#1e3a8a" />
            <rect x="47" y="11" width="8" height="4" fill="#38bdf8" />
            <rect x="28" y="15" width="28" height="2" fill="#f8fafc" />
            <rect x="32" y="19" width="4" height="3" fill="#090d16" />
            <rect x="48" y="19" width="4" height="3" fill="#090d16" />
            <rect x="38" y="7" width="3" height="2" fill="#ef4444" style={{ animation: 'ledBlink 0.45s infinite' }} />
            <rect x="41" y="7" width="3" height="2" fill="#38bdf8" style={{ animation: 'sirenAlt 0.45s infinite' }} />
            <g transform="translate(3, 8) scale(0.75)"><PixelCharacterSprite avatarId="detective" /></g>
            <g transform="translate(14, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
            <rect x="31" y="10" width="11" height="6" fill="#090d16" />
            <g transform="translate(31.5, 9) scale(0.62)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
            <rect x="33" y="10" width="1" height="6" fill="#94a3b8" />
            <rect x="36" y="10" width="1" height="6" fill="#94a3b8" />
            <rect x="39" y="10" width="1" height="6" fill="#94a3b8" />
          </g>
        );
      }
      return (
        <g>
          <rect width="64" height="20" fill="#1e293b" />
          <rect y="20" width="64" height="6" fill="#334155" />
          <SirenWindow x={3} y={3} />
          <rect x="47" y="14" width="15" height="2" fill="#78350f" />
          <rect x="50" y="10" width="8" height="4" fill="#334155" />
          <rect x="51" y="11" width="6" height="2" fill={phase === 1 ? '#ef4444' : '#38bdf8'} style={{ animation: 'ledBlink 0.7s infinite' }} />
          <g transform="translate(5, 8) scale(0.75)"><g style={{ animation: 'silhouetteBob 0.9s infinite' }}><PixelCharacterSprite avatarId="detective" /></g></g>
          <g transform="translate(17, 8) scale(0.75)"><PixelCharacterSprite avatarId="chief" /></g>
          <g transform="translate(32, 8) scale(0.75)"><PixelCharacterSprite avatarId={culprit.avatarId} shocked /></g>
          {phase === 2 && <Handcuffs x={33} y={17} />}
        </g>
      );
    }
  }
}

export const CaseArrestCutscene: React.FC<CaseArrestCutsceneProps> = ({
  caseItem,
  culprit,
  soundEnabled,
  onFinish,
}) => {
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const cat = CATEGORY_META[caseItem.category];
  const captions = ARREST_CAPTIONS[caseItem.id] ?? [
    `ผู้กำกับและคุณบุกจับกุม ${culprit.name} คาหนังคาเขา!`,
    `ยึดหลักฐานสำคัญครบถ้วน และใส่กุญแจมือผู้ต้องหาแล้ว!`,
    `ปิดคดี #${caseItem.caseNumber} สำเร็จ!`,
  ];

  useEffect(() => {
    setPhase(1);
    playPixelSfx('click', soundEnabled);
    const delay1 = caseItem.id === 'event-case-01' ? 3200 : 1800;
    const delay2 = caseItem.id === 'event-case-01' ? 6800 : 3800;
    const t1 = window.setTimeout(() => {
      setPhase(2);
      playPixelSfx('click', soundEnabled);
    }, delay1);
    const t2 = window.setTimeout(() => {
      setPhase(3);
      playPixelSfx('case_win', soundEnabled);
    }, delay2);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [caseItem.id, soundEnabled]);

  return (
    <div className="cutscene-shell">
      <div className="pixel-panel cutscene-card">
        <div className="cutscene-topbar">
          <span
            className="cat-badge"
            style={{ backgroundColor: cat.bg, color: cat.color, borderColor: cat.color }}
          >
            ARREST IN PROGRESS • #{caseItem.caseNumber}
          </span>
          <button
            type="button"
            className="pixel-btn pixel-btn-sm pixel-btn-slate"
            onClick={() => {
              playPixelSfx('click', soundEnabled);
              onFinish();
            }}
          >
            <PixelIcon name="skip_next" size={16} /> Skip Cutscene
          </button>
        </div>

        <div className="cutscene-stage">
          <svg
            viewBox="0 0 64 26"
            className="cutscene-svg"
            shapeRendering="crispEdges"
            role="img"
            aria-label="Arrest cutscene pixel animation"
          >
            {renderArrestArtwork(caseItem.id, phase, culprit)}
          </svg>

          <div className="cutscene-timestamp">
            CASE CLOSED • {culprit.name}
          </div>

          {phase === 2 && (
            <div className="arrest-pixel-badge arrest-badge-caught">
              {caseItem.id === 'event-case-01' ? 'SQUISH! FOUND!' : 'CAUGHT!'}
            </div>
          )}
          {phase === 3 && (
            <div className="arrest-pixel-badge arrest-badge-arrested">
              {caseItem.id === 'event-case-01' ? 'NO CULPRIT!' : 'ARRESTED'}
            </div>
          )}
        </div>

        <div className="cutscene-caption-box">
          <div className="cutscene-caption-line">
            <PixelIcon
              name={phase === 1 ? 'emergency' : phase === 2 ? 'lock' : 'gavel'}
              size={18}
            />{' '}
            {captions[phase - 1]}
          </div>
          <div className="cutscene-footer">
            <span className="cutscene-case-name">
              {caseItem.id === 'event-case-01'
                ? `ฉากที่ ${phase}/3 • ปิดคดีอีเวนต์ EVT-001`
                : `ผู้ต้องหา: ${culprit.name} (${culprit.role})`}
            </span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {phase < 3 && (
                <button
                  type="button"
                  className="pixel-btn pixel-btn-amber"
                  onClick={() => {
                    playPixelSfx('click', soundEnabled);
                    setPhase((p) => (p === 1 ? 2 : 3));
                  }}
                >
                  ฉากถัดไป →
                </button>
              )}
              <button
                type="button"
                className={`pixel-btn ${phase >= 3 ? 'pixel-btn-green tutorial-spotlight' : 'pixel-btn-primary'}`}
                onClick={() => {
                  playPixelSfx('click', soundEnabled);
                  onFinish();
                }}
              >
                <PixelIcon name="celebration" size={16} /> ดูสรุปรางวัล & ปิดคดี →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
