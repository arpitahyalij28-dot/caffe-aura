import { forwardRef } from 'react';

/**
 * High-craft ceramic espresso cup & saucer SVG.
 * Opening ellipse stays locked at (200, 96, rx=84, ry=18) so the existing
 * stream, steam, and timeline coordinates remain aligned to the sub-pixel.
 */
const FOAM_BUBBLES = [
  // Outer crema ring bubbles (foreshortened ellipses for overhead perspective)
  { id: 'b1', cx: 131, cy: 96.6, rx: 1.8, ry: 0.95, opacity: 0.62, fill: '#F3E4D0', group: 0 },
  { id: 'b2', cx: 138, cy: 93.4, rx: 1.15, ry: 0.62, opacity: 0.48, fill: '#FFFDF9', group: 1 },
  { id: 'b3', cx: 147, cy: 103.6, rx: 2.0, ry: 1.05, opacity: 0.56, fill: '#EED9BF', group: 2 },
  { id: 'b4', cx: 158, cy: 106.8, rx: 1.1, ry: 0.6, opacity: 0.68, fill: '#FFFDF9', group: 0 },
  { id: 'b5', cx: 154, cy: 90.2, rx: 1.5, ry: 0.78, opacity: 0.45, fill: '#EED9BF', group: 1 },
  { id: 'b6', cx: 169, cy: 88.6, rx: 1.0, ry: 0.54, opacity: 0.52, fill: '#FFFDF9', group: 2 },
  { id: 'b7', cx: 164, cy: 109.2, rx: 1.35, ry: 0.7, opacity: 0.42, fill: '#F5EFE6', group: 1 },
  { id: 'b8', cx: 176, cy: 109.9, rx: 0.95, ry: 0.5, opacity: 0.6, fill: '#FFFDF9', group: 0 },
  { id: 'b9', cx: 229, cy: 88.9, rx: 1.25, ry: 0.66, opacity: 0.5, fill: '#F3E4D0', group: 2 },
  { id: 'b10', cx: 244, cy: 90.8, rx: 1.7, ry: 0.88, opacity: 0.58, fill: '#EED9BF', group: 0 },
  { id: 'b11', cx: 256, cy: 94.2, rx: 1.1, ry: 0.58, opacity: 0.66, fill: '#FFFDF9', group: 1 },
  { id: 'b12', cx: 267, cy: 97.6, rx: 1.9, ry: 0.96, opacity: 0.52, fill: '#EBD3B5', group: 2 },
  { id: 'b13', cx: 259, cy: 102.4, rx: 1.3, ry: 0.68, opacity: 0.44, fill: '#FFFDF9', group: 0 },
  { id: 'b14', cx: 246, cy: 106.1, rx: 1.65, ry: 0.85, opacity: 0.55, fill: '#F3E4D0', group: 1 },
  { id: 'b15', cx: 231, cy: 108.8, rx: 1.05, ry: 0.56, opacity: 0.64, fill: '#FFFDF9', group: 2 },
  { id: 'b16', cx: 217, cy: 110.2, rx: 1.35, ry: 0.68, opacity: 0.46, fill: '#EED9BF', group: 0 },
  { id: 'b17', cx: 141, cy: 100.4, rx: 0.9, ry: 0.48, opacity: 0.72, fill: '#FFFDF9', group: 2 },
  { id: 'b18', cx: 238, cy: 95.8, rx: 0.85, ry: 0.45, opacity: 0.38, fill: '#FFFDF9', group: 1 },
  { id: 'b19', cx: 162, cy: 94.7, rx: 0.8, ry: 0.42, opacity: 0.42, fill: '#FFFDF9', group: 0 },
  { id: 'b20', cx: 196, cy: 87.9, rx: 1.2, ry: 0.62, opacity: 0.48, fill: '#F3E4D0', group: 1 },
];

