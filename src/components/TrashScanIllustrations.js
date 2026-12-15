import React from 'react';
import { View } from 'react-native';
import Svg, {
  Path,
  Circle,
  Rect,
  G,
  Defs,
  LinearGradient,
  Stop,
  Ellipse,
} from 'react-native-svg';

/**
 * 1. Three-Arrow Recycle Logo (TrashScan Brand Icon)
 */
export function RecycleLogoSvg({ size = 34 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <Defs>
        <LinearGradient id="recGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#4ADE80" />
          <Stop offset="100%" stopColor="#16A34A" />
        </LinearGradient>
      </Defs>
      {/* Top arrow */}
      <Path
        d="M27 11L32 5L39 14L34 14L27 25L19 20L27 11Z"
        fill="url(#recGrad)"
      />
      <Path
        d="M33 8L43 24L35 28L26 13L33 8Z"
        fill="#15803D"
      />
      <Path d="M45 21L44 30L35 28L45 21Z" fill="#22C55E" />

      {/* Bottom Right arrow */}
      <Path
        d="M52 35L57 44L47 52H36V42H46L52 35Z"
        fill="#16A34A"
      />
      <Path d="M38 38L31 46L38 54V38Z" fill="#22C55E" />

      {/* Bottom Left arrow */}
      <Path
        d="M26 52H15L8 42L15 31L23 36L18 43H26V52Z"
        fill="#15803D"
      />
      <Path d="M12 29L22 27L24 37L12 29Z" fill="#4ADE80" />
    </Svg>
  );
}

/**
 * 2. Colored Recycling Bin with White Lid, Wheels & Recycle Symbol
 */
export function ColoredBinSvg({ color = '#2563EB', lidColor, size = 56 }) {
  const topColor = lidColor || color;
  return (
    <Svg width={size} height={size * 1.12} viewBox="0 0 80 90" fill="none">
      {/* Shadow */}
      <Ellipse cx="40" cy="84" rx="26" ry="4" fill="rgba(0,0,0,0.12)" />
      {/* Handle on top lid */}
      <Rect x="30" y="6" width="20" height="6" rx="3" fill={topColor} />
      {/* Bin Lid */}
      <Rect x="12" y="11" width="56" height="10" rx="5" fill={topColor} />
      <Rect x="14" y="18" width="52" height="3" fill="rgba(0,0,0,0.15)" />
      {/* Bin Body Trapezoid */}
      <Path
        d="M17 21H63L57 78C56.6 81 54 83 51 83H29C26 83 23.4 81 23 78L17 21Z"
        fill={color}
      />
      {/* Subtle Highlight on Left */}
      <Path
        d="M21 24H27L31 79H26L21 24Z"
        fill="rgba(255,255,255,0.18)"
      />
      {/* White Recycle Emblem in Center */}
      <G transform="translate(27, 37) scale(0.82)">
        <Circle cx="16" cy="16" r="14" fill="rgba(255,255,255,0.18)" />
        {/* Triangle arrows */}
        <Path
          d="M16 5L22 13H18V19H14V13H10L16 5Z"
          fill="#FFFFFF"
        />
        <Path
          d="M8 23L13 16L16 21L22 17L25 23H8Z"
          fill="#FFFFFF"
        />
      </G>
    </Svg>
  );
}

/**
 * 3. Cute Earth Holding Recycling Bin with City Skyline & Clouds (Home Hero Illustration)
 */
