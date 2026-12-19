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
          <stop offset="0%" stopColor="#0E0704" stopOpacity="0.78" />
          <stop offset="48%" stopColor="#170C08" stopOpacity="0.42" />
          <stop offset="82%" stopColor="#1D110C" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#170C08" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="tableShadowContact" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#090403" stopOpacity="0.86" />
          <stop offset="62%" stopColor="#120906" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#120906" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="cupFootShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2B1B13" stopOpacity="0.72" />
          <stop offset="56%" stopColor="#5C4130" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#5C4130" stopOpacity="0" />
        </radialGradient>

        {/* Saucer ceramic gradients (with raised inner ring shading) */}
        <linearGradient id="saucerTopGrad" x1="62" y1="184" x2="338" y2="218" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFE5D8" />
          <stop offset="18%" stopColor="#FFFDF9" />
          <stop offset="42%" stopColor="#F5EEE4" />
          <stop offset="72%" stopColor="#DECBB3" />
          <stop offset="92%" stopColor="#C1A88D" />
          <stop offset="100%" stopColor="#D7C3AA" />
        </linearGradient>

        <linearGradient id="saucerUndersideGrad" x1="62" y1="204" x2="338" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B89F84" />
          <stop offset="16%" stopColor="#E1D0BC" />
          <stop offset="42%" stopColor="#C9B297" />
          <stop offset="76%" stopColor="#866D56" />
          <stop offset="94%" stopColor="#725A45" />
          <stop offset="100%" stopColor="#9C8168" />
        </linearGradient>

        <linearGradient id="saucerInnerRingGrad" x1="126" y1="194" x2="274" y2="207" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFCEB8" />
          <stop offset="24%" stopColor="#FFFDF9" />
          <stop offset="54%" stopColor="#EFE4D6" />
          <stop offset="84%" stopColor="#C4AA8F" />
          <stop offset="100%" stopColor="#D8C3A5" />
        </linearGradient>

        <radialGradient id="saucerWellGrad" cx="46%" cy="44%" r="56%">
          <stop offset="0%" stopColor="#8E7259" stopOpacity="0.56" />
          <stop offset="58%" stopColor="#C7B096" stopOpacity="0.34" />
          <stop offset="88%" stopColor="#E7D8C5" stopOpacity="0.12" />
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

        {/* Sculpted handle gradients */}
        <linearGradient id="handleOuterGrad" x1="274" y1="108" x2="330" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="24%" stopColor="#EFE5D8" />
          <stop offset="58%" stopColor="#CBB398" />
          <stop offset="86%" stopColor="#9A7E64" />
          <stop offset="100%" stopColor="#B49A7F" />
        </linearGradient>

        <linearGradient id="handleInnerRimGrad" x1="274" y1="124" x2="316" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8C7158" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#6D533E" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8C7158" stopOpacity="0.28" />
        </linearGradient>

        <linearGradient id="handleHighlight" x1="286" y1="112" x2="322" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#FFFDF9" stopOpacity="0.38" />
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

        <radialGradient id="cremaRingGrad" cx="49%" cy="48%" r="53%">
          <stop offset="0%" stopColor="#8C542A" stopOpacity="0.18" />
          <stop offset="52%" stopColor="#9A6033" stopOpacity="0.64" />
          <stop offset="76%" stopColor="#B47A45" stopOpacity="0.92" />
          <stop offset="91%" stopColor="#8F5528" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#65371A" stopOpacity="0.94" />
        </radialGradient>

        <radialGradient id="foamCenterGrad" cx="47%" cy="44%" r="54%">
          <stop offset="0%" stopColor="#E6D2B8" stopOpacity="0.92" />
          <stop offset="42%" stopColor="#D8C3A5" stopOpacity="0.88" />
          <stop offset="76%" stopColor="#C19160" stopOpacity="0.56" />
          <stop offset="100%" stopColor="#9A6134" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="cremaHighlightGrad" cx="38%" cy="34%" r="58%">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.72" />
          <stop offset="48%" stopColor="#F0E1CC" stopOpacity="0.34" />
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
        <ellipse cx="200" cy="229" rx="158" ry="24.5" fill="url(#tableShadowAmbient)" />
        <ellipse cx="200" cy="221" rx="108" ry="14" fill="url(#tableShadowContact)" />

        {/* Saucer with raised inner ring */}
        <g data-intro="saucer">
          {/* Glazed underside skirt for ceramic rim depth */}
          <path
            d="M62 201 C66 219, 126 230, 200 230 C274 230, 334 219, 338 201 L334 198 C296 214, 104 214, 66 198 Z"
            fill="url(#saucerUndersideGrad)"
          />
          {/* Saucer top plate */}
          <ellipse cx="200" cy="201" rx="138" ry="22" fill="url(#saucerTopGrad)" />

          {/* Subtle caramel-gold rim line along outer saucer lip */}
          <path
            d="M69 203 C94 217, 144 223, 200 223 C256 223, 306 217, 331 203"
            stroke="url(#caramelTrimGrad)"
            strokeWidth="0.95"
            fill="none"
          />
          {/* Specular porcelain catchlight on front-left saucer lip */}
          <path
            d="M84 208 C111 217, 145 220, 180 220.5"
            stroke="#FFFDF9"
            strokeWidth="1.5"
            strokeOpacity="0.72"
            strokeLinecap="round"
            fill="none"
          />

          {/* Outer shadow cast by the raised inner ring */}
          <ellipse
            cx="200"
            cy="201.4"
            rx="76"
            ry="13.4"
            stroke="#7F644D"
            strokeWidth="1.6"
            strokeOpacity="0.22"
            fill="none"
          />
          {/* Raised inner saucer ring ridge */}
          <ellipse
            cx="200"
            cy="199.8"
            rx="73"
            ry="12.6"
            fill="url(#saucerInnerRingGrad)"
          />
          {/* Crisp top highlight along the raised ring crest */}
          <path
            d="M132 201.5 C150 209.5, 174 212.2, 200 212.2 C222 212.2, 242 210, 258 204.5"
            stroke="#FFFDF9"
            strokeWidth="1.25"
            strokeOpacity="0.68"
            strokeLinecap="round"
            fill="none"
          />

          {/* Concave recessed inner saucer well */}
          <ellipse cx="200" cy="200" rx="60" ry="10.2" fill="url(#saucerWellGrad)" />
          {/* Tight ambient contact shadow directly beneath cup foot ring */}
          <ellipse cx="200" cy="199" rx="48" ry="7.8" fill="url(#cupFootShadow)" />
        </g>

        {/* Refined curved porcelain handle (flared root, thumb crest, flat-strap inner bevel) */}
        <g data-intro="cup-handle">
          {/* Outer sculpted handle body (tucked cleanly into cup wall to avoid hairline gaps) */}
          <path
            d="M270 112 C289 109, 309 105, 323 114 C337 123, 336 144, 324 158 C312 172, 288 180, 254 176 L258 163 C283 166, 301 160, 310 149 C318 139, 317 127, 308 123 C298 119, 286 123, 270 127 Z"
            fill="url(#handleOuterGrad)"
          />
          {/* Recessed inner ribbon bevel for genuine 3D ceramic handle thickness */}
          <path
            d="M275 123 C290 119, 302 117, 310 121 C319 126, 320 139, 312 150 C303 162, 285 167, 263 166"
            stroke="url(#handleInnerRimGrad)"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          {/* Delicate caramel-gold spine accent kissing upper crest */}
          <path
            d="M294 109 C308 107, 321 111, 328 121"
            stroke="url(#caramelTrimGrad)"
            strokeWidth="0.75"
            strokeOpacity="0.65"
            strokeLinecap="round"
            fill="none"
          />
          {/* Glossy specular arch highlight */}
          <path
            d="M286 113 C304 109, 318 112, 324 123 C328 130, 327 139, 322 146"
            stroke="url(#handleHighlight)"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          {/* Soft underside ambient shadow stroke along lower sweep */}
          <path
            d="M270 173 C291 176, 310 170, 321 157"
            stroke="#5D4432"
            strokeWidth="2"
            strokeOpacity="0.3"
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

            {/* Layered caramel-brown crema + creamy beige (#D8C3A5) foam + bubbles + latte art */}
            <g data-intro="crema-group" opacity="0">
              {/* Rich caramel-brown crema ring clinging tightly to the inner wall */}
              <ellipse
                cx="200"
                cy="99.6"
                rx="83.6"
                ry="14.3"
                fill="url(#cremaRingGrad)"
              />

              {/* Single lightweight blurred foam cushion & creamy highlights */}
              <g filter="url(#cremaSoftFilter)">
                {/* Main thickening creamy beige (#D8C3A5) center pillow */}
                <ellipse
                  data-intro="crema-cloud-1"
                  cx="199"
                  cy="99.5"
                  rx="68"
                  ry="11.2"
                  fill="url(#foamCenterGrad)"
                  opacity="0.96"
                />
                {/* Warm caramel crema undertone swirl */}
                <ellipse
                  data-intro="crema-cloud-2"
                  cx="213"
                  cy="101.4"
                  rx="50"
                  ry="8.4"
                  fill="#B47A45"
                  opacity="0.34"
                />
                {/* Subtle luminous top-left foam highlight */}
                <ellipse
                  data-intro="crema-cloud-3"
                  cx="182"
                  cy="96.6"
                  rx="36"
                  ry="5.8"
                  fill="url(#cremaHighlightGrad)"
                  opacity="0.82"
                />
              </g>

              {/* Soft tiger-stripe espresso edge echo for realistic depth */}
              <ellipse
                cx="200"
                cy="99.7"
                rx="66"
                ry="10.8"
                stroke="#5F351B"
                strokeWidth="1.5"
                strokeOpacity="0.24"
                fill="none"
              />
              {/* Thin glistening porcelain-edge crema meniscus reflection */}
              <path
                d="M128 96.4 C146 89.8, 174 87.2, 204 87.3 C224 87.4, 242 89, 256 92"
                stroke="#FFFDF9"
                strokeWidth="0.95"
                strokeOpacity="0.32"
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
