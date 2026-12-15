import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  PlayCircle,
  HelpCircle,
  Sparkles,
  ChevronDown,
  CheckCircle2,
  Clock,
  Settings,
} from 'lucide-react-native';
import Svg, {
  Circle,
  Path,
  Rect,
  G,
  Ellipse,
  Text as SvgText,
} from 'react-native-svg';
import { HillsFooterSvg } from '../components/TrashScanIllustrations';

// =================== HERO BANNER ILLUSTRATIONS ===================

function LightbulbHeroSvg() {
  return (
    <Svg width={48} height={64} viewBox="0 0 54 70" fill="none">
      {/* Glow Rays */}
      <Path d="M27 3V9" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M7 26H12" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M42 26H47" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M12 11L16 15" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M42 11L38 15" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      {/* Soft Outer Halo */}
      <Circle cx="27" cy="28" r="18" fill="#FEF08A" opacity="0.55" />
      {/* Yellow Bulb */}
      <Path
        d="M15 27C15 19.8 20.4 14 27 14C33.6 14 39 19.8 39 27C39 32 35.5 36 33 39.5L32 44H22L21 39.5C18.5 36 15 32 15 27Z"
        fill="#FACC15"
      />
      {/* Highlight */}
      <Path
        d="M20 22C21 19 24 17 27 17"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Filament */}
      <Path
        d="M24 43V32L27 29L30 32V43"
        stroke="#B45309"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Metal Base */}
      <Rect x="21" y="44" width="12" height="4" rx="2" fill="#94A3B8" />
      <Rect x="22" y="49" width="10" height="3.5" rx="1.7" fill="#64748B" />
      <Path d="M24 53H30L28.5 56H25.5L24 53Z" fill="#475569" />
    </Svg>
  );
}

function EarthReadingBookSvg() {
  return (
    <Svg width={108} height={106} viewBox="0 0 116 114" fill="none">
      {/* Soft Halo */}
      <Circle cx="60" cy="56" r="46" fill="#FFFFFF" opacity="0.65" />
      {/* Top Leaves */}
      <Path d="M42 14C34 6 24 10 26 20C32 22 40 20 42 14Z" fill="#22C55E" />
      <Path d="M46 15C46 6 56 4 60 11C56 16 50 17 46 15Z" fill="#4ADE80" />
      <Path d="M100 32C108 26 114 32 108 40C104 40 100 36 100 32Z" fill="#22C55E" />
      <Path d="M18 72C8 68 6 78 14 84C20 84 22 76 18 72Z" fill="#4ADE80" />

      {/* Blue Globe Body */}
      <Circle cx="60" cy="54" r="38" fill="#38BDF8" />

      {/* Green Continents */}
      <Path
        d="M28 36C36 28 48 34 48 44C48 54 36 60 26 56C20 50 22 42 28 36Z"
        fill="#4ADE80"
      />
      <Path
        d="M74 24C86 28 96 42 94 56C92 70 80 74 74 66C68 58 72 44 68 34C66 26 70 22 74 24Z"
        fill="#22C55E"
      />

      {/* Kawaii Winking Face */}
      {/* Left Eye */}
      <Circle cx="45" cy="48" r="4.5" fill="#0F172A" />
      <Circle cx="43.5" cy="46.5" r="1.6" fill="#FFFFFF" />
      {/* Right Winking Eye */}
      <Path
        d="M69 47L76 44L70 50"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Rosy Cheeks */}
      <Ellipse cx="36" cy="54" rx="5" ry="3" fill="#F472B6" opacity="0.65" />
      <Ellipse cx="81" cy="53" rx="5" ry="3" fill="#F472B6" opacity="0.65" />
      {/* Happy Open Mouth */}
      <Path
        d="M54 51C54 57 64 57 64 51H54Z"
        fill="#991B1B"
      />
      <Path d="M56 54C58 56 61 56 62 54" stroke="#F87171" strokeWidth="2.5" strokeLinecap="round" />

      {/* Open Green Recycling Book Held at Bottom */}
      <G transform="translate(28, 62)">
        {/* White Pages Top Edge */}
        <Path d="M4 8L32 14L60 8L58 4L32 10L6 4L4 8Z" fill="#FFFFFF" />
        {/* Left Book Cover */}
        <Path d="M4 8L32 14V44L4 36V8Z" fill="#16A34A" />
        {/* Right Book Cover */}
        <Path d="M60 8L32 14V44L60 36V8Z" fill="#15803D" />
        {/* White Recycle Emblem on Right Cover */}
        <Circle cx="46" cy="26" r="7" fill="rgba(255,255,255,0.2)" />
        <Path d="M46 20L50 25H42L46 20Z" fill="#FFFFFF" />
        <Path d="M41 30L44 26L46 29L49 26L51 30H41Z" fill="#FFFFFF" />
      </G>

      {/* Cute White Hands Holding Book */}
      <Circle cx="29" cy="82" r="6.5" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
      <Circle cx="91" cy="82" r="6.5" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
    </Svg>
  );
}

// =================== ARTICLE THUMBNAIL SVGS (Matching Mockup 100%) ===================

function ThumbBin4ColorSvg() {
  return (
    <Svg width={62} height={62} viewBox="0 0 64 64" fill="none">
      <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
      {/* 4 Mini Colored Bins with Lids */}
      {/* Blue Bin */}
      <Rect x="7" y="21" width="11" height="3" rx="1.5" fill="#1D4ED8" />
      <Rect x="8" y="24" width="9" height="22" rx="1.5" fill="#2563EB" />
      <Circle cx="12.5" cy="34" r="2" fill="#FFFFFF" />
      {/* Green Bin */}
      <Rect x="20" y="19" width="11" height="3" rx="1.5" fill="#15803D" />
      <Rect x="21" y="22" width="9" height="24" rx="1.5" fill="#16A34A" />
      <Circle cx="25.5" cy="33" r="2" fill="#FFFFFF" />
      {/* Yellow Bin */}
      <Rect x="33" y="20" width="11" height="3" rx="1.5" fill="#CA8A04" />
      <Rect x="34" y="23" width="9" height="23" rx="1.5" fill="#F59E0B" />
      <Circle cx="38.5" cy="34" r="2" fill="#FFFFFF" />
      {/* Red Bin */}
      <Rect x="46" y="22" width="11" height="3" rx="1.5" fill="#B91C1C" />
      <Rect x="47" y="25" width="9" height="21" rx="1.5" fill="#EF4444" />
      <Circle cx="51.5" cy="35" r="2" fill="#FFFFFF" />
      {/* Base Ground */}
      <Path d="M4 46H60V60H4V46Z" fill="#BAE6FD" opacity="0.5" />
    </Svg>
  );
}