export function CuteEarthHeroSvg({ width = 280, height = 195 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 320 220" fill="none">
      <Defs>
        <LinearGradient id="skyGlow" x1="0.5" y1="0" x2="0.5" y2="1">
          <Stop offset="0%" stopColor="#E0F7FA" stopOpacity="0.6" />
          <Stop offset="100%" stopColor="#DCFCE7" stopOpacity="0.9" />
        </LinearGradient>
        <LinearGradient id="oceanGrad" x1="0.2" y1="0.1" x2="0.8" y2="0.9">
          <Stop offset="0%" stopColor="#38BDF8" />
          <Stop offset="100%" stopColor="#0284C7" />
        </LinearGradient>
        <LinearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#86EFAC" />
          <Stop offset="100%" stopColor="#22C55E" />
        </LinearGradient>
        <LinearGradient id="hillGrad" x1="0.5" y1="0" x2="0.5" y2="1">
          <Stop offset="0%" stopColor="#86EFAC" />
          <Stop offset="100%" stopColor="#4ADE80" />
        </LinearGradient>
      </Defs>

      {/* Soft Circular Aura */}
      <Circle cx="160" cy="108" r="95" fill="url(#skyGlow)" />

      {/* City Skyline Silhouettes in Background */}
      <G opacity="0.38">
        <Rect x="28" y="88" width="22" height="75" rx="2" fill="#6EE7B7" />
        <Rect x="54" y="70" width="26" height="90" rx="2" fill="#34D399" />
        <Rect x="242" y="74" width="25" height="86" rx="2" fill="#34D399" />
        <Rect x="272" y="94" width="20" height="68" rx="2" fill="#6EE7B7" />
      </G>

      {/* Floating White Clouds */}
      <G opacity="0.9">
        <Circle cx="56" cy="54" r="10" fill="#FFFFFF" />
        <Circle cx="68" cy="51" r="13" fill="#FFFFFF" />
        <Circle cx="80" cy="55" r="9" fill="#FFFFFF" />
        <Circle cx="248" cy="46" r="9" fill="#FFFFFF" />
        <Circle cx="260" cy="43" r="12" fill="#FFFFFF" />
        <Circle cx="272" cy="47" r="8" fill="#FFFFFF" />
      </G>

      {/* Rolling Green Hills at Base */}
      <Ellipse cx="95" cy="182" rx="95" ry="30" fill="#A7F3D0" />
      <Ellipse cx="225" cy="182" rx="95" ry="30" fill="#6EE7B7" />
      <Ellipse cx="160" cy="190" rx="135" ry="32" fill="url(#hillGrad)" />

      {/* Cute Bushes */}
      <Circle cx="48" cy="158" r="14" fill="#4ADE80" />
      <Circle cx="64" cy="162" r="11" fill="#22C55E" />
      <Circle cx="268" cy="158" r="14" fill="#4ADE80" />
      <Circle cx="252" cy="162" r="11" fill="#22C55E" />

      {/* Cute Earth Globe */}
      <Circle cx="160" cy="96" r="62" fill="url(#oceanGrad)" />

      {/* Continents on Globe */}
      <Path
        d="M112 64C122 58 136 65 138 76C140 87 128 96 122 106C116 116 105 110 101 97C98 84 103 70 112 64Z"
        fill="url(#landGrad)"
      />
      <Path
        d="M182 50C196 54 212 68 214 84C216 100 202 114 192 108C182 102 178 88 172 76C166 64 172 47 182 50Z"
        fill="url(#landGrad)"
      />
      <Path
        d="M142 36C155 34 168 38 172 46C162 52 146 50 142 36Z"
        fill="#86EFAC"
      />

      {/* Little Sprout on top of Earth */}
      <Path d="M160 34V22" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
      <Path d="M160 24C160 16 172 14 174 22C170 26 162 26 160 24Z" fill="#22C55E" />
      <Path d="M160 26C160 19 149 17 147 24C151 28 158 28 160 26Z" fill="#4ADE80" />

      {/* Cute Kawaii Face on Earth */}
      {/* Left Eye */}
      <Circle cx="137" cy="86" r="5.5" fill="#0F172A" />
      <Circle cx="135" cy="84" r="2" fill="#FFFFFF" />
      {/* Right Eye */}
      <Circle cx="183" cy="86" r="5.5" fill="#0F172A" />
      <Circle cx="181" cy="84" r="2" fill="#FFFFFF" />
      {/* Pink Cheeks */}
      <Ellipse cx="126" cy="94" rx="6" ry="3.5" fill="#F472B6" opacity="0.65" />
      <Ellipse cx="194" cy="94" rx="6" ry="3.5" fill="#F472B6" opacity="0.65" />
      {/* Cute Happy Smile */}
      <Path
        d="M152 91C155 97 165 97 168 91"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Green Recycling Bin Held by Earth */}
      <G transform="translate(125, 114)">
        {/* Bin Lid */}
        <Rect x="10" y="4" width="50" height="8" rx="4" fill="#15803D" />
        <Rect x="26" y="0" width="18" height="5" rx="2.5" fill="#15803D" />
        {/* Bin Body */}
        <Path
          d="M14 12H56L51 64C50.6 67 48 69 45 69H25C22 69 19.4 67 19 64L14 12Z"
          fill="#16A34A"
        />
        {/* Recycle Triangle Symbol */}
        <Circle cx="35" cy="40" r="13" fill="rgba(255,255,255,0.2)" />
        <Path d="M35 30L41 38H29L35 30Z" fill="#FFFFFF" />
        <Path d="M27 46L32 39L35 44L41 40L43 46H27Z" fill="#FFFFFF" />
      </G>

      {/* Earth Cute Hands Hugging the Bin */}
      <Circle cx="132" cy="144" r="10" fill="#4ADE80" stroke="#16A34A" strokeWidth="2" />
      <Circle cx="188" cy="144" r="10" fill="#4ADE80" stroke="#16A34A" strokeWidth="2" />
    </Svg>
  );
}

