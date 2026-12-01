import React, { useEffect, useState } from 'react';
import { CATEGORY_META } from '../data/cases';
import type { DetectiveCase } from '../types/game';
import { playPixelSfx } from '../utils/audio';
import { PixelIcon } from './PixelIcon';

interface CaseIntroCutsceneProps {
  caseItem: DetectiveCase;
  soundEnabled: boolean;
  onFinish: () => void;
}

interface CutsceneMeta {
  timestamp: string;
  captions: [string, string, string];
}

const CUTSCENE_META: Record<string, CutsceneMeta> = {
  'case-cyber-01': {
    timestamp: '23:15 PM',
    captions: [
      '23:15 น. — เงาปริศนาล็อกอินผ่าน VPN โรงแรมเข้าสู่ระบบ...',
      'มีการส่งอีเมลฟิชชิ่งหลอกขอรหัสผ่านจากพนักงาน...',
      'ข้อมูลลูกค้า NexaCore ถูกดูดออกไป! ถึงเวลาของคุณแล้วนักสืบ!',
    ],
  },
  'case-finance-01': {
    timestamp: '14:30 PM',
    captions: [
      '14:30 น. — ในห้องบัญชี BlueWater Tower มีคนแอบเปิดไฟล์ใบแจ้งหนี้...',
      'เงาปริศนาประทับตราอนุมัติใบแจ้งหนี้ปลอม $45,000...',
      'เงินบริษัทถูกโอนออกไปยังบัญชีต่างประเทศแล้ว! รีบตามรอยด่วน!',
    ],
  },
  'case-intl-01': {
    timestamp: '20:40 PM',
    captions: [
      '20:40 น. — คลังสินค้าโซน C ท่าอากาศยานนานาชาติ...',
      'เงาปริศนาแปะป้าย "DIPLOMATIC" บนลังไม้เพื่อเลี่ยงเครื่อง X-ray...',
      'วัตถุโบราณผิดกฎหมายกำลังจะถูกส่งออกนอกประเทศ!',
    ],
  },
  'case-narcotics-01': {
    timestamp: '00:15 AM',
    captions: [
      '00:15 น. — ท่าเรือตะวันออก โกดัง 9 ท่ามกลางความมืด...',
      'มีคนแอบสับเปลี่ยนใบรายการสินค้าข้างกระสอบกาแฟออร์แกนิก...',
      'สารเสพติดสังเคราะห์ถูกซุกซ่อนเตรียมขึ้นเรือแล้ว!',
    ],
  },
  'case-murder-01': {
    timestamp: '21:50 PM',
    captions: [
      '21:50 น. — ห้องสมุดคฤหาสน์ Redwood ประตูถูกล็อกจากด้านใน...',
      'เงาปริศนาไขกุญแจลับเปิดชั้นหนังสือ แล้วหลบหนีเข้าทางลับ!',
      'ชั้นหนังสือปิดสนิท ทิ้งร่าง Lord Redwood และจดหมายที่ถูกฉีกไว้เบื้องหลัง!',
    ],
  },
  'case-cyber-02': {
    timestamp: '08:15 AM',
    captions: [
      '08:15 น. — ร้านกาแฟ Bean & Byte ยามเช้า...',
      'เงาใส่หมวกแอบเสียบปลั๊กแล็ปท็อปเข้าใกล้เราเตอร์ของร้าน...',
      'สัญญาณ Wi-Fi ถูกเปลี่ยนชื่อและรหัสจนลูกค้าใช้งานไม่ได้!',
    ],
  },
  'case-narcotics-02': {
    timestamp: '10:05 AM',
    captions: [
      '10:05 น. — หมู่บ้านซันนี่ ซอย 2 และซอย 4...',
      'ไรเดอร์รีบวางกล่องยาสีขาวไว้หน้าบ้านเลขที่ 24 แทนที่จะเป็น 42...',
      'กล่องยาเฉพาะทางสลับบ้านแล้ว! ต้องรีบตามคืนก่อนมีคนกินผิด!',
    ],
  },
  'case-murder-02': {
    timestamp: '00:00 AM',
    captions: [
      '00:00 น. — ร้านเบเกอรี่ Sweet Crust หลังปิดร้าน...',
      'เงาหิวโซแอบย่องเข้ามาหยิบเค้กช็อกโกแลต แล้วเดินชนหุ่นมาสคอตเชฟ...',
      'โครม!! หุ่นล้มทับขวดแยมสตรอว์เบอร์รีแตกกระจายเต็มพื้น!',
    ],
  },
  'event-case-01': {
    timestamp: '22:15 • BLACKOUT',
    captions: [
      '22:15 น. — ห้องรับรอง VIP สตูดิโอ NexaStudio จู่ๆ ไฟดับพรึ่บ!',
      'ท่ามกลางความมืด มีเงาอ้วนกลมปริศนาเดินต้วมเตี้ยมผ่านโต๊ะผู้บริหาร...',
      'ไฟติดกลับมา! แฟลชไดร์ฟต้นแบบพันล้านหายไปแล้ว! ถึงเวลาสืบ 3 Chapters!',
    ],
  },
};