function ThumbPlasticCodes7Svg() {
  return (
    <Svg width={62} height={62} viewBox="0 0 64 64" fill="none">
      <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
      <Circle cx="32" cy="32" r="21" fill="#FDE047" opacity="0.6" />
      {/* Green Recycle Arrows Circle */}
      <Path
        d="M32 14C41.9 14 50 22.1 50 32C50 41.9 41.9 50 32 50C22.1 50 14 41.9 14 32"
        stroke="#16A34A"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="16 6"
      />
      <SvgText
        x="32"
        y="38"
        fill="#15803D"
        fontSize="18"
        fontWeight="900"
        textAnchor="middle"
      >
        7
      </SvgText>
    </Svg>
  );
}

function ThumbZeroWaste0Svg() {
  return (
    <Svg width={62} height={62} viewBox="0 0 64 64" fill="none">
      <Rect width="64" height="64" rx="16" fill="#DCFCE7" />
      <Circle cx="32" cy="32" r="21" fill="#16A34A" />
      <Circle
        cx="32"
        cy="32"
        r="15"
        fill="#FFFFFF"
        stroke="#86EFAC"
        strokeWidth="2"
      />
      <SvgText
        x="32"
        y="37"
        fill="#15803D"
        fontSize="13"
        fontWeight="900"
        textAnchor="middle"
      >
        0%
      </SvgText>
    </Svg>
  );
}

function ThumbEWasteRedBinSvg() {
  return (
    <Svg width={62} height={62} viewBox="0 0 64 64" fill="none">
      <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
      {/* Red Bin */}
      <Rect x="22" y="13" width="20" height="4" rx="2" fill="#B91C1C" />
      <Rect x="16" y="16" width="32" height="5" rx="2.5" fill="#DC2626" />
      <Path d="M19 21H45L42 51H22L19 21Z" fill="#EF4444" />
      {/* Warning Skull / Exclamation Circle */}
      <Circle cx="32" cy="35" r="7" fill="#FFFFFF" />
      <Path d="M32 31V35" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
      <Circle cx="32" cy="39" r="1.4" fill="#DC2626" />
    </Svg>
  );
}