/**
 * 4. Cute Leaf Character with Magnifying Glass (Screen 3 Analyzing)
 */
export function CuteLeafAnalyzingSvg({ size = 180 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      <Defs>
        <LinearGradient id="leafCharGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#86EFAC" />
          <Stop offset="55%" stopColor="#4ADE80" />
          <Stop offset="100%" stopColor="#16A34A" />
        </LinearGradient>
      </Defs>

      {/* Outer Soft Glow Ring */}
      <Circle cx="100" cy="100" r="84" fill="#E8F8EE" />
      <Circle cx="100" cy="100" r="68" fill="#D1FAE5" />

      {/* Sparkles around leaf */}
      <Path d="M40 52L43 60L51 63L43 66L40 74L37 66L29 63L37 60L40 52Z" fill="#4ADE80" />
      <Path d="M158 46L160 51L165 53L160 55L158 60L156 55L151 53L156 51L158 46Z" fill="#34D399" />
      <Circle cx="46" cy="138" r="4" fill="#86EFAC" />

      {/* Cute Teardrop Leaf Shape */}
      <Path
        d="M148 48C148 48 158 108 126 136C94 164 56 144 52 112C48 80 86 48 148 48Z"
        fill="url(#leafCharGrad)"
      />
      {/* Leaf Vein */}
      <Path
        d="M64 132C85 115 115 85 142 54"
        stroke="#BBF7D0"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Leaf Stem */}
      <Path
        d="M60 134C52 142 44 144 40 140"
        stroke="#15803D"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Kawaii Eyes & Smile on Leaf */}
      <Circle cx="86" cy="98" r="5.5" fill="#1E293B" />
      <Circle cx="84.5" cy="96" r="2" fill="#FFFFFF" />

      <Circle cx="118" cy="98" r="5.5" fill="#1E293B" />
      <Circle cx="116.5" cy="96" r="2" fill="#FFFFFF" />

      {/* Rosy Cheeks */}
      <Ellipse cx="76" cy="106" rx="6" ry="3.5" fill="#F87171" opacity="0.55" />
      <Ellipse cx="128" cy="106" rx="6" ry="3.5" fill="#F87171" opacity="0.55" />

      {/* Cute Mouth */}
      <Path
        d="M97 104C100 109 106 109 109 104"
        stroke="#1E293B"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Magnifying Glass */}
      <G transform="translate(115, 102)">
        {/* Handle */}
        <Path
          d="M36 36L52 52"
          stroke="#1E3A8A"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Lens Rim */}
        <Circle
          cx="22"
          cy="22"
          r="19"
          fill="rgba(224, 242, 254, 0.75)"
          stroke="#1E3A8A"
          strokeWidth="5"
        />
        {/* Lens Glint */}
        <Path
          d="M13 14C16 11 21 10 25 12"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </G>
    </Svg>
  );
}

/**
 * 5. Water Bottle Illustration (Used when previewing default Plastic Bottle)
 */
export function PlasticBottleVisualSvg({ size = 140 }) {
  return (
    <Svg width={size} height={size * 1.15} viewBox="0 0 120 140" fill="none">
      <Defs>
        <LinearGradient id="bottleBody" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.85" />
          <Stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.95" />
          <Stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.85" />
        </LinearGradient>
      </Defs>
      {/* Bottle Cap */}
      <Rect x="47" y="8" width="26" height="12" rx="3" fill="#2563EB" />
      <Rect x="45" y="18" width="30" height="4" rx="2" fill="#1D4ED8" />
      {/* Neck */}
      <Path d="M48 22H72L78 38H42L48 22Z" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
      {/* Main Bottle Body */}
      <Rect
        x="36"
        y="38"
        width="48"
        height="88"
        rx="12"
        fill="url(#bottleBody)"
        stroke="#38BDF8"
        strokeWidth="2"
      />
      {/* Horizontal Ridges */}
      <Path d="M38 56H82" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M38 72H82" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M38 92H82" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M38 108H82" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" />
      {/* Vertical Highlight */}
      <Rect x="43" y="44" width="6" height="74" rx="3" fill="rgba(255,255,255,0.65)" />
    </Svg>
  );
}