function renderSceneArtwork(caseId: string, phase: 1 | 2 | 3): React.ReactNode {
  switch (caseId) {
    case 'event-case-01':
      return (
        <>
          {/* Grand VIP Gala Hall & City Skyline */}
          <rect width="64" height="20" fill={phase === 2 ? '#020617' : '#1e1b2e'} />
          <rect y="20" width="64" height="6" fill={phase === 2 ? '#090d16' : '#451a03'} />
          <rect x="20" y="20" width="24" height="6" fill={phase === 2 ? '#1e1b2e' : '#991b1b'} />
          {/* Tall Windows with Night City Lights */}
          <rect x="4" y="3" width="12" height="14" fill="#0f172a" />
          <rect x="48" y="3" width="12" height="14" fill="#0f172a" />
          <rect x="6" y="7" width="3" height="10" fill="#1e293b" />
          <rect x="52" y="6" width="4" height="11" fill="#1e293b" />
          {phase !== 2 && (
            <>
              <rect x="7" y="9" width="1" height="1" fill="#facc15" />
              <rect x="54" y="8" width="1" height="1" fill="#38bdf8" />
              {/* Grand Chandelier */}
              <rect x="27" y="1" width="10" height="2" fill="#facc15" />
              <rect x="29" y="3" width="6" height="2" fill="#fef08a" />
              <polygon points="22,5 42,5 48,20 16,20" fill="#fef08a" opacity="0.1" />
            </>
          )}
          {/* Velvet Display Pedestal & Prototype Flash Drive */}
          <rect x="25" y="14" width="14" height="6" fill="#78350f" />
          <rect x="24" y="13" width="16" height="1" fill="#facc15" />
          {phase === 1 && (
            <g className="led-blink-1">
              <rect x="30" y="10" width="4" height="3" fill="#38bdf8" />
              <rect x="31" y="9" width="2" height="1" fill="#f8fafc" />
            </g>
          )}
          {phase === 2 && (
            <>
              <rect x="29" y="3" width="6" height="1" fill="#ef4444" className="alert-flash" />
              <polygon points="24,4 40,4 46,20 18,20" fill="#ef4444" opacity="0.09" />
              <g transform="translate(26, 12)">
                <g style={{ animation: 'capySneak 2.4s linear forwards' }}>
                  <g className="silhouette-bob">
                    <rect x="1" y="2" width="10" height="6" fill="#1e293b" />
                    <rect x="2" y="1" width="2" height="1" fill="#334155" />
                    <rect x="8" y="1" width="2" height="1" fill="#334155" />
                    <rect x="9" y="3" width="3" height="3" fill="#334155" />
                    <rect x="9" y="3" width="1" height="1" fill="#facc15" />
                  </g>
                </g>
              </g>
            </>
          )}
          {phase === 3 && (
            <g className="alert-flash">
              <rect x="31" y="4" width="2" height="5" fill="#ef4444" />
              <rect x="31" y="10" width="2" height="2" fill="#facc15" />
            </g>
          )}
        </>
      );
    case 'case-finance-01':
      return (
        <>
          {/* Warm Afternoon Skyscraper Office */}
          <rect width="64" height="20" fill="#1e293b" />
          <rect y="20" width="64" height="6" fill="#334155" />
          <rect x="4" y="2" width="14" height="10" fill="#0284c7" />
          <rect x="6" y="4" width="4" height="8" fill="#0f172a" />
          <rect x="12" y="6" width="4" height="6" fill="#0f172a" />
          <rect x="48" y="4" width="10" height="16" fill="#475569" />
          <rect x="49" y="6" width="8" height="3" fill="#334155" />
          <rect x="49" y="11" width="8" height="3" fill="#334155" />
          {/* Desk & Monitor */}
          <rect x="16" y="15" width="24" height="2" fill="#78350f" />
          <rect x="17" y="17" width="2" height="3" fill="#451a03" />
          <rect x="37" y="17" width="2" height="3" fill="#451a03" />
          <rect x="28" y="10" width="8" height="5" fill="#1e293b" />
          <rect x="29" y="11" width="6" height="3" fill="#22c55e" />
          {/* Silhouette Accountant */}
          <g className="silhouette-bob">
            <rect x="20" y="6" width="4" height="4" fill="#020617" />
            <rect x="19" y="10" width="6" height="5" fill="#090d16" />
            <rect x="24" y="12" width="3" height="1" fill="#1e293b" className="silhouette-arm" />
          </g>
          {/* Red Stamp on Invoice */}
          {phase >= 2 && (
            <g className="alert-flash">
              <rect x="22" y="14" width="5" height="1" fill="#ef4444" />
              <rect x="23" y="13" width="3" height="1" fill="#f87171" />
            </g>
          )}
          {/* Offshore Cash Transfer */}
          {phase >= 3 && (
            <g className="phishing-packet">
              <rect x="36" y="7" width="8" height="5" fill="#4ade80" />
              <rect x="38" y="8" width="4" height="3" fill="#14532d" />
            </g>
          )}
        </>
      );

    case 'case-intl-01':
      return (
        <>
          <rect width="64" height="20" fill="#0f172a" />
          <rect y="20" width="64" height="6" fill="#334155" />
          {/* Warehouse Roll-up Door */}
          <rect x="4" y="3" width="16" height="17" fill="#1e293b" />
          <rect x="5" y="6" width="14" height="1" fill="#475569" />
          <rect x="5" y="10" width="14" height="1" fill="#475569" />
          {/* X-Ray Scanner Arch on Right with Sweeping Beam */}
          <rect x="46" y="7" width="12" height="13" fill="#334155" />
          <rect x="48" y="10" width="8" height="10" fill="#020617" />
          <rect x="49" y="8" width="6" height="1" fill="#38bdf8" className="led-blink-1" />
          <rect x="48" y="12" width="8" height="1" fill="#38bdf8" opacity="0.45" className="led-blink-2" />
          {/* Wooden Crate shifting toward bypass */}
          <g transform={`translate(${phase === 3 ? 6 : 0}, 0)`}>
            <rect x="26" y="12" width="10" height="8" fill="#a46b3e" />
            <rect x="27" y="13" width="8" height="6" fill="#78350f" />
            <rect x="27" y="15" width="8" height="1" fill="#a46b3e" />
            {phase >= 2 && (
              <g className="alert-flash">
                <rect x="29" y="14" width="4" height="2" fill="#ef4444" />
                <rect x="30" y="14" width="2" height="1" fill="#fef08a" />
              </g>
            )}
          </g>
          {/* Silhouette */}
          <g className="silhouette-bob">
            <rect x="19" y="8" width="4" height="4" fill="#020617" />
            <rect x="18" y="12" width="6" height="8" fill="#090d16" />
            <rect x="23" y="14" width="3" height="1" fill="#020617" className="silhouette-arm" />
          </g>
        </>
      );

    case 'case-narcotics-01':
      return (
        <>
          <rect width="64" height="16" fill="#020617" />
          <rect y="16" width="64" height="4" fill="#0c4a6e" />
          <rect y="20" width="64" height="6" fill="#1e293b" />
          {/* Moon & Dock Lamp */}
          <rect x="52" y="2" width="4" height="4" fill="#fef08a" />
          <rect x="10" y="4" width="2" height="16" fill="#475569" />
          <rect x="10" y="4" width="6" height="1" fill="#475569" />
          <rect x="14" y="5" width="2" height="1" fill="#fde047" />
          {/* Coffee Sacks */}
          <rect x="30" y="14" width="7" height="6" fill="#78350f" />
          <rect x="38" y="13" width="7" height="7" fill="#6b3f23" />
          {/* Silhouette swapping manifest */}
          <g className="silhouette-bob">
            <rect x="22" y="9" width="4" height="4" fill="#020617" />
            <rect x="21" y="13" width="6" height="7" fill="#090d16" />
            <rect x="26" y="14" width="4" height="1" fill="#020617" className="silhouette-arm" />
          </g>
          {phase >= 2 && (
            <g className="phishing-packet">
              <rect x="27" y="11" width="4" height="3" fill="#fef6e4" />
              <rect x="28" y="12" width="2" height="1" fill="#22c55e" />
            </g>
          )}
          {phase >= 3 && (
            <g className="alert-flash">
              <rect x="40" y="11" width="3" height="2" fill="#4ade80" />
            </g>
          )}
        </>
      );

    case 'case-murder-01':
      return (
        <>
          {/* Mansion Library Wallpaper & Red Carpet */}
          <rect width="64" height="20" fill="#1e1318" />
          <rect y="20" width="64" height="6" fill="#3b2314" />
          <rect x="11" y="21" width="24" height="4" fill="#7f1d1d" />

          {/* Left: Locked Library Door (Locked from Inside!) */}
          <rect x="2" y="5" width="8" height="15" fill="#451a03" />
          <rect x="3" y="6" width="6" height="6" fill="#78350f" />
          <rect x="3" y="13" width="6" height="6" fill="#78350f" />
          {/* Door Deadbolt / Padlock */}
          <rect x="8" y="12" width="2" height="2" fill="#facc15" />
          <rect
            x="1"
            y="11"
            width="4"
            height="3"
            fill="#ef4444"
            className={phase >= 3 ? 'alert-flash' : undefined}
          />
          <rect x="2" y="12" width="2" height="1" fill="#fef08a" />

          {/* Night Window with Moonlight */}
          <rect x="13" y="3" width="9" height="8" fill="#0f172a" />
          <rect x="14" y="4" width="3" height="3" fill="#1e3a8a" />
          <rect x="18" y="4" width="3" height="3" fill="#1e3a8a" />
          <rect x="14" y="8" width="3" height="2" fill="#1e3a8a" />
          <rect x="18" y="8" width="3" height="2" fill="#1e3a8a" />
          <rect x="19" y="4" width="2" height="2" fill="#e2e8f0" />

          {/* Study Desk with Lamp, Torn Letter & Spilled Tea Cup */}
          <rect x="16" y="15" width="16" height="2" fill="#78350f" />
          <rect x="17" y="17" width="2" height="3" fill="#451a03" />
          <rect x="29" y="17" width="2" height="3" fill="#451a03" />
          {/* Desk Lamp */}
          <rect x="17" y="12" width="3" height="2" fill="#facc15" />
          <rect x="18" y="14" width="1" height="1" fill="#94a3b8" />
          {/* Torn Letter on Desk */}
          <rect x="22" y="14" width="2" height="1" fill="#f8fafc" />
          <rect x="25" y="14" width="2" height="1" fill="#e2e8f0" />
          {/* Spilled Silver Tea Tray */}
          <rect x="28" y="14" width="3" height="1" fill="#cbd5e1" />

          {/* Victim: Lord Redwood slumped on the rug */}
          <rect x="13" y="21" width="3" height="3" fill="#e2e8f0" />
          <rect x="16" y="21" width="6" height="3" fill="#1e293b" />
          <rect x="22" y="22" width="3" height="2" fill="#334155" />
          <rect x="15" y="23" width="4" height="2" fill="#dc2626" />

          {/* Secret Passageway behind Bookshelf (Visible when Phase 2 opens it) */}
          <rect x="38" y="3" width="10" height="17" fill="#020617" />
          {/* Secret Stone Steps */}
          <rect x="39" y="17" width="8" height="3" fill="#1e293b" />
          <rect x="41" y="14" width="6" height="3" fill="#334155" />
          <rect x="43" y="11" width="4" height="3" fill="#475569" />

          {/* Culprit Silhouette */}
          {phase === 1 && (
            <g className="silhouette-bob">
              {/* Head & Butler/Coat Silhouette */}
              <rect x="33" y="10" width="4" height="4" fill="#020617" />
              <rect x="32" y="14" width="6" height="6" fill="#090d16" />
              {/* Master Key held toward bookshelf */}
              <rect x="37" y="15" width="4" height="1" fill="#facc15" />
              <rect x="37" y="14" width="2" height="2" fill="#facc15" />
              <rect x="40" y="16" width="1" height="1" fill="#facc15" />
            </g>
          )}
          {phase === 2 && (
            <g className="silhouette-bob">
              {/* Stepping into Secret Passage with Silver Glint */}
              <rect x="40" y="9" width="4" height="4" fill="#0f172a" />
              <rect x="39" y="13" width="6" height="6" fill="#1e293b" />
              <rect x="44" y="14" width="2" height="2" fill="#e2e8f0" className="alert-flash" />
            </g>
          )}

          {/* Sliding Secret Bookshelf (Closed in Phase 1 & 3, Slid Right in Phase 2) */}
          <g transform={phase === 2 ? 'translate(10, 0)' : 'translate(0, 0)'}>
            <rect x="38" y="3" width="14" height="17" fill="#451a03" />
            <rect x="39" y="4" width="12" height="4" fill="#271206" />
            <rect x="40" y="5" width="2" height="3" fill="#991b1b" />
            <rect x="43" y="5" width="2" height="3" fill="#1e3a8a" />
            <rect x="46" y="5" width="3" height="3" fill="#b45309" />
            <rect x="39" y="10" width="12" height="4" fill="#271206" />
            <rect x="40" y="11" width="3" height="3" fill="#166534" />
            <rect x="44" y="11" width="2" height="3" fill="#991b1b" />
            <rect x="47" y="11" width="2" height="3" fill="#facc15" />
            {/* Hidden Keyhole */}
            <rect x="39" y="15" width="2" height="2" fill="#facc15" />
          </g>

          {/* Phase 3: Murder Alert Icon above Lord Redwood */}
          {phase >= 3 && (
            <g className="alert-flash">
              <rect x="17" y="12" width="5" height="5" fill="#ef4444" />
              <rect x="19" y="13" width="1" height="2" fill="#fef08a" />
              <rect x="19" y="16" width="1" height="1" fill="#fef08a" />
            </g>
          )}
        </>
      );

    case 'case-cyber-02':
      return (
        <>
          {/* Warm Morning Café Window */}
          <rect width="64" height="20" fill="#3b2618" />
          <rect y="20" width="64" height="6" fill="#5c3a21" />
          <rect x="22" y="2" width="12" height="8" fill="#fde68a" />
          <rect x="27" y="2" width="2" height="8" fill="#78350f" />
          {/* Café Counter & Coffee Machine with Steam */}
          <rect x="4" y="13" width="16" height="7" fill="#78350f" />
          <rect x="8" y="8" width="6" height="5" fill="#94a3b8" />
          <rect x="10" y="5" width="1" height="2" fill="#f8fafc" opacity="0.6" className="led-blink-1" />
          {/* Table & Wall Router */}
          <rect x="36" y="15" width="14" height="5" fill="#a46b3e" />
          <rect x="54" y="14" width="5" height="3" fill="#1e293b" />
          <rect x="55" y="12" width="1" height="2" fill="#64748b" />
          <rect x="57" y="12" width="1" height="2" fill="#64748b" />
          {/* Red-Cap Silhouette with Laptop */}
          <g className="silhouette-bob">
            <rect x="38" y="6" width="5" height="1" fill="#ef4444" />
            <rect x="39" y="7" width="4" height="3" fill="#090d16" />
            <rect x="38" y="10" width="6" height="5" fill="#020617" />
            <rect x="44" y="12" width="4" height="3" fill="#38bdf8" />
          </g>
          {/* Wi-Fi Signal Turning Red */}
          {phase >= 2 && (
            <g className="alert-flash">
              <rect x="53" y="8" width="7" height="1" fill={phase === 3 ? '#ef4444' : '#38bdf8'} />
              <rect x="54" y="10" width="5" height="1" fill={phase === 3 ? '#ef4444' : '#38bdf8'} />
            </g>
          )}
        </>
      );

    case 'case-narcotics-02':
      return (
        <>
          {/* Sunny Suburban Sky */}
          <rect width="64" height="20" fill="#0284c7" />
          <rect y="20" width="64" height="6" fill="#475569" />
          <rect x="55" y="2" width="5" height="5" fill="#fde047" />
          {/* House 24 (Left) */}
          <rect x="4" y="9" width="16" height="11" fill="#fef6e4" />
          <rect x="3" y="6" width="18" height="3" fill="#b45309" />
          <rect x="10" y="13" width="4" height="7" fill="#78350f" />
          {/* House 42 (Right) */}
          <rect x="44" y="9" width="16" height="11" fill="#fef6e4" />
          <rect x="43" y="6" width="18" height="3" fill="#047857" />
          <rect x="50" y="13" width="4" height="7" fill="#78350f" />
          {/* Delivery Scooter Rider moving from House 42 to House 24 */}
          <g transform={`translate(${phase === 1 ? 14 : phase === 2 ? 0 : -6}, 0)`}>
            <rect x="24" y="15" width="9" height="3" fill="#ef4444" />
            <rect x="25" y="18" width="3" height="2" fill="#090d16" />
            <rect x="30" y="18" width="3" height="2" fill="#090d16" />
            <rect x="26" y="9" width="4" height="6" fill="#020617" />
          </g>
          {/* White Medicine Box dropped at House 24 */}
          {phase >= 2 && (
            <g className={phase === 2 ? 'phishing-packet' : ''}>
              <rect x="16" y="17" width="4" height="3" fill="#f8fafc" />
              <rect x="17" y="18" width="2" height="1" fill="#ef4444" />
            </g>
          )}
          {phase >= 3 && (
            <g className="alert-flash">
              <rect x="16" y="12" width="4" height="3" fill="#ef4444" />
              <rect x="17" y="13" width="2" height="1" fill="#fef08a" />
            </g>
          )}
        </>
      );

    case 'case-murder-02':
      return (
        <>
          <rect width="64" height="20" fill="#1e1b2e" />
          <rect y="20" width="64" height="6" fill="#451a03" />
          {/* Bakery Fridge (opens with yellow light in Phase 2!) */}
          <rect x="6" y="6" width="11" height="14" fill="#cbd5e1" />
          <rect x="17" y="7" width={phase >= 2 ? 6 : 0} height="12" fill="#fef08a" opacity="0.4" />
          <rect x="9" y="13" width="5" height="3" fill="#78350f" />
          {/* Chef Mascot Statue */}
          {phase < 3 ? (
            <g>
              <rect x="42" y="8" width="4" height="2" fill="#f8fafc" />
              <rect x="42" y="10" width="4" height="4" fill="#fed7aa" />
              <rect x="41" y="14" width="6" height="6" fill="#f8fafc" />
            </g>
          ) : (
            <g>
              {/* Tipped Mascot + Strawberry Jam Splatter */}
              <rect x="42" y="16" width="10" height="4" fill="#f8fafc" />
              <rect x="38" y="19" width="14" height="2" fill="#ef4444" className="alert-flash" />
              <rect x="40" y="18" width="6" height="1" fill="#dc2626" />
            </g>
          )}
          {/* Hungry Silhouette sneaking cake */}
          <g transform={`translate(${phase >= 2 ? 6 : 0}, 0)`}>
            <g className="silhouette-bob">
              <rect x="24" y="9" width="4" height="4" fill="#020617" />
              <rect x="23" y="13" width="6" height="7" fill="#090d16" />
              <rect x="29" y="14" width="4" height="2" fill="#78350f" />
            </g>
          </g>
        </>
      );

    case 'case-cyber-01':
    default:
      return (
        <>
          <rect width="64" height="20" fill="#0b1120" />
          <rect y="20" width="64" height="6" fill="#1e293b" />
          <rect y="20" width="64" height="1" fill="#334155" />
          <rect x="4" y="3" width="12" height="9" fill="#172554" />
          <rect x="3" y="2" width="14" height="1" fill="#475569" />
          <rect x="3" y="12" width="14" height="1" fill="#475569" />
          <rect x="9" y="3" width="1" height="9" fill="#475569" />
          <rect x="6" y="5" width="1" height="1" fill="#fde047" />
          <rect x="13" y="4" width="1" height="1" fill="#fde047" />
          <rect x="44" y="3" width="8" height="17" fill="#1e293b" />
          <rect x="45" y="4" width="6" height="15" fill="#0f172a" />
          <rect x="53" y="3" width="8" height="17" fill="#1e293b" />
          <rect x="54" y="4" width="6" height="15" fill="#0f172a" />
          <rect x="46" y="6" width="1" height="1" fill="#38bdf8" className="led-blink-1" />
          <rect x="48" y="6" width="1" height="1" fill="#22c55e" />
          <rect x="46" y="9" width="1" height="1" fill="#ef4444" className="led-blink-2" />
          <rect x="55" y="6" width="1" height="1" fill="#38bdf8" className="led-blink-2" />
          <rect x="57" y="9" width="1" height="1" fill="#ef4444" className="led-blink-1" />
          <rect x="18" y="15" width="18" height="2" fill="#78350f" />
          <rect x="19" y="17" width="2" height="3" fill="#451a03" />
          <rect x="33" y="17" width="2" height="3" fill="#451a03" />
          <rect x="25" y="11" width="7" height="4" fill="#334155" />
          <rect x="26" y="12" width="5" height="2" fill="#38bdf8" />
          <rect x="24" y="14" width="9" height="1" fill="#64748b" />
          <g className="silhouette-bob">
            <rect x="19" y="6" width="6" height="1" fill="#020617" />
            <rect x="20" y="5" width="4" height="1" fill="#020617" />
            <rect x="20" y="7" width="4" height="4" fill="#090d16" />
            <rect x="22" y="8" width="2" height="1" fill="#facc15" />
            <rect x="18" y="11" width="7" height="5" fill="#020617" />
            <rect x="23" y="13" width="3" height="1" fill="#0f172a" className="silhouette-arm" />
          </g>
          {phase >= 2 && (
            <g className="phishing-packet">
              <rect x="31" y="9" width="6" height="4" fill="#fef08a" />
              <rect x="31" y="9" width="6" height="1" fill="#ef4444" />
              <rect x="33" y="10" width="2" height="1" fill="#ef4444" />
            </g>
          )}
          {phase >= 3 && (
            <g className="alert-flash">
              <rect x="49" y="1" width="5" height="4" fill="#ef4444" />
              <rect x="51" y="2" width="1" height="1" fill="#fef08a" />
              <rect x="51" y="4" width="1" height="1" fill="#fef08a" />
            </g>
          )}
        </>
      );
  }
}