function ThumbCompostBagSvg() {
  return (
    <Svg width={62} height={62} viewBox="0 0 64 64" fill="none">
      <Rect width="64" height="64" rx="16" fill="#EAFBF0" />
      {/* Tied Organic Bag / Sprout */}
      <Path
        d="M27 16L32 22L37 16"
        stroke="#15803D"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Path
        d="M18 38C18 27 24 21 32 21C40 21 46 27 46 38C46 46 40 50 32 50C24 50 18 46 18 38Z"
        fill="#16A34A"
      />
      <Path
        d="M26 36C28 31 33 29 36 32"
        stroke="#86EFAC"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function ThumbOceanSvg() {
  return (
    <Svg width={62} height={62} viewBox="0 0 64 64" fill="none">
      <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
      <Path
        d="M8 32C16 28 24 36 32 32C40 28 48 36 56 32V56H8V32Z"
        fill="#0284C7"
      />
      <Path
        d="M8 42C16 38 24 46 32 42C40 38 48 46 56 42V56H8V42Z"
        fill="#0369A1"
      />
      <Circle cx="22" cy="20" r="6" fill="#F59E0B" />
    </Svg>
  );
}

// =================== DATA: ARTICLES (Matching Mockup Titles & Meta) ===================

const KNOWLEDGE_ARTICLES = [
  {
    id: 'art-1',
    title: 'คู่มือแยกขยะ 4 สี 4 ประเภท\nฉบับง่ายๆ ใช้ได้จริง',
    readTime: '3 นาที',
    category: 'พื้นฐานการแยกขยะ',
    categoryColor: '#16A34A',
    thumb: ThumbBin4ColorSvg,
    summary:
      'ถังขยะในประเทศไทยแบ่งออกเป็น 4 สีหลัก การแยกถูกต้องตั้งแต่ต้นทางช่วยให้ขยะกว่า 80% ถูกนำกลับมาใช้ประโยชน์ใหม่ได้ทันที',
    content: [
      {
        heading: '1. ถังขยะสีน้ำเงิน — ขยะรีไซเคิล (Recyclable)',
        body: 'สำหรับบรรจุภัณฑ์แห้งและสะอาด เช่น ขวดพลาสติกใส (PET), กระป๋องอะลูมิเนียม, ลังกระดาษ, หนังสือพิมพ์, ขวดแก้ว\n\n📌 ข้อสำคัญ: ควรเทของเหลวออกให้หมด ล้างคราบสกปรกเล็กน้อย และบีบอัดให้แบนเพื่อประหยัดพื้นที่จัดเก็บ',
      },
      {
        heading: '2. ถังขยะสีเขียว — ขยะอินทรีย์ / ขยะเปียก (Organic)',
        body: 'สำหรับเศษอาหารที่ย่อยสลายได้ เช่น เศษข้าว, กับข้าวเหลือ, เปลือกผลไม้, เศษผัก, กากกาแฟ, ใบไม้แห้ง\n\n📌 ข้อสำคัญ: อย่าใส่ถุงพลาสติกหรือโฟมปนลงไป เพราะจะทำให้หมักเป็นปุ๋ยอินทรีย์ไม่ได้',
      },
      {
        heading: '3. ถังขยะสีแดง / ส้ม — ขยะอันตราย (Hazardous)',
        body: 'สำหรับขยะที่มีสารพิษ ไวไฟ หรือโลหะหนัก เช่น ถ่านไฟฉาย, แบตเตอรี่มือถือ, หลอดไฟฟลูออเรสเซนต์, กระป๋องสเปรย์, ขวดยาหมดอายุ\n\n📌 ข้อสำคัญ: ห้ามทุบทำลายหรือเผาเด็ดขาด ควรแยกใส่ถุงเขียนป้ายชัดเจนเพื่อความปลอดภัยของเจ้าหน้าที่เก็บขยะ',
      },
      {
        heading: '4. ถังขยะสีเหลือง / เทา — ขยะทั่วไป (General)',
        body: 'สำหรับขยะที่ย่อยสลายยากและไม่คุ้มค่าต่อการรีไซเคิล เช่น ซองขนมกรุบกรอบ, ถุงพลาสติกเปื้อนแกง, กล่องโฟม, กระดาษทิชชู่ใช้แล้ว, หลอดดูดน้ำ\n\n📌 ขยะเหล่านี้จะถูกนำไปฝังกลบอย่างถูกสุขลักษณะ หรือแปรรูปเป็นเชื้อเพลิงพลังงานความร้อน (RDF)',
      },
    ],
    keyTakeaway:
      'แค่แยก "เศษอาหาร" ออกจาก "ขวดและกระดาษ" เท่านี้ขยะกว่า 70% ในบ้านคุณก็จะไม่กลายเป็นขยะเน่าเสียและรีไซเคิลได้ทันที!',
  },
  {
    id: 'art-2',
    title: 'ความลับรีไซเคิลสุดเจ๋ง 7 เบอร์\nอันไหนรีไซเคิลได้จริง?',
    readTime: '4 นาที',
    category: 'เทคโนโลยีรีไซเคิล',
    categoryColor: '#16A34A',
    thumb: ThumbPlasticCodes7Svg,
    summary:
      'สัญลักษณ์ลูกศรสามเหลี่ยมใต้ขวดพลาสติกมีตัวเลข 1-7 กำกับอยู่ แต่ละเบอร์มีคุณสมบัติและการรีไซเคิลที่แตกต่างกันอย่างสิ้นเชิง',
    content: [
      {
        heading: 'เบอร์ 1: PETE / PET (Polyethylene Terephthalate)',
        body: 'พลาสติกใส แข็งแรง ทนแรงดัน นิยมใช้ทำขวดน้ำดื่ม ขวดน้ำอัดลม\n♻️ รีไซเคิลได้ 100%! นิยมนำไปแปรรูปเป็นเส้นใยโพลีเอสเตอร์ เสื้อผ้า กระเป๋า หรือพรม',
      },
      {
        heading: 'เบอร์ 2: HDPE (High-Density Polyethylene)',
        body: 'พลาสติกเนื้อขุ่น เหนียว ทนสารเคมี เช่น ขวดนม, ขวดแชมพู, แกลลอนน้ำยาซักผ้า\n♻️ รีไซเคิลได้ง่าย นำไปหลอมทำเป็นท่อน้ำ ถังขยะ ลังพลาสติก หรือไม้เทียม',
      },
      {
        heading: 'เบอร์ 3: PVC (Polyvinyl Chloride)',
        body: 'แข็งแรง ทนสารเคมี นิยมใช้ทำท่อประปา สายยาง ม่านห้องน้ำ\n⚠️ รีไซเคิลยาก มีคลอรีนผสม ต้องนำส่งโรงงานเฉพาะทางเท่านั้น',
      },
      {
        heading: 'เบอร์ 4: LDPE (Low-Density Polyethylene)',
        body: 'พลาสติกนิ่ม ยืดหยุ่นได้ดี เช่น ฟิล์มห่ออาหาร ถุงซิปล็อก ถุงหูหิ้วเหนียว\n♻️ รีไซเคิลได้ นำไปทำถุงขยะดำ กระเบื้องปูพื้น',
      },
      {
        heading: 'เบอร์ 5: PP (Polypropylene)',
        body: 'ทนความร้อนสูง เข้าไมโครเวฟได้ เช่น กล่องอาหารเวฟ ฝาขวดน้ำ แก้วชานมไข่มุก\n♻️ รีไซเคิลได้ นำไปทำกล่องแบตเตอรี่รถยนต์ ชิ้นส่วนรถยนต์ หรือไม้กวาดพลาสติก',
      },
      {
        heading: 'เบอร์ 6: PS (Polystyrene)',
        body: 'เปราะแตกง่าย เช่น กล่องโฟม ช้อนส้อมพลาสติกสีขาว แก้วกาแฟเย็นแบบเปราะ\n⚠️ รีไซเคิลยากมาก และใช้เวลาย่อยสลายนานกว่า 500 ปี ควรหลีกเลี่ยงการใช้งาน',
      },
      {
        heading: 'เบอร์ 7: OTHER (พลาสติกชนิดอื่น ๆ)',
        body: 'พลาสติกผสม เช่น ขวดนมเด็ก โพลีคาร์บอเนต กระบอกน้ำเก็บความเย็น หรือพลาสติกชีวภาพ (Bioplastic) ที่ย่อยสลายได้ทางอุตสาหกรรม',
      },
    ],
    keyTakeaway:
      'พลาสติกเบอร์ 1, 2 และ 5 เป็นที่ต้องการของโรงรับซื้อมากที่สุด ขายได้ราคาและนำกลับมารีไซเคิลได้จริง!',
  },
  {
    id: 'art-3',
    title: 'หลักการ 7R เพื่อชีวิต Zero Waste\nลดขยะเริ่มที่ตัวเรา',
    readTime: '3 นาที',
    category: 'ไลฟ์สไตล์รักษ์โลก',
    categoryColor: '#16A34A',
    thumb: ThumbZeroWaste0Svg,
    summary:
      'การรีไซเคิลเป็นเพียงขั้นปลายทาง การปฏิวัติวิถีชีวิตด้วยหลัก 7R จะช่วยหยุดยั้งขยะตั้งแต่ต้นทางอย่างยั่งยืน',
    content: [
      {
        heading: '1. Rethink (คิดใหม่)',
        body: 'เปลี่ยนทัศนคติก่อนซื้อ ถามตัวเองว่า "จำเป็นจริงไหม หรือแค่ต้องการชั่วคราว?" เลือกสินค้าที่บรรจุภัณฑ์เป็นมิตรต่อสิ่งแวดล้อม',
      },
      {
        heading: '2. Refuse (ปฏิเสธ)',
        body: 'กล้าปฏิเสธสิ่งที่ไม่จำเป็น เช่น ถุงพลาสติกใบเล็ก หลอดดูดน้ำ ช้อนส้อมพลาสติก และใบเสร็จกระดาษที่ไม่ต้องใช้',
      },
      {
        heading: '3. Reduce (ลดการใช้)',
        body: 'ลดการบริโภคสิ่งที่สร้างขยะ single-use หันมาพกกระบอกน้ำ แก้วกาแฟส่วนตัว กล่องข้าว และถุงผ้า',
      },
      {
        heading: '4. Reuse (ใช้ซ้ำ)',
        body: 'นำของที่มีอยู่มาใช้ให้คุ้มค่าที่สุด เช่น ถุงซิปล็อกนำมาล้างใช้ซ้ำ หรือขวดแก้วนำมาเป็นขวดใส่น้ำตาล/เครื่องปรุง',
      },
      {
        heading: '5. Repair (ซ่อมแซม)',
        body: 'ซ่อมแซมเครื่องใช้ไฟฟ้า เสื้อผ้า หรือรองเท้าที่ชำรุด แทนการซื้อใหม่ทันที ยืดอายุการใช้งานให้นานที่สุด',
      },
      {
        heading: '6. Recycle (แปรรูปนำกลับมาใช้ใหม่)',
        body: 'คัดแยกขยะที่รีไซเคิลได้ ส่งต่อให้ซาเล้ง หรือจุดรับซื้อ เพื่อเข้าสู่กระบวนการหลอมแปรรูป',
      },
      {
        heading: '7. Rot (หมักย่อยสลาย)',
        body: 'นำเศษอาหาร ผักผลไม้ กากกาแฟ ไปทำปุ๋ยหมักบำรุงต้นไม้ แทนการทิ้งให้เน่าเปื่อยส่งกลิ่นเหม็นในถังขยะรวม',
      },
    ],
    keyTakeaway:
      'เริ่มจากข้อที่ง่ายที่สุดวันนี้ เช่น "พกกระบอกน้ำ" และ "ปฏิเสธถุงพลาสติก" คุณสามารถลดขยะได้มากกว่า 300 ชิ้นต่อปี!',
  },
  {
    id: 'art-4',
    title: 'ขยะอิเล็กทรอนิกส์ (E-Waste)\nต้องแยกใกล้ชิด ทิ้งที่ไหนปลอดภัย?',
    readTime: '4 นาที',
    category: 'ขยะอันตราย',
    categoryColor: '#DC2626',
    thumb: ThumbEWasteRedBinSvg,
    summary:
      'โทรศัพท์เก่า แบตเตอรี่บวม หูฟังพัง พาวเวอร์แบงค์ หากทิ้งรวมกับขยะทั่วไปจะกลายเป็นระเบิดเวลาและสารพิษสะสมในสิ่งแวดล้อม',
    content: [
      {
        heading: 'อันตรายของ E-Waste ที่ซ่อนอยู่',
        body: 'ภายในขยะอิเล็กทรอนิกส์ประกอบด้วยโลหะหนักอันตราย เช่น ตะกั่ว แคดเมียม ปรอท และสารหนู หากฝังกลบ สารเหล่านี้จะซึมลงสู่น้ำบาดาลและพืชผักที่เรารับประทาน',
      },
      {
        heading: 'แบตเตอรี่ลิเธียมบวม: อันตรายจากไฟไหม้',
        body: 'แบตเตอรี่มือถือหรือพาวเวอร์แบงค์ที่เสื่อมสภาพ หากถูกรถขยะบดอัด อาจเกิดประกายไฟระเบิดและไหม้รถเก็บขยะได้ทันที',
      },
      {
        heading: 'วิธีจัดการ E-Waste ก่อนทิ้ง',
        body: '1. สำรองข้อมูลและล้างข้อมูลส่วนตัว (Factory Reset)\n2. ติดเทปกาวใสที่ขั้วแบตเตอรี่เพื่อป้องกันการลัดวงจร\n3. ห้ามแกะ เจาะ หรือเผาแบตเตอรี่เด็ดขาด\n4. ใส่ถุงแยกปิดมิดชิด',
      },
      {
        heading: 'จุดทิ้ง E-Waste ใกล้บ้าน (ฟรี!)',
        body: 'ปัจจุบันมีจุดรับทิ้ง E-Waste มากมายในห้างสรรพสินค้า เช่น ช็อป AIS, True/Dtac, Power Buy, บุญถาวร, หรือตู้รับ E-Waste ตามสถานีรถไฟฟ้า BTS/MRT',
      },
    ],
    keyTakeaway:
      'อย่าเก็บแบตเตอรี่บวมไว้ในบ้าน และอย่าทิ้งลงถังทั่วไป นำไปหย่อนตู้รับ E-Waste ปลอดภัยและนำไปสกัดโลหะมีค่ากลับมาใช้ใหม่ได้!',
  },
  {
    id: 'art-5',
    title: 'เปลี่ยนเศษอาหารเป็นทองคำ:\nวิธีทำปุ๋ยหมักอินทรีย์ง่ายๆ ในบ้าน',
    readTime: '3 นาที',
    category: 'ปุ๋ยหมัก & ขยะอินทรีย์',
    categoryColor: '#16A34A',
    thumb: ThumbCompostBagSvg,
    summary:
      'เศษอาหารคิดเป็นกว่า 50% ของขยะทั้งหมดในครัวเรือน การหมักปุ๋ยเปลี่ยนขยะเน่าเสียให้กลายเป็นอาหารชั้นเลิศของต้นไม้',
    content: [
      {
        heading: 'สูตรลับปุ๋ยหมัก: อัตราส่วน น้ำตาล (คาร์บอน) : เขียว (ไนโตรเจน)',
        body: '• ส่วนสีเขียว (ให้ไนโตรเจน): เศษผัก, เปลือกผลไม้, กากกาแฟ, เศษอาหาร\n• ส่วนสีน้ำตาล (ให้คาร์บอน): ใบไม้แห้ง, กากมะพร้าว, กระดาษลังฉีกชิ้นเล็ก\n\n📌 อัตราส่วนที่เหมาะสมคือ น้ำตาล 2 ส่วน ต่อน้ำเขียว 1 ส่วน จะช่วยให้ไม่มีกลิ่นเหม็น!',
      },
      {
        heading: 'ขั้นตอนการทำในถังหมักรักษ์โลก (Green Cone)',
        body: '1. เจาะรูก้นถังพลาสติกแล้วฝังดินลงไป 1 ใน 3 ของถัง\n2. เทเศษอาหารลงไป สลับกับโรยใบไม้แห้งหรือดินกลบ\n3. รดน้ำจุลินทรีย์ EM หรือน้ำหมักชีวภาพสัปดาห์ละ 1 ครั้ง\n4. จุลินทรีย์และไส้เดือนจะช่วยย่อยสลายเป็นดินร่วนภายใน 30-45 วัน',
      },
      {
        heading: 'สิ่งที่ไม่ควรใส่ลงในถังหมัก',
        body: 'หลีกเลี่ยงกระดูกสัตว์ชิ้นใหญ่, น้ำมันพืชปริมาณมาก, มูลสัตว์เลี้ยง (สุนัข/แมว) เพราะอาจดึงดูดหนูหรือแมลงสาบ',
      },
    ],
    keyTakeaway:
      'ปุ๋ยหมักอินทรีย์ช่วยลดการใช้ปุ๋ยเคมี ประหยัดเงิน และลดก๊าซมีเทนที่ทำให้เกิดภาวะโลกร้อนได้โดยตรง!',
  },
  {
    id: 'art-6',
    title: 'ขยะชิ้นเดียวสะเทือนถึงทะเล:\nวงจรชีวิตขยะพลาสติก 450 ปี',
    readTime: '4 นาที',
    category: 'สิ่งแวดล้อม & มหาสมุทร',
    categoryColor: '#0284C7',
    thumb: ThumbOceanSvg,
    summary:
      'พลาสติกที่คุณใช้เพียง 10 นาที อาจต้องใช้เวลาถึง 450 ปีในการย่อยสลาย และกลับมาสู่ร่างกายเราในรูปแบบไมโครพลาสติก',
    content: [
      {
        heading: 'อายุขัยของขยะแต่ละชนิดในธรรมชาติ',
        body: '• เปลือกกล้วย/ส้ม: 2-5 สัปดาห์\n• เศษกระดาษ: 2-4 เดือน\n• ก้นกรองบุหรี่: 10-12 ปี\n• กระป๋องอะลูมิเนียม: 80-200 ปี\n• ขวดพลาสติก PET: 450 ปี\n• กล่องโฟม: มากกว่า 500 ปี (แทบไม่ย่อยสลาย)\n• ขวดแก้ว: มากกว่า 1,000,000 ปี',
      },
      {
        heading: 'การแตกตัวเป็น "ไมโครพลาสติก"',
        body: 'พลาสติกในทะเลไม่ได้หายไปไหน แต่แตกตัวเป็นอนุภาคขนาดเล็กกว่า 5 มิลลิเมตร สัตว์น้ำกินเข้าไปสะสมในห่วงโซ่อาหาร และสุดท้ายย้อนกลับมาสู่ร่างกายมนุษย์ผ่านอาหารทะเล เกลือ และน้ำดื่ม',
      },
      {
        heading: 'ทางออกที่คุณช่วยได้ตั้งแต่วันนี้',
        body: 'ร่วมกันลดการใช้ single-use plastic, คัดแยกขยะก่อนทิ้งไม่ให้หลุดรอดสู่แม่น้ำลำคลอง และสนับสนุนผลิตภัณฑ์รีไซเคิล',
      },
    ],
    keyTakeaway:
      'ทุกครั้งที่ปฏิเสธถุงพลาสติก 1 ใบ คุณกำลังช่วยชีวิตสัตว์ทะเลและรักษาระบบนิเวศให้ลูกหลานของเรา',
  },
];

// =================== DATA: VIDEOS ===================

const KNOWLEDGE_VIDEOS = [
  {
    id: 'vid-1',
    title: 'เทคนิคแยกขวดพลาสติกแบบมือโปร: แกะฉลาก แยกฝา บีบขวด',
    duration: '3:45 นาที',
    channel: 'Green Earth Thailand',
    views: '124K ครั้ง',
    description:
      'คลิปสั้นเข้าใจง่าย อธิบายวิธีจัดการขวดน้ำดื่ม PET ตั้งแต่ล้างน้ำ แกะสลากพลาสติก PVC ออก และแยกฝา PP เพื่อให้โรงงานรีไซเคิลรับซื้อได้ราคาสูงสุด',
  },
  {
    id: 'vid-2',
    title: 'เจาะลึกถังขยะ 4 สีมาตรฐานในไทย ทิ้งอย่างไรไม่ให้ปนเปื้อน',
    duration: '5:20 นาที',
    channel: 'EcoLife Studio',
    views: '98K ครั้ง',
    description:
      'สรุปชัดเจน สีไหนทิ้งอะไร ขยะชิ้นไหนคนมักทิ้งผิดบ่อยที่สุด เช่น แก้วกาแฟเย็น กล่องนม UHT และซองบะหมี่กึ่งสำเร็จรูป',
  },
  {
    id: 'vid-3',
    title: 'ทำถังหมักเศษอาหารในบ้านและคอนโด ไร้กลิ่น ไร้หนอน 100%',
    duration: '6:15 นาที',
    channel: 'Urban Farming Hub',
    views: '215K ครั้ง',
    description:
      'เปลี่ยนระเบียงห้องให้เป็นโรงงานปุ๋ยอินทรีย์ ด้วยเทคนิคการหมักแบบใช้อากาศและกากกาแฟ ไม่ส่งกลิ่นเหม็นรบกวนเพื่อนบ้าน',
  },
  {
    id: 'vid-4',
    title: 'อันตรายจากแบตเตอรี่บวมและ E-Waste: ทิ้งอย่างไรไม่ให้ไฟไหม้',
    duration: '4:10 นาที',
    channel: 'Tech & Safety Lab',
    views: '85K ครั้ง',
    description:
      'สาธิตการระเบิดของแบตเตอรี่ลิเธียมเมื่อถูกแรงกดทับ และแนะนำพิกัดตู้ดรอป E-Waste ฟรีทั่วประเทศ',
  },
  {
    id: 'vid-5',
    title: 'พาชมโรงงานรีไซเคิล: จากขวดพลาสติกใช้แล้ว กลายเป็นเสื้อผ้าแบรนด์ดัง',
    duration: '8:30 นาที',
    channel: 'Circular Economy Today',
    views: '340K ครั้ง',
    description:
      'เปิดกระบวนการบด ย่อย ล้าง และปั่นเม็ดพลาสติก rPET กลายเป็นเส้นใยถักทอเสื้อผ้าระดับโลก ช่วยลดคาร์บอนฟุตพริ้นท์มหาศาล',
  },
];

// =================== DATA: FAQs ===================

const KNOWLEDGE_FAQS = [
  {
    id: 'faq-1',
    question: 'ฝาขวดน้ำกับตัวขวดน้ำ ต้องแยกชิ้นส่วนออกจากกันไหม?',
    answer:
      'ควรแยกครับ! เพราะตัวขวดน้ำทำจากพลาสติก PET (เบอร์ 1) ส่วนฝาขวดทำจากพลาสติก HDPE หรือ PP (เบอร์ 2 หรือ 5) ซึ่งมีจุดหลอมเหลวต่างกัน การแกะฝาและห่วงฝาออกก่อนทิ้ง จะช่วยให้โรงงานรีไซเคิลนำไปหลอมแยกเกรดได้คุณภาพสูง 100%',
  },
  {
    id: 'faq-2',
    question: 'กล่องนม / กล่องน้ำผลไม้ (UHT) รีไซเคิลได้หรือไม่?',
    answer:
      'รีไซเคิลได้แน่นอนครับ! กล่อง UHT ผลิตจากเยื่อกระดาษ 75%, พลาสติก PE 20% และอะลูมิเนียมฟอยล์ 5% เพียง "ตัดกล่อง ล้างคราบน้ำนมด้านในให้สะอาด แล้วพับให้แบน" โรงงานสามารถนำไปแยกเยื่อกระดาษทำสมุด และนำอะลูมิเนียมกับพลาสติกไปอัดเป็นหลังคาหรือโต๊ะนักเรียนรักษ์โลกได้',
  },
  {
    id: 'faq-3',
    question: 'กล่องโฟมหรือถ้วยพลาสติกที่เปื้อนน้ำแกง ทิ้งถังไหน?',
    answer:
      'หากมีคราบน้ำมันและล้างไม่ออก ให้ทิ้งใน "ถังขยะทั่วไป (สีเหลือง)" ครับ เพราะคราบไขมันจะทำให้เม็ดพลาสติกรีไซเคิลเสียหาย แต่ถ้าสามารถล้างคราบไขมันออกจนสะอาดและแห้งได้ สามารถรวบรวมทิ้งถังรีไซเคิลได้ครับ',
  },
  {
    id: 'faq-4',
    question: 'กระดาษทิชชู่ใช้แล้ว ถือเป็นขยะอะไร รีไซเคิลได้ไหม?',
    answer:
      'กระดาษทิชชู่ใช้แล้วถือเป็น "ขยะทั่วไป" และไม่สามารถรีไซเคิลได้ครับ เนื่องจากเส้นใยเยื่อกระดาษสั้นมากจนไม่สามารถนำมาขึ้นรูปใหม่ได้ อีกทั้งยังมีสิ่งสกปรกและเชื้อโรคปนเปื้อน',
  },
  {
    id: 'faq-5',
    question: 'ถ่านไฟฉายและหลอดไฟ ทิ้งที่ไหนถ้าละแวกบ้านไม่มีถังแดง?',
    answer:
      'ให้รวบรวมใส่ถุงพลาสติกใส มัดปากถุงให้แน่น แล้วใช้ปากกาเมจิกเขียนหน้าถุงตัวโตๆ ว่า "ขยะอันตราย" วางแยกไว้ข้างถังขยะ เพื่อให้พนักงานเก็บขยะมองเห็นและคัดแยกไปกำจัดพิเศษ หรือนำไปหย่อนที่จุดรับ E-Waste ตามห้างสรรพสินค้าและปั๊มน้ำมันใกล้บ้านครับ',
  },
  {
    id: 'faq-6',
    question: 'แก้วกาแฟกระดาษเคลือบพลาสติก รีไซเคิลเป็นกระดาษได้ไหม?',
    answer:
      'รีไซเคิลยากมากครับ เพราะแก้วกาแฟกระดาษถูกเคลือบด้วยฟิล์มพลาสติก PE ด้านในเพื่อกันน้ำรั่วซึม โรงงานรีไซเคิลกระดาษทั่วไปไม่สามารถแยกชั้นฟิล์มนี้ได้ จึงมักถูกคัดทิ้งไปฝังกลบ ทางที่ดีที่สุดคือพกแก้วส่วนตัว (Tumbler) ไปซื้อเครื่องดื่มครับ',
  },
];

// =================== MAIN COMPONENT ===================

export default function KnowledgeScreen({ onBack }) {
  const [activeFilter, setActiveFilter] = useState('articles'); // 'articles' | 'videos' | 'faq'
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [expandedFaqId, setExpandedFaqId] = useState(null);

  const toggleFaq = (id) => {
    setExpandedFaqId((prev) => (prev === id ? null : id));
  };

  // ================= FULL PAGE 1: ARTICLE DETAIL SCREEN (เหมือนหน้าวิธีทิ้งขยะ) =================
  if (selectedArticle) {
    const ThumbComp = selectedArticle.thumb;
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => setSelectedArticle(null)}
            activeOpacity={0.7}
          >
            <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {selectedArticle.category}
          </Text>
          <View style={{ width: 38 }} />
        </View>

        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.articleDetailCard}>
            {/* Top Banner with Icon & Category */}
            <View style={styles.articleDetailBanner}>
              <View style={styles.articleBannerThumb}>
                <ThumbComp />
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <View style={styles.articleBadgePill}>
                  <Text style={styles.articleBadgePillText}>
                    {selectedArticle.category}
                  </Text>
                </View>
                <View style={styles.readTimeRow}>
                  <Clock size={12} color="#15803D" />
                  <Text style={styles.readTimeText}>
                    ใช้เวลาอ่าน {selectedArticle.readTime}
                  </Text>
                </View>
              </View>
            </View>

            {/* Article Title */}
            <Text style={styles.articleDetailPageTitle}>
              {selectedArticle.title.replace('\n', ' ')}
            </Text>

            {/* Summary Box */}
            <View style={styles.articleSummaryBox}>
              <View style={styles.summaryLabelRow}>
                <Sparkles size={14} color="#16A34A" />
                <Text style={styles.summaryLabelText}>สรุปใจความสำคัญ</Text>
              </View>
              <Text style={styles.articleSummaryText}>
                {selectedArticle.summary}
              </Text>
            </View>

            {/* Content Sections styled like Disposal Guide Steps */}
            <Text style={styles.sectionsListHeading}>เนื้อหาบทความ:</Text>
            {selectedArticle.content.map((sec, idx) => (
              <View key={idx} style={styles.contentSectionBlock}>
                <View style={styles.sectionHeaderRow}>
                  <View style={styles.sectionNumberCircle}>
                    <Text style={styles.sectionNumberText}>{idx + 1}</Text>
                  </View>
                  <Text style={styles.sectionHeadingText}>{sec.heading}</Text>
                </View>
                <Text style={styles.sectionBodyText}>{sec.body}</Text>
              </View>
            ))}

            {/* Key Takeaway Card */}
            {selectedArticle.keyTakeaway && (
              <View style={styles.keyTakeawayCard}>
                <View style={styles.takeawayHeaderRow}>
                  <CheckCircle2 size={16} color="#15803D" />
                  <Text style={styles.takeawayHeading}>ข้อคิดประจำบทความ:</Text>
                </View>
                <Text style={styles.takeawayBodyText}>
                  {selectedArticle.keyTakeaway}
                </Text>
              </View>
            )}

            {/* Bottom Back Button */}
            <TouchableOpacity
              style={styles.backToListBtn}
              onPress={() => setSelectedArticle(null)}
              activeOpacity={0.85}
            >
              <ChevronLeft size={18} color="#FFFFFF" strokeWidth={2.5} />
              <Text style={styles.backToListBtnText}>กลับสู่หน้ารวมบทความ</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ================= FULL PAGE 2: VIDEO DETAIL SCREEN =================
  if (selectedVideo) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => setSelectedVideo(null)}
            activeOpacity={0.7}
          >
            <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            วิดีโอแนะนำ
          </Text>
          <View style={{ width: 38 }} />
        </View>

        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.articleDetailCard}>
            <View style={styles.fullVideoBox}>
              <PlayCircle size={64} color="#FFFFFF" strokeWidth={2.2} />
              <Text style={styles.fullVideoTitle}>{selectedVideo.title}</Text>
              <View style={styles.fullVideoBadgeRow}>
                <Text style={styles.fullVideoBadge}>
                  ⏱️ {selectedVideo.duration}
                </Text>
                <Text style={styles.fullVideoBadge}>
                  📺 {selectedVideo.channel}
                </Text>
              </View>
            </View>

            <View style={styles.videoDetailContent}>
              <Text style={styles.videoSectionHeading}>คำอธิบายวิดีโอ:</Text>
              <Text style={styles.videoDetailDesc}>
                {selectedVideo.description}
              </Text>
            </View>

            <View style={styles.keyTakeawayCard}>
              <View style={styles.takeawayHeaderRow}>
                <CheckCircle2 size={16} color="#15803D" />
                <Text style={styles.takeawayHeading}>ประโยชน์ที่ได้รับ:</Text>
              </View>
              <Text style={styles.takeawayBodyText}>
                การเรียนรู้ผ่านวิดีโอสาธิตช่วยให้เห็นขั้นตอนและเทคนิคการคัดแยกขยะได้อย่างถูกต้องและนำไปปฏิบัติในชีวิตประจำวันได้ทันที
              </Text>
            </View>

            <TouchableOpacity
              style={styles.backToListBtn}
              onPress={() => setSelectedVideo(null)}
              activeOpacity={0.85}
            >
              <ChevronLeft size={18} color="#FFFFFF" strokeWidth={2.5} />
              <Text style={styles.backToListBtnText}>กลับสู่หน้ารวมวิดีโอ</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ================= MAIN SCREEN: KNOWLEDGE HUB (Matching Mockup 100%) =================
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

      <View style={styles.bottomLandscape} pointerEvents="none">
        <HillsFooterSvg width={460} height={105} />
      </View>

      {/* Top Header with Leaves & Settings Gear matching Mockup */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
          <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
        </TouchableOpacity>

        <View style={styles.headerCenterRow}>
          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={{ marginRight: 5 }}>
            <Path
              d="M5 4C5 4 3 12 9 17C15 22 20 17 20 12C20 7 13 4 5 4Z"
              fill="#86EFAC"
            />
          </Svg>
          <Text style={styles.headerTitle}>ความรู้เรื่องขยะ</Text>
          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={{ marginLeft: 5 }}>
            <Path
              d="M19 4C19 4 21 12 15 17C9 22 4 17 4 12C4 7 11 4 19 4Z"
              fill="#86EFAC"
            />
          </Svg>
        </View>

        <TouchableOpacity
          style={styles.gearBtn}
          onPress={() =>
            Alert.alert('คลังความรู้เรื่องขยะ 🌱', 'เลือกอ่านบทความ ชมวิดีโอ หรือดูคำถามที่พบบ่อยเกี่ยวกับการคัดแยกขยะได้เลย')
          }
          activeOpacity={0.75}
        >
          <Settings size={20} color="#16A34A" strokeWidth={2.3} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Hero Banner matching Mockup: Lightbulb + Eco Knowledge Hub + Earth Reading Book */}
        <TouchableOpacity
          style={styles.bannerCard}
          onPress={() => setSelectedArticle(KNOWLEDGE_ARTICLES[0])}
          activeOpacity={0.9}
        >
          {/* Left Lightbulb */}
          <View style={styles.bannerBulbCol}>
            <LightbulbHeroSvg />
          </View>

          {/* Center Text */}
          <View style={styles.bannerTextCol}>
            <View style={styles.greenEcoPill}>
              <Text style={styles.greenEcoPillText}>Eco Knowledge Hub</Text>
            </View>
            <Text style={styles.bannerTitle}>แยกขยะถูกวิธี</Text>
            <Text style={styles.bannerSub}>เริ่มได้จากตัวเรา</Text>
            <View style={styles.bannerQuoteRow}>
              <Text style={styles.bannerQuoteText}>&ldquo;อ่านรู้เรื่องน่าเพิ่มขึ้น&rdquo;</Text>
              <View style={styles.bannerMiniArrowCircle}>
                <ChevronRight size={12} color="#0F172A" strokeWidth={2.8} />
              </View>
            </View>
          </View>

          {/* Right Cute Earth Reading Book */}
          <View style={styles.bannerVisualBox}>
            <EarthReadingBookSvg />
          </View>
        </TouchableOpacity>

        {/* Filter Pills: บทความ (6) | วิดีโอ (5) | FAQ (6) */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterPill, activeFilter === 'articles' && styles.filterPillActive]}
            onPress={() => setActiveFilter('articles')}
            activeOpacity={0.8}
          >
            <BookOpen
              size={15}
              color={activeFilter === 'articles' ? '#FFFFFF' : '#334155'}
              style={{ marginRight: 6 }}
            />
            <Text
              style={[
                styles.filterText,
                activeFilter === 'articles' && styles.filterTextActive,
              ]}
            >
              บทความ ({KNOWLEDGE_ARTICLES.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterPill, activeFilter === 'videos' && styles.filterPillActive]}
            onPress={() => setActiveFilter('videos')}
            activeOpacity={0.8}
          >
            <PlayCircle
              size={15}
              color={activeFilter === 'videos' ? '#FFFFFF' : '#334155'}
              style={{ marginRight: 6 }}
            />
            <Text
              style={[
                styles.filterText,
                activeFilter === 'videos' && styles.filterTextActive,
              ]}
            >
              วิดีโอ ({KNOWLEDGE_VIDEOS.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterPill, activeFilter === 'faq' && styles.filterPillActive]}
            onPress={() => setActiveFilter('faq')}
            activeOpacity={0.8}
          >
            <HelpCircle
              size={15}
              color={activeFilter === 'faq' ? '#FFFFFF' : '#334155'}
              style={{ marginRight: 6 }}
            />
            <Text
              style={[styles.filterText, activeFilter === 'faq' && styles.filterTextActive]}
            >
              FAQ ({KNOWLEDGE_FAQS.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* ================= SECTION 1: ARTICLES ================= */}
        {activeFilter === 'articles' && (
          <View style={styles.articlesList}>
            {KNOWLEDGE_ARTICLES.map((item) => {
              const ThumbComp = item.thumb;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.articleCard}
                  onPress={() => setSelectedArticle(item)}
                  activeOpacity={0.82}
                >
                  <View style={styles.articleThumb}>
                    <ThumbComp />
                  </View>

                  <View style={styles.articleInfoCol}>
                    <View style={styles.articleMetaRow}>
                      <Text
                        style={[
                          styles.articleCategory,
                          { color: item.categoryColor || '#16A34A' },
                        ]}
                      >
                        {item.category}
                      </Text>
                      <View style={styles.dotSeparator} />
                      <Clock size={11} color="#64748B" />
                      <Text style={styles.articleReadTime}>{item.readTime}</Text>
                    </View>
                    <Text style={styles.articleTitle}>{item.title}</Text>
                    <Text style={styles.readMoreLink}>อ่านต่อ &gt;</Text>
                  </View>

                  <ChevronRight size={18} color="#94A3B8" />
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* ================= SECTION 2: VIDEOS ================= */}
        {activeFilter === 'videos' && (
          <View style={styles.videosList}>
            {KNOWLEDGE_VIDEOS.map((vid) => (
              <TouchableOpacity
                key={vid.id}
                style={styles.videoCard}
                onPress={() => setSelectedVideo(vid)}
                activeOpacity={0.85}
              >
                <View style={styles.videoThumbnailBox}>
                  <PlayCircle size={44} color="#FFFFFF" strokeWidth={2.2} />
                  <View style={styles.videoDurationPill}>
                    <Text style={styles.videoDurationText}>{vid.duration}</Text>
                  </View>
                </View>

                <View style={styles.videoInfoArea}>
                  <Text style={styles.videoTitleText}>{vid.title}</Text>
                  <Text style={styles.videoChannelText}>
                    {vid.channel} • ยอดดู {vid.views}
                  </Text>
                  <Text style={styles.videoDescText} numberOfLines={2}>
                    {vid.description}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* ================= SECTION 3: FAQ ================= */}
        {activeFilter === 'faq' && (
          <View style={styles.faqList}>
            <View style={styles.faqNoticeBox}>
              <HelpCircle size={18} color="#15803D" style={{ marginTop: 2 }} />
              <Text style={styles.faqNoticeText}>
                รวมข้อสงสัยที่พบบ่อยเกี่ยวกับการแยกขยะ แตะที่หัวข้อเพื่อเปิดอ่านคำตอบได้เลยครับ 🌱
              </Text>
            </View>

            {KNOWLEDGE_FAQS.map((faq) => {
              const isOpen = expandedFaqId === faq.id;
              return (
                <View key={faq.id} style={styles.faqCard}>
                  <TouchableOpacity
                    style={styles.faqQuestionRow}
                    onPress={() => toggleFaq(faq.id)}
                    activeOpacity={0.75}
                  >
                    <View style={styles.faqQuestionIconCircle}>
                      <Text style={styles.faqQLetter}>Q</Text>
                    </View>
                    <Text style={styles.faqQuestionText}>{faq.question}</Text>
                    <ChevronDown
                      size={20}
                      color="#64748B"
                      style={{
                        transform: [{ rotate: isOpen ? '180deg' : '0deg' }],
                      }}
                    />
                  </TouchableOpacity>

                  {isOpen && (
                    <View style={styles.faqAnswerBox}>
                      <View style={styles.faqAnswerIconCircle}>
                        <Text style={styles.faqALetter}>A</Text>
                      </View>
                      <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4FBF7',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 16 : 0,
  },
  bottomLandscape: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  backBtn: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111827',
  },
  gearBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 40,
  },
  bannerCard: {
    backgroundColor: '#DDF2FD',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  bannerBulbCol: {
    marginRight: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTextCol: {
    flex: 1,
    justifyContent: 'center',
  },
  greenEcoPill: {
    backgroundColor: '#22C55E',
    paddingHorizontal: 10,
    paddingVertical: 3.5,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 5,
  },
  greenEcoPillText: {
    fontSize: 10.5,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
    lineHeight: 22,
  },
  bannerSub: {
    fontSize: 15.5,
    color: '#1E293B',
    marginBottom: 6,
    fontWeight: '800',
  },
  bannerQuoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bannerQuoteText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#334155',
  },
  bannerMiniArrowCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerVisualBox: {
    marginLeft: 2,
    marginRight: -4,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8.5,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterPillActive: {
    backgroundColor: '#16A34A',
    borderColor: '#16A34A',
  },
  filterText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#334155',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  articlesList: {
    gap: 10,
  },
  articleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  articleThumb: {
    width: 62,
    height: 62,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 12,
  },
  articleInfoCol: {
    flex: 1,
  },
  articleMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  articleCategory: {
    fontSize: 11,
    fontWeight: '800',
  },
  dotSeparator: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#94A3B8',
    marginHorizontal: 6,
  },
  articleReadTime: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    marginLeft: 3,
  },
  articleTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#111827',
    lineHeight: 19.5,
    marginBottom: 4,
  },
  readMoreLink: {
    fontSize: 12,
    fontWeight: '800',
    color: '#16A34A',
  },
  videosList: {
    gap: 14,
  },
  videoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  videoThumbnailBox: {
    width: '100%',
    height: 140,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  videoDurationPill: {
    position: 'absolute',
    bottom: 8,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.75)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  videoDurationText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '700',
  },
  videoInfoArea: {
    padding: 14,
  },
  videoTitleText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#111827',
    lineHeight: 21,
    marginBottom: 4,
  },
  videoChannelText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#16A34A',
    marginBottom: 6,
  },
  videoDescText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#4B5563',
    lineHeight: 18,
  },
  faqList: {
    gap: 10,
  },
  faqNoticeBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#ECFDF5',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#A7F3D0',
    marginBottom: 6,
  },
  faqNoticeText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#166534',
    lineHeight: 19,
  },
  faqCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  faqQuestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  faqQuestionIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  faqQLetter: {
    fontSize: 14,
    fontWeight: '900',
    color: '#2563EB',
  },
  faqQuestionText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
    lineHeight: 20,
  },
  faqAnswerBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingBottom: 14,
    paddingTop: 4,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    backgroundColor: '#F8FAFC',
  },
  faqAnswerIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  faqALetter: {
    fontSize: 13,
    fontWeight: '900',
    color: '#15803D',
  },
  faqAnswerText: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '500',
    color: '#334155',
    lineHeight: 21,
  },

  // ================= FULL PAGE ARTICLE DETAIL STYLES =================
  articleDetailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 20,
  },
  articleDetailBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#DCFCE7',
    marginBottom: 16,
  },
  articleBannerThumb: {
    width: 62,
    height: 62,
    borderRadius: 16,
    overflow: 'hidden',
  },
  articleBadgePill: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  articleBadgePillText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#15803D',
  },
  readTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readTimeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
  },
  articleDetailPageTitle: {
    fontSize: 21,
    fontWeight: '900',
    color: '#111827',
    lineHeight: 29,
    marginBottom: 14,
  },
  articleSummaryBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#22C55E',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: 18,
  },
  summaryLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  summaryLabelText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#16A34A',
  },
  articleSummaryText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#334155',
    lineHeight: 20,
  },
  sectionsListHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  contentSectionBlock: {
    marginBottom: 16,
    backgroundColor: '#FAFAFA',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  sectionNumberCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionNumberText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#15803D',
  },
  sectionHeadingText: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '800',
    color: '#111827',
    lineHeight: 20,
  },
  sectionBodyText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#4B5563',
    lineHeight: 21,
  },
  keyTakeawayCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    marginTop: 4,
    marginBottom: 20,
  },
  takeawayHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  takeawayHeading: {
    fontSize: 13.5,
    fontWeight: '900',
    color: '#1E40AF',
  },
  takeawayBodyText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E3A8A',
    lineHeight: 19,
  },
  backToListBtn: {
    backgroundColor: '#22C55E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 24,
    gap: 6,
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  backToListBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  // ================= FULL PAGE VIDEO DETAIL STYLES =================
  fullVideoBox: {
    width: '100%',
    height: 190,
    backgroundColor: '#0F172A',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginBottom: 16,
  },
  fullVideoTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 21,
  },
  fullVideoBadgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  fullVideoBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    color: '#E2E8F0',
    fontSize: 11.5,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  videoDetailContent: {
    marginBottom: 16,
  },
  videoSectionHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 6,
  },
  videoDetailDesc: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#4B5563',
    lineHeight: 21,
  },
});