/**
 * 6. Cute Boy Avatar (Screen 10 Profile "Green Lover")
 */
export function CuteBoyAvatarSvg({ size = 86 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {/* Green Soft Circle Bg */}
      <Circle cx="50" cy="50" r="46" fill="#A7F3D0" stroke="#DCFCE7" strokeWidth="4" />
      {/* Green Shirt Shoulders */}
      <Path d="M20 88C24 72 36 68 50 68C64 68 76 72 80 88" fill="#16A34A" />
      {/* White Collar */}
      <Path d="M42 68L50 76L58 68" fill="#DCFCE7" />
      {/* Neck */}
      <Rect x="44" y="58" width="12" height="12" rx="4" fill="#FDE68A" />
      {/* Ears */}
      <Circle cx="29" cy="48" r="6" fill="#FCD34D" />
      <Circle cx="71" cy="48" r="6" fill="#FCD34D" />
      {/* Face */}
      <Rect x="31" y="28" width="38" height="36" rx="18" fill="#FDE68A" />
      {/* Cute Brown Hair */}
      <Path
        d="M28 42C28 26 38 18 52 18C66 18 73 27 72 42C67 34 60 31 50 32C40 33 33 36 28 42Z"
        fill="#451A03"
      />
      {/* Eyes */}
      <Circle cx="42" cy="46" r="3" fill="#1E293B" />
      <Circle cx="58" cy="46" r="3" fill="#1E293B" />
      {/* Blush */}
      <Ellipse cx="37" cy="51" rx="4" ry="2" fill="#F87171" opacity="0.45" />
      <Ellipse cx="63" cy="51" rx="4" ry="2" fill="#F87171" opacity="0.45" />
      {/* Smile */}
      <Path
        d="M46 53C48 56 52 56 54 53"
        stroke="#451A03"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * 7. Sprout in Soil Mound (Screen 7 Statistics Bottom Right)
 */
export function SproutSoilSvg({ width = 90, height = 75 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 100 85" fill="none">
      {/* Soil Mound */}
      <Ellipse cx="52" cy="72" rx="40" ry="12" fill="#78350F" />
      <Ellipse cx="52" cy="68" rx="32" ry="10" fill="#92400E" />
      <Circle cx="36" cy="68" r="3" fill="#B45309" />
      <Circle cx="66" cy="70" r="2.5" fill="#B45309" />
      <Circle cx="48" cy="63" r="2" fill="#B45309" />
      {/* Plant Stem */}
      <Path
        d="M52 64V26"
        stroke="#16A34A"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Left Leaf */}
      <Path
        d="M52 38C52 24 30 18 24 28C28 40 44 42 52 38Z"
        fill="#22C55E"
      />
      {/* Right Leaf */}
      <Path
        d="M52 28C52 14 74 8 80 18C76 30 60 32 52 28Z"
        fill="#4ADE80"
      />
    </Svg>
  );
}

/**
 * 8. Landscape Hills Footer Background with Cute Corner Leaves
 */
export function HillsFooterSvg({ width = 440, height = 100 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 440 100" fill="none" preserveAspectRatio="none">
      {/* Left Cute Leaves */}
      <Path
        d="M16 68C4 46 8 24 24 20C34 32 30 54 16 68Z"
        fill="#22C55E"
      />
      <Path
        d="M34 72C26 52 34 34 48 32C54 44 46 62 34 72Z"
        fill="#4ADE80"
      />
      {/* Right Cute Leaves */}
      <Path
        d="M422 68C434 46 430 24 414 20C404 32 408 54 422 68Z"
        fill="#22C55E"
      />
      <Path
        d="M402 74C410 54 402 36 388 34C382 46 390 64 402 74Z"
        fill="#4ADE80"
      />
      {/* Back Soft Hill */}
      <Path
        d="M0 52C100 20 200 72 310 38C370 20 415 32 440 44V100H0V52Z"
        fill="#BBF7D0"
        opacity="0.75"
      />
      {/* Front Lush Hill */}
      <Path
        d="M0 68C130 42 245 80 440 50V100H0V68Z"
        fill="#86EFAC"
        opacity="0.88"
      />
    </Svg>
  );
}