const CeramicCupSvg = forwardRef(function CeramicCupSvg({ isCompact = false }, ref) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 400 265"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      overflow="visible"
      aria-hidden="true"
      className="block w-full h-auto select-none overflow-visible"
    >
      <defs>
        {/* Warm studio backlight glow behind cup (pure gradient, zero blur filter) */}
        <radialGradient id="cupBackGlow" cx="48%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#F5EFE6" stopOpacity="0.16" />
          <stop offset="36%" stopColor="#D8C3A5" stopOpacity="0.1" />
          <stop offset="70%" stopColor="#B47A45" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#2B1E1A" stopOpacity="0" />
        </radialGradient>

        {/* Saucer & table ambient shadows */}
        <radialGradient id="tableShadowAmbient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0C0604" stopOpacity="0.82" />
          <stop offset="46%" stopColor="#160B07" stopOpacity="0.46" />
          <stop offset="78%" stopColor="#1D110C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#170C08" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="tableShadowContact" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#080402" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#120906" stopOpacity="0.42" />
          <stop offset="88%" stopColor="#180C08" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#120906" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="cupFootShadow" cx="46%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#26170F" stopOpacity="0.8" />
          <stop offset="52%" stopColor="#583E2D" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#5C4130" stopOpacity="0" />
        </radialGradient>

        {/* Directional soft shadow cast by cup belly onto right-front saucer wing (10 o'clock light) */}
        <radialGradient id="cupCastShadowOnSaucer" cx="42%" cy="46%" r="56%">
          <stop offset="0%" stopColor="#3B261A" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#6D4F3B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#6D4F3B" stopOpacity="0" />
        </radialGradient>

        {/* Saucer ceramic gradients (sculpted concave flange, thick rim, raised inner ring) */}
        <linearGradient id="saucerTopGrad" x1="54" y1="184" x2="346" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECE0D1" />
          <stop offset="14%" stopColor="#FFFDF9" />
          <stop offset="30%" stopColor="#F9F4EC" />
          <stop offset="50%" stopColor="#EFE4D6" />
          <stop offset="72%" stopColor="#D7C1A7" />
          <stop offset="88%" stopColor="#B89E82" />
          <stop offset="100%" stopColor="#D8C3AA" />
        </linearGradient>

        {/* Concave wing bevel gradient creating dish depth from outer rim down to inner collar */}
        <radialGradient id="saucerDishDepth" cx="48%" cy="44%" r="52%">
          <stop offset="0%" stopColor="#9C8067" stopOpacity="0.22" />
          <stop offset="58%" stopColor="#CBB398" stopOpacity="0.1" />
          <stop offset="86%" stopColor="#FFFDF9" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#D5BE9F" stopOpacity="0.06" />
        </radialGradient>

        <linearGradient id="saucerUndersideGrad" x1="54" y1="204" x2="346" y2="233" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#AD9378" />
          <stop offset="15%" stopColor="#E4D4C0" />
          <stop offset="38%" stopColor="#CDB69B" />
          <stop offset="68%" stopColor="#8E745C" />
          <stop offset="88%" stopColor="#69503C" />
          <stop offset="100%" stopColor="#987C63" />
        </linearGradient>

        <linearGradient id="saucerFootRingGrad" x1="122" y1="227" x2="278" y2="227" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8C7159" />
          <stop offset="28%" stopColor="#B99F84" />
          <stop offset="68%" stopColor="#7C624C" />
          <stop offset="100%" stopColor="#5D4634" />
        </linearGradient>

        <linearGradient id="saucerInnerRingGrad" x1="120" y1="194" x2="280" y2="208" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D9C5AC" />
          <stop offset="22%" stopColor="#FFFDF9" />
          <stop offset="52%" stopColor="#F0E5D7" />
          <stop offset="82%" stopColor="#BD9F82" />
          <stop offset="100%" stopColor="#D4BDA3" />
        </linearGradient>

        <linearGradient id="saucerGoldRimGrad" x1="60" y1="200" x2="340" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8D5A2D" stopOpacity="0.45" />
          <stop offset="18%" stopColor="#EBC08A" stopOpacity="0.92" />
          <stop offset="34%" stopColor="#F7DCBA" stopOpacity="0.86" />
          <stop offset="56%" stopColor="#B47A45" stopOpacity="0.85" />
          <stop offset="82%" stopColor="#7C4B22" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#B47A45" stopOpacity="0.42" />
        </linearGradient>

        <linearGradient id="saucerSheenLeft" x1="76" y1="198" x2="152" y2="215" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#FFFDF9" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="saucerWellGrad" cx="46%" cy="44%" r="56%">
          <stop offset="0%" stopColor="#82654C" stopOpacity="0.62" />
          <stop offset="56%" stopColor="#C2A98E" stopOpacity="0.38" />
          <stop offset="88%" stopColor="#E7D8C5" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#F5EFE6" stopOpacity="0" />
        </radialGradient>

        {/* Cup porcelain body gradients (10 o'clock warm gallery lighting) */}
        <linearGradient id="cupBodyGrad" x1="105" y1="138" x2="295" y2="138" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4C0A9" />
          <stop offset="10%" stopColor="#F2EAE0" />
          <stop offset="22%" stopColor="#FFFDF9" />
          <stop offset="38%" stopColor="#F7F1E7" />
          <stop offset="60%" stopColor="#E8D8C4" />
          <stop offset="80%" stopColor="#C9B197" />
          <stop offset="92%" stopColor="#B1967B" />
          <stop offset="100%" stopColor="#CBB49B" />
        </linearGradient>

        <linearGradient id="cupBellyShade" x1="200" y1="112" x2="200" y2="201" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F3829" stopOpacity="0" />
          <stop offset="58%" stopColor="#4F3829" stopOpacity="0.04" />
          <stop offset="84%" stopColor="#3B271B" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#261710" stopOpacity="0.34" />
        </linearGradient>

        {/* Reflected saucer bounce light underneath the curved right-lower belly */}
        <linearGradient id="cupSaucerBounce" x1="140" y1="184" x2="262" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.28" />
          <stop offset="48%" stopColor="#F5EFE6" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#D8C3A5" stopOpacity="0.08" />
        </linearGradient>

        <linearGradient id="cupGlossHighlight" x1="130" y1="110" x2="148" y2="184" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.92" />
          <stop offset="38%" stopColor="#FFFDF9" stopOpacity="0.54" />
          <stop offset="78%" stopColor="#FFFDF9" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="cupSoftBounce" x1="280" y1="114" x2="258" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5EFE6" stopOpacity="0.3" />
          <stop offset="55%" stopColor="#F5EFE6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F5EFE6" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="cupFootGrad" x1="154" y1="196" x2="246" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B0957B" />
          <stop offset="26%" stopColor="#EFE4D6" />
          <stop offset="58%" stopColor="#D5C0A7" />
          <stop offset="86%" stopColor="#9C8168" />
          <stop offset="100%" stopColor="#B59B82" />
        </linearGradient>

        {/* Sculpted handle gradients (vertical userSpaceOnUse so stroke stays visible at every 360° angle) */}
        <linearGradient id="handleOuterGrad" x1="200" y1="110" x2="200" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="28%" stopColor="#F2E9DD" />
          <stop offset="68%" stopColor="#CEB79D" />
          <stop offset="100%" stopColor="#9C8066" />
        </linearGradient>

        <linearGradient id="handleInnerRimGrad" x1="200" y1="114" x2="200" y2="172" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8C7158" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#6D533E" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8C7158" stopOpacity="0.28" />
        </linearGradient>

        <linearGradient id="handleHighlight" x1="200" y1="110" x2="200" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.92" />
          <stop offset="52%" stopColor="#FFFDF9" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0" />
        </linearGradient>

        {/* Cup rim & inner cavity (visible above coffee with soft inner shadow) */}
        <linearGradient id="rimTopGrad" x1="105" y1="96" x2="295" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E4D4C0" />
          <stop offset="18%" stopColor="#FFFDF9" />
          <stop offset="46%" stopColor="#F8F2E8" />
          <stop offset="78%" stopColor="#D8C3AB" />
          <stop offset="100%" stopColor="#EADCCB" />
        </linearGradient>

        <linearGradient id="innerWallGrad" x1="200" y1="78" x2="200" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#725945" />
          <stop offset="22%" stopColor="#9D8269" />
          <stop offset="52%" stopColor="#CEB8A0" />
          <stop offset="84%" stopColor="#EDE2D4" />
          <stop offset="100%" stopColor="#FAF5EE" />
        </linearGradient>

        <radialGradient id="innerWallShadow" cx="50%" cy="18%" r="58%">
          <stop offset="0%" stopColor="#462F22" stopOpacity="0.48" />
          <stop offset="54%" stopColor="#7C614B" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#7C614B" stopOpacity="0" />
        </radialGradient>

        {/* Metallic caramel-gold luxury accent line */}
        <linearGradient id="caramelTrimGrad" x1="106" y1="108" x2="294" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8F5E32" stopOpacity="0.32" />
          <stop offset="20%" stopColor="#E5B781" stopOpacity="0.88" />
          <stop offset="38%" stopColor="#F2D2A8" stopOpacity="0.72" />
          <stop offset="58%" stopColor="#B47A45" stopOpacity="0.82" />
          <stop offset="84%" stopColor="#7F4F25" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#B47A45" stopOpacity="0.28" />
        </linearGradient>

        {/* Coffee liquid, layered crema, creamy beige foam center & stream */}
        <radialGradient id="espressoSurfaceGrad" cx="46%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#5D3621" />
          <stop offset="48%" stopColor="#381F13" />
          <stop offset="84%" stopColor="#26140C" />
          <stop offset="100%" stopColor="#4A2A19" />
        </radialGradient>

        <linearGradient id="coffeeDepthGrad" x1="200" y1="90" x2="200" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B2114" />
          <stop offset="50%" stopColor="#26140C" />
          <stop offset="100%" stopColor="#190C07" />
        </linearGradient>

        <radialGradient id="cremaRingGrad" cx="49%" cy="47%" r="53%">
          <stop offset="0%" stopColor="#9E6234" stopOpacity="0.38" />
          <stop offset="48%" stopColor="#B47A45" stopOpacity="0.78" />
          <stop offset="74%" stopColor="#9B5E2F" stopOpacity="0.96" />
          <stop offset="90%" stopColor="#7A451F" stopOpacity="0.99" />
          <stop offset="100%" stopColor="#562E14" stopOpacity="0.98" />
        </radialGradient>

        <radialGradient id="foamCenterGrad" cx="47%" cy="41%" r="55%">
          <stop offset="0%" stopColor="#F7ECDC" stopOpacity="0.99" />
          <stop offset="34%" stopColor="#E8D4BA" stopOpacity="0.98" />
          <stop offset="68%" stopColor="#D8C3A5" stopOpacity="0.92" />
          <stop offset="88%" stopColor="#BA8551" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#93592C" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="foamPuffGrad" cx="44%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#FBF4EA" stopOpacity="0.88" />
          <stop offset="50%" stopColor="#DFCAAE" stopOpacity="0.72" />
          <stop offset="84%" stopColor="#C28D59" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#9E6536" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="foamLoftShade" x1="200" y1="101" x2="200" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A9703C" stopOpacity="0" />
          <stop offset="58%" stopColor="#895026" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#5E3317" stopOpacity="0.58" />
        </linearGradient>

        <radialGradient id="cremaHighlightGrad" cx="38%" cy="32%" r="58%">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.9" />
          <stop offset="46%" stopColor="#F5E8D5" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#D8C3A5" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="latteArtGrad" x1="186" y1="94" x2="214" y2="107" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.92" />
          <stop offset="60%" stopColor="#F5EFE6" stopOpacity="0.84" />
          <stop offset="100%" stopColor="#E5D1B8" stopOpacity="0.66" />
        </linearGradient>

        <linearGradient id="streamBodyGrad" x1="192" y1="0" x2="208" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#321A0E" />
          <stop offset="28%" stopColor="#6D4123" />
          <stop offset="46%" stopColor="#A66D3B" />
          <stop offset="72%" stopColor="#422212" />
          <stop offset="100%" stopColor="#221008" />
        </linearGradient>

        <linearGradient id="streamFadeTop" x1="200" y1="-500" x2="200" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.32" />
          <stop offset="68%" stopColor="#EACBA6" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#B47A45" stopOpacity="0.2" />
        </linearGradient>

        {/* Steam gradient */}
        <linearGradient id="steamGrad" x1="0" y1="100" x2="0" y2="-80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5EFE6" stopOpacity="0" />
          <stop offset="18%" stopColor="#EBDAC5" stopOpacity="0.42" />
          <stop offset="52%" stopColor="#F5EFE6" stopOpacity="0.36" />
          <stop offset="84%" stopColor="#D8C3A5" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#F5EFE6" stopOpacity="0" />
        </linearGradient>

        {/* Inner rim opening clipPath for liquid + crema + bubbles + latte art + ripples */}
        <clipPath id="cupInnerOpening">
          <ellipse cx="200" cy="96" rx="84" ry="18" />
        </clipPath>

        {/* Stream clip rect controlled by GSAP timeline */}
        <clipPath id="streamRevealClip">
          <rect
            data-intro="stream-clip"
            x="160"
            y="-1400"
            width="80"
            height="0"
          />
        </clipPath>

        {/* Keep only 2 lightweight shared blur filters for crisp 60fps on mobile */}
        <filter id="cremaSoftFilter" x="-15%" y="-25%" width="130%" height="150%">
          <feGaussianBlur stdDeviation={isCompact ? '0.9' : '1.4'} />
        </filter>

        <filter id="steamSoftFilter" x="-40%" y="-20%" width="180%" height="140%">
          <feGaussianBlur stdDeviation={isCompact ? '1.8' : '2.9'} />
        </filter>
      </defs>

      {/* Subtle steam wisps behind rim, rising into open space above the cup */}
      <g
        data-intro="steam-group"
        filter="url(#steamSoftFilter)"
        strokeLinecap="round"
        fill="none"
      >
        <path
          data-intro="steam-1"
          d="M174 88 C164 60, 184 36, 172 8 C162 -16, 178 -42, 168 -68"
          stroke="url(#steamGrad)"
          strokeWidth={isCompact ? '4.5' : '6'}
          opacity="0"
        />
        <path
          data-intro="steam-2"
          d="M198 86 C210 56, 186 28, 200 -4 C212 -32, 192 -60, 204 -88"
          stroke="url(#steamGrad)"
          strokeWidth={isCompact ? '5' : '7'}
          opacity="0"
        />
        <path
          data-intro="steam-3"
          d="M224 88 C236 62, 214 38, 226 12 C236 -10, 218 -34, 228 -58"
          stroke="url(#steamGrad)"
          strokeWidth={isCompact ? '4' : '5.5'}
          opacity="0"
        />
        <path
          data-intro="steam-4"
          d="M188 89 C178 68, 202 48, 190 24 C180 4, 196 -18, 186 -40"
          stroke="url(#steamGrad)"
          strokeWidth={isCompact ? '3' : '4'}
          opacity="0"
        />
      </g>

        {/* Cup + Saucer assembly (rises into center in Phase 1) */}
      <g data-intro="cup-assembly">
        {/* Faint warm studio glow behind the cup so it feels genuinely lit */}
        <ellipse cx="200" cy="148" rx="166" ry="104" fill="url(#cupBackGlow)" />

        {/* Layered soft ambient & contact shadows under the saucer */}
        <ellipse cx="204" cy="233" rx="166" ry="26" fill="url(#tableShadowAmbient)" />
        <ellipse cx="202" cy="227" rx="112" ry="13.5" fill="url(#tableShadowContact)" />

        {/* Exquisite salon porcelain saucer with concave wing, turned foot, double gold rim & raised inner ring */}
        <g data-intro="saucer">
          {/* Subtle turned base foot ring lifting the saucer gracefully above the table */}
          <path
            d="M124 225 C128 232.5, 160 236, 200 236 C240 236, 272 232.5, 276 225 L270 221 L130 221 Z"
            fill="url(#saucerFootRingGrad)"
          />
          {/* Glazed underside bowl curving up to the wide porcelain flange */}
          <path
            d="M54 201 C58 218, 108 230.5, 200 230.5 C292 230.5, 342 218, 346 201 L341 198 C302 215, 98 215, 59 198 Z"
            fill="url(#saucerUndersideGrad)"
          />
          {/* Soft warm table bounce light along underside front-left lip */}
          <path
            d="M78 216 C112 225, 152 228.5, 198 228.8"
            stroke="#EAD8C3"
            strokeWidth="1.2"
            strokeOpacity="0.42"
            strokeLinecap="round"
            fill="none"
          />

          {/* Wide elliptical saucer top plate */}
          <ellipse cx="200" cy="200.5" rx="146" ry="23.5" fill="url(#saucerTopGrad)" />
          {/* Concave inner dish depth shading */}
          <ellipse cx="200" cy="200.5" rx="141" ry="22.1" fill="url(#saucerDishDepth)" />

          {/* Glossy wet-porcelain sheen sweeping along the left concave slope */}
          <path
            d="M74 200 C84 210, 114 217.5, 156 220 C128 214, 103 207, 92 197.5 Z"
            fill="url(#saucerSheenLeft)"
          />

          {/* Outer rounded glazed rim specular lip */}
          <path
            d="M66 205.5 C98 219.5, 146 224.2, 200 224.2 C254 224.2, 302 219.5, 334 205.5"
            stroke="#CBB398"
            strokeWidth="1"
            strokeOpacity="0.52"
            fill="none"
          />
          {/* Crisp front-left porcelain rim catchlight */}
          <path
            d="M76 208.5 C106 218.5, 142 222, 184 222.5"
            stroke="#FFFDF9"
            strokeWidth="1.7"
            strokeOpacity="0.82"
            strokeLinecap="round"
            fill="none"
          />
          {/* Delicate caramel-gold primary border tracing the saucer flange */}
          <ellipse
            cx="200"
            cy="200.5"
            rx="137"
            ry="20.6"
            stroke="url(#saucerGoldRimGrad)"
            strokeWidth="1.15"
            fill="none"
          />
          {/* Fine whisper-thin secondary inner salon pinstripe */}
          <ellipse
            cx="200"
            cy="200.5"
            rx="131.5"
            ry="19.3"
            stroke="url(#saucerGoldRimGrad)"
            strokeWidth="0.5"
            strokeOpacity="0.55"
            fill="none"
          />

          {/* Soft directional shadow cast by the cup onto the right-front saucer wing */}
          <ellipse
            cx="228"
            cy="203.5"
            rx="78"
            ry="13"
            fill="url(#cupCastShadowOnSaucer)"
          />

          {/* Outer bevel shadow cast around the raised inner collar ring */}
          <ellipse
            cx="200"
            cy="201.6"
            rx="80"
            ry="13.9"
            stroke="#745842"
            strokeWidth="1.9"
            strokeOpacity="0.26"
            fill="none"
          />
          {/* Sculpted raised inner saucer collar ring */}
          <ellipse
            cx="200"
            cy="199.6"
            rx="76.5"
            ry="13.1"
            fill="url(#saucerInnerRingGrad)"
          />
          {/* Whisper caramel-gold accent kissing the outer shoulder of the inner ring */}
          <path
            d="M127 202.2 C146 211, 172 213.4, 200 213.4 C228 213.4, 254 211, 273 202.2"
            stroke="url(#saucerGoldRimGrad)"
            strokeWidth="0.65"
            strokeOpacity="0.58"
            fill="none"
          />
          {/* Crisp top crest highlight along the raised ring */}
          <path
            d="M129 201 C148 209.6, 173 212.3, 200 212.3 C224 212.3, 246 210, 263 204.2"
            stroke="#FFFDF9"
            strokeWidth="1.4"
            strokeOpacity="0.78"
            strokeLinecap="round"
            fill="none"
          />

          {/* Concave recessed inner saucer well */}
          <ellipse cx="200" cy="199.8" rx="62" ry="10.5" fill="url(#saucerWellGrad)" />
          {/* Tight ambient contact shadow directly beneath cup foot ring */}
          <ellipse cx="200" cy="199" rx="49" ry="8" fill="url(#cupFootShadow)" />
        </g>

        {/* Refined curved porcelain handle — BACK half (behind cup body when sin(θ) >= 0) */}
        <g data-intro="handle-back" opacity="1">
          <path
            data-handle="back-edge"
            d="M286 118 C328 109, 326 154, 266 169"
            stroke="#A58A6F"
            strokeWidth="15.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            data-handle="back-fill"
            d="M286 118 C328 109, 326 154, 266 169"
            stroke="url(#handleOuterGrad)"
            strokeWidth="11.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            data-handle="back-bevel"
            d="M286 118 C328 109, 326 154, 266 169"
            stroke="url(#handleHighlight)"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Refined small pedestal foot ring */}
        <path
          d="M158 190 C158 198, 175 203.2, 200 203.2 C225 203.2, 242 198, 242 190 L240 184 L160 184 Z"
          fill="url(#cupFootGrad)"
        />
        <path
          d="M162 196 C176 201.5, 224 201.5, 238 196"
          stroke="#FFFDF9"
          strokeWidth="0.9"
          strokeOpacity="0.36"
          strokeLinecap="round"
          fill="none"
        />

        {/* Sculpted warm-cream porcelain cup body (wider flared rim tapering to slender foot) */}
        <path
          d="M105 96 C106 118, 111 149, 126 171 C136 184, 146 190, 159 194 C173 198, 227 198, 241 194 C254 190, 264 184, 274 171 C289 149, 294 118, 295 96 Z"
          fill="url(#cupBodyGrad)"
        />
        {/* Vertical belly grounding shadow */}
        <path
          d="M105 96 C106 118, 111 149, 126 171 C136 184, 146 190, 159 194 C173 198, 227 198, 241 194 C254 190, 264 184, 274 171 C289 149, 294 118, 295 96 Z"
          fill="url(#cupBellyShade)"
        />
        {/* Subtle reflected bounce glow from the white saucer onto the lower belly curve */}
        <path
          d="M140 180 C158 192, 242 192, 260 180 C244 195, 156 195, 140 180 Z"
          fill="url(#cupSaucerBounce)"
        />
        {/* Primary glossy vertical highlight streak (left-front porcelain glaze) */}
        <path
          d="M132 115 C132 140, 138 164, 152 181 C143 163, 141 140, 144 117 Z"
          fill="url(#cupGlossHighlight)"
        />
        {/* Delicate secondary specular hairline beside primary streak */}
        <path
          d="M153 121 C153 144, 157 164, 165 178"
          stroke="#FFFDF9"
          strokeWidth="2.1"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
        {/* Soft warm rim bounce along shadowed right cheek */}
        <path
          d="M276 116 C274 144, 265 166, 250 181"
          stroke="url(#cupSoftBounce)"
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* Thin luxury caramel-gold band just below the rim */}
        <path
          d="M107 110 C131 126.5, 164 131.5, 200 131.5 C236 131.5, 269 126.5, 293 110"
          stroke="url(#caramelTrimGrad)"
          strokeWidth="1.05"
          fill="none"
        />
        {/* Hairline twin shadow edge under caramel band for tactile inlaid lustre */}
        <path
          d="M108 111.3 C132 127.6, 165 132.6, 200 132.6 C235 132.6, 268 127.6, 292 111.3"
          stroke="#5C402C"
          strokeWidth="0.55"
          strokeOpacity="0.22"
          fill="none"
        />

        {/* Thick rounded glazed porcelain rim */}
        <ellipse cx="200" cy="96" rx="95" ry="22" fill="url(#rimTopGrad)" />

        {/* Visible glazed inner wall above coffee with soft inner shadow */}
        <ellipse cx="200" cy="96" rx="84" ry="18" fill="url(#innerWallGrad)" />
        <ellipse cx="200" cy="96" rx="84" ry="18" fill="url(#innerWallShadow)" />

        {/* Rising coffee liquid + crema/foam + bubbles + latte art + ripples (strictly clipped inside rim) */}
        <g clipPath="url(#cupInnerOpening)">
          {/* Group translates vertically from hidden depth (y: 34) up to full surface (y: 0) */}
          <g data-intro="coffee-level" transform="translate(0, 34)">
            {/* Deep espresso body filling below the surface */}
            <path
              d="M110 99.5 L290 99.5 L290 160 L110 160 Z"
              fill="url(#coffeeDepthGrad)"
            />

            {/* Main elliptical espresso surface (leaves crisp inner porcelain wall visible behind y=85.3) */}
            <ellipse
              cx="200"
              cy="99.5"
              rx="84.2"
              ry="14.4"
              fill="url(#espressoSurfaceGrad)"
            />

            {/* Animated gentle meniscus wave overlay */}
            <path
              data-intro="coffee-wave"
              d="M116 99 C140 96.5, 168 101.2, 200 99 C232 96.8, 260 101.4, 284 99 C284 109, 250 116, 200 116 C150 116, 116 109, 116 99 Z"
              fill="#462616"
              opacity="0.68"
            />

            {/* Thick velvety layered caramel crema + pillowy beige (#D8C3A5) foam + bubbles + latte art */}
            <g data-intro="crema-group" opacity="0">
              {/* Dense caramel-brown crema collar clinging thickly to the porcelain wall */}
              <ellipse
                cx="200"
                cy="99.3"
                rx="84"
                ry="14.7"
                fill="url(#cremaRingGrad)"
              />

              {/* Dark micro-meniscus contact seam showing rich foam depth against inner rim */}
              <ellipse
                cx="200"
                cy="99.4"
                rx="83.6"
                ry="14.5"
                stroke="#4B2611"
                strokeWidth="1.15"
                strokeOpacity="0.44"
                fill="none"
              />

              {/* Single lightweight blurred thick foam cushion & billowing creamy lobes */}
              <g filter="url(#cremaSoftFilter)">
                {/* Full, thick creamy beige (#D8C3A5 -> #F7ECDC) domed foam pillow */}
                <ellipse
                  data-intro="crema-cloud-1"
                  cx="199.5"
                  cy="99.1"
                  rx="76.5"
                  ry="12.9"
                  fill="url(#foamCenterGrad)"
                  opacity="1"
                />
                {/* Plush outer velvety foam lobes giving sculptural heaped thickness */}
                <ellipse
                  cx="166"
                  cy="98.8"
                  rx="33"
                  ry="9.2"
                  fill="url(#foamPuffGrad)"
                  opacity="0.88"
                />
                <ellipse
                  cx="233"
                  cy="99.2"
                  rx="31"
                  ry="8.8"
                  fill="url(#foamPuffGrad)"
                  opacity="0.82"
                />
                {/* Warm caramel crema undertone swirl adding rich depth */}
                <ellipse
                  data-intro="crema-cloud-2"
                  cx="210"
                  cy="101.6"
                  rx="58"
                  ry="9.2"
                  fill="#B47A45"
                  opacity="0.38"
                />
                {/* Luminous top-left dome sheen showing plump rounded foam loft */}
                <ellipse
                  data-intro="crema-cloud-3"
                  cx="182"
                  cy="95.4"
                  rx="42"
                  ry="6.4"
                  fill="url(#cremaHighlightGrad)"
                  opacity="0.92"
                />
                {/* Soft secondary creamy highlight rim toward front-left crest */}
                <ellipse
                  cx="216"
                  cy="95.1"
                  rx="24"
                  ry="3.6"
                  fill="#FFFDF9"
                  opacity="0.28"
                />
              </g>

              {/* Soft shaded underside crescent giving physical height to the thick foam mound */}
              <ellipse
                cx="200"
                cy="100.2"
                rx="78"
                ry="13.2"
                fill="url(#foamLoftShade)"
              />

              {/* Subtle tiger-stripe crema contour ring nestled on the pillow edge */}
              <ellipse
                cx="200"
                cy="99.6"
                rx="71"
                ry="11.6"
                stroke="#6C3B1C"
                strokeWidth="1.35"
                strokeOpacity="0.26"
                fill="none"
              />
              {/* Soft glossy crest reflection hugging the raised back-left foam rim */}
              <path
                d="M126 95.8 C144 88.8, 174 86.2, 206 86.3 C228 86.4, 246 88.2, 262 91.6"
                stroke="#FFFDF9"
                strokeWidth="1.35"
                strokeOpacity="0.46"
                strokeLinecap="round"
                fill="none"
              />

              {/* Simple clean latte-art heart + swirl (fades in softly once stream stops) */}
              <g data-intro="latte-art" opacity="0">
                {/* Soft blended halo beneath the heart so milk melts into the crema */}
                <path
                  d="M200 106.2 C190.5 103.8, 179.2 100.7, 181.6 96.6 C183.7 93.0, 194.8 93.5, 200 97.2 C205.2 93.5, 216.3 93.0, 218.4 96.6 C220.8 100.7, 209.5 103.8, 200 106.2 Z"
                  fill="#F5EFE6"
                  fillOpacity="0.24"
                />
                {/* Delicate caramel-milk swirl arc hugging the heart */}
                <path
                  d="M174 99.6 C176 94.8, 190 92.8, 200 94.2 C210 92.8, 224 94.8, 226 99.6 C227.5 103.6, 214 106.8, 200 107.4 C186 106.8, 172.5 103.6, 174 99.6 Z"
                  stroke="#F5EFE6"
                  strokeWidth="0.95"
                  strokeOpacity="0.34"
                  fill="none"
                />
                {/* Foreshortened creamy heart nestled flat in perspective on the foam */}
                <path
                  d="M200 105.5 C191.6 103.3, 180.8 100.6, 182.8 96.9 C184.6 93.8, 195 94.2, 200 97.6 C205 94.2, 215.4 93.8, 217.2 96.9 C219.2 100.6, 208.4 103.3, 200 105.5 Z"
                  fill="url(#latteArtGrad)"
                />
                {/* Subtle caramel crema inner swirl curve inside the heart */}
                <path
                  d="M192.6 97.2 C194.3 95.8, 197.8 96.4, 200 98.8 C202.2 96.4, 205.7 95.8, 207.4 97.2"
                  stroke="#B47A45"
                  strokeWidth="1.05"
                  strokeOpacity="0.46"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Soft central pull stroke tapering downward */}
                <path
                  d="M200 99.1 L200 104.9"
                  stroke="#FFFDF9"
                  strokeWidth="0.95"
                  strokeOpacity="0.48"
                  strokeLinecap="round"
                />
              </g>

              {/* Micro-foam bubbles scattered naturally along the crema ring */}
              <g data-intro="foam-bubbles" opacity="0">
                {FOAM_BUBBLES.map((b) => (
                  <ellipse
                    key={b.id}
                    data-intro={`bubble-group-${b.group}`}
                    cx={b.cx}
                    cy={b.cy}
                    rx={b.rx}
                    ry={b.ry}
                    fill={b.fill}
                    fillOpacity={b.opacity}
                    stroke="#8E5B31"
                    strokeWidth="0.28"
                    strokeOpacity="0.32"
                  />
                ))}
              </g>
            </g>

            {/* Expanding impact ripples where the coffee stream meets the surface */}
            <g data-intro="ripple-group" opacity="0">
              <ellipse
                data-intro="ripple-1"
                cx="200"
                cy="99.5"
                rx="10"
                ry="2.6"
                stroke="#E5C199"
                strokeWidth="1.25"
                strokeOpacity="0.65"
                fill="none"
              />
              <ellipse
                data-intro="ripple-2"
                cx="200"
                cy="99.5"
                rx="6"
                ry="1.8"
                stroke="#FFFDF9"
                strokeWidth="0.9"
                strokeOpacity="0.54"
                fill="none"
              />
            </g>
          </g>
        </g>

        {/* Faint wet-glazed inner & outer porcelain rim highlights */}
        <path
          d="M116 96 A84 18 0 0 1 284 96"
          stroke="#5C4230"
          strokeWidth="0.8"
          strokeOpacity="0.28"
          fill="none"
        />
        <path
          d="M116 96 A84 18 0 0 0 284 96"
          stroke="#FFFDF9"
          strokeWidth="1.2"
          strokeOpacity="0.68"
          fill="none"
        />
        <path
          d="M111 103 C135 116.8, 168 120.5, 200 120.5 C232 120.5, 265 116.8, 289 103"
          stroke="#D7C3AB"
          strokeWidth="1.05"
          strokeOpacity="0.58"
          fill="none"
        />
        <path
          d="M124 107.6 C143 115.2, 165 118.2, 190 118.8"
          stroke="#FFFDF9"
          strokeWidth="1.75"
          strokeOpacity="0.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Crisp top-back rim specular glint */}
        <path
          d="M148 79.4 C166 75.5, 188 74.2, 212 74.5"
          stroke="#FFFDF9"
          strokeWidth="1.35"
          strokeOpacity="0.56"
          strokeLinecap="round"
          fill="none"
        />

        {/* Rotating porcelain handle — FRONT half (in front of cup body when sin(θ) < 0) */}
        <g data-intro="handle-front" opacity="0">
          {/* Soft directional shadow cast by the handle onto the cup wall */}
          <path
            data-handle="front-shadow"
            d="M200 120 C200 112, 200 154, 200 171"
            stroke="#4B3424"
            strokeWidth="19"
            strokeOpacity="0.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Outer glazed ceramic edge shading */}
          <path
            data-handle="front-edge"
            d="M200 118 C200 110, 200 154, 200 170"
            stroke="#A58A6F"
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
          />
          {/* Main warm cream porcelain ribbon */}
          <path
            data-handle="front-fill"
            d="M200 118 C200 110, 200 154, 200 170"
            stroke="url(#handleOuterGrad)"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          {/* Top-left specular highlight thread catching studio light */}
          <path
            data-handle="front-bevel"
            d="M200 118 C200 110, 200 154, 200 170"
            stroke="url(#handleHighlight)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </g>

      {/* Falling tapered espresso stream (untouched coordinates & behavior) */}
      <g clipPath="url(#streamRevealClip)" data-intro="stream-layer">
        <path
          data-intro="stream-path"
          d="M193 -1400 C194.2 -900, 195.6 -380, 197.1 -60 C197.6 15, 197.9 82, 198.2 114 Q200 119 201.8 114 C202.1 82, 202.4 15, 202.9 -60 C204.4 -380, 205.8 -900, 207 -1400 Z"
          fill="url(#streamBodyGrad)"
        />
        <path
          data-intro="stream-highlight"
          d="M198.6 -1400 C198.9 -900, 199.1 -380, 199.2 -60 C199.3 15, 199.35 80, 199.4 112"
          stroke="url(#streamFadeTop)"
          strokeWidth="0.95"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
});

export default CeramicCupSvg;