/**
 * 2D Pixel Art pre-case crime cutscene using mystery silhouettes so the culprit is never spoiled.
 */
export const CaseIntroCutscene: React.FC<CaseIntroCutsceneProps> = ({
  caseItem,
  soundEnabled,
  onFinish,
}) => {
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const cat = CATEGORY_META[caseItem.category];
  const meta = CUTSCENE_META[caseItem.id] ?? CUTSCENE_META['case-cyber-01'];

  useEffect(() => {
    setPhase(1);
    playPixelSfx('click', soundEnabled);
    const t1 = window.setTimeout(() => {
      setPhase(2);
      playPixelSfx('click', soundEnabled);
    }, 1100);
    const t2 = window.setTimeout(() => {
      setPhase(3);
      playPixelSfx('new_day', soundEnabled);
    }, 2400);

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
            REPLAYING CRIME SCENE • #{caseItem.caseNumber}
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
            aria-label="Pre-case crime scene pixel animation"
          >
            {renderSceneArtwork(caseItem.id, phase)}
          </svg>

          <div className="cutscene-timestamp">
            {meta.timestamp} • {caseItem.sceneLocation}
          </div>
        </div>

        <div className="cutscene-caption-box">
          <div className="cutscene-caption-line">{meta.captions[phase - 1]}</div>
          <div className="cutscene-footer">
            <span className="cutscene-case-name">
              {caseItem.titleThai} ({caseItem.titleEnglish})
            </span>
            <button
              type="button"
              className={`pixel-btn ${phase >= 3 ? 'pixel-btn-amber tutorial-spotlight' : 'pixel-btn-primary'}`}
              onClick={() => {
                playPixelSfx('click', soundEnabled);
                onFinish();
              }}
            >
              <PixelIcon name="search" size={16} /> เข้าสู่การสืบสวน →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
