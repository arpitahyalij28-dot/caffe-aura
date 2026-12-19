import { forwardRef } from 'react';

/**
 * High-craft ceramic espresso cup & saucer SVG.
 * Uses overflow="visible" so the tapered coffee stream falls seamlessly
 * from above the viewport directly into (200, liquidY) and steam wisps
 * rise freely without clipping edges.
 */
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
        {/* Saucer & table ambient shadows (gradient-based, zero heavy blur filters) */}
        <radialGradient id="tableShadowAmbient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#120906" stopOpacity="0.72" />
          <stop offset="52%" stopColor="#170C08" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#170C08" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="tableShadowContact" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0E0705" stopOpacity="0.78" />
          <stop offset="68%" stopColor="#140A07" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#140A07" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="cupFootShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B291E" stopOpacity="0.62" />
          <stop offset="58%" stopColor="#5D4433" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#5D4433" stopOpacity="0" />
        </radialGradient>

        {/* Saucer porcelain gradients */}
        <linearGradient id="saucerTopGrad" x1="68" y1="184" x2="332" y2="218" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8F2E9" />
          <stop offset="22%" stopColor="#FFFDF9" />
          <stop offset="56%" stopColor="#EADCCB" />
          <stop offset="86%" stopColor="#C8B197" />
          <stop offset="100%" stopColor="#DFCEB9" />
        </linearGradient>

        <linearGradient id="saucerUndersideGrad" x1="68" y1="204" x2="332" y2="226" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BFA78C" />
          <stop offset="18%" stopColor="#DCCAB4" />
          <stop offset="48%" stopColor="#C7B096" />
          <stop offset="82%" stopColor="#8E755E" />
          <stop offset="100%" stopColor="#A98F74" />
        </linearGradient>

        <radialGradient id="saucerWellGrad" cx="48%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#AE947A" stopOpacity="0.52" />
          <stop offset="68%" stopColor="#D4C0A8" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#EFE4D6" stopOpacity="0" />
        </radialGradient>

        {/* Cup porcelain gradients (10 o'clock warm gallery lighting) */}
        <linearGradient id="cupBodyGrad" x1="106" y1="130" x2="294" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D6C4AE" />
          <stop offset="14%" stopColor="#F7F1E7" />
          <stop offset="24%" stopColor="#FFFDF9" />
          <stop offset="42%" stopColor="#F4ECE1" />
          <stop offset="68%" stopColor="#DFCCB5" />
          <stop offset="88%" stopColor="#B9A086" />
          <stop offset="100%" stopColor="#CEBAA2" />
        </linearGradient>

        <linearGradient id="cupBellyShade" x1="200" y1="114" x2="200" y2="202" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5C4435" stopOpacity="0" />
          <stop offset="68%" stopColor="#5C4435" stopOpacity="0.06" />
          <stop offset="92%" stopColor="#3B291E" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#2B1E1A" stopOpacity="0.32" />
        </linearGradient>

        <linearGradient id="cupGlossHighlight" x1="142" y1="108" x2="152" y2="184" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.88" />
          <stop offset="42%" stopColor="#FFFDF9" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="cupSoftBounce" x1="274" y1="114" x2="264" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5EFE6" stopOpacity="0.26" />
          <stop offset="60%" stopColor="#F5EFE6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#F5EFE6" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="cupFootGrad" x1="154" y1="196" x2="246" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B59B82" />
          <stop offset="28%" stopColor="#E6D7C3" />
          <stop offset="64%" stopColor="#CBB59B" />
          <stop offset="100%" stopColor="#9A8068" />
        </linearGradient>

        {/* Handle gradients */}
        <linearGradient id="handleOuterGrad" x1="272" y1="112" x2="322" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5EFE6" />
          <stop offset="30%" stopColor="#E4D3BE" />
          <stop offset="68%" stopColor="#BFA68B" />
          <stop offset="100%" stopColor="#9C8269" />
        </linearGradient>

        <linearGradient id="handleHighlight" x1="286" y1="116" x2="314" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#FFFDF9" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0" />
        </linearGradient>

        {/* Cup rim & inner cavity */}
        <linearGradient id="rimTopGrad" x1="106" y1="96" x2="294" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E7D8C5" />
          <stop offset="22%" stopColor="#FFFDF9" />
          <stop offset="52%" stopColor="#F7F1E7" />
          <stop offset="82%" stopColor="#D7C3AB" />
          <stop offset="100%" stopColor="#E8DAC8" />
        </linearGradient>

        <linearGradient id="innerWallGrad" x1="200" y1="78" x2="200" y2="116" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8E755F" />
          <stop offset="34%" stopColor="#BEA68D" />
          <stop offset="72%" stopColor="#E2D3C0" />
          <stop offset="100%" stopColor="#F5EFE6" />
        </linearGradient>

        <linearGradient id="caramelTrimGrad" x1="106" y1="108" x2="294" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B47A45" stopOpacity="0.15" />
          <stop offset="25%" stopColor="#D8A772" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#B47A45" stopOpacity="0.45" />
          <stop offset="82%" stopColor="#8B5A2E" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#B47A45" stopOpacity="0.1" />
        </linearGradient>

        {/* Coffee liquid & stream gradients */}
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

        <radialGradient id="cremaRingGrad" cx="48%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#3B2014" stopOpacity="0" />
          <stop offset="56%" stopColor="#7C4A28" stopOpacity="0.42" />
          <stop offset="80%" stopColor="#B47A45" stopOpacity="0.86" />
          <stop offset="94%" stopColor="#CFA06E" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#8E5B31" stopOpacity="0.85" />
        </radialGradient>

        <radialGradient id="cremaCloudGrad" cx="45%" cy="45%" r="52%">
          <stop offset="0%" stopColor="#E6C39A" stopOpacity="0.62" />
          <stop offset="45%" stopColor="#C18954" stopOpacity="0.52" />
          <stop offset="82%" stopColor="#8E5730" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#5A331C" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="cremaHighlightGrad" cx="40%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#F4E2CC" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#D8AD80" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#B47A45" stopOpacity="0" />
        </radialGradient>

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

        {/* Inner rim opening clipPath for liquid + crema + ripples */}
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

        {/* Light shared blur filters (only 2 lightweight filters total for crisp 60fps on mobile) */}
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
        {/* Table shadows */}
        <ellipse cx="200" cy="226" rx="150" ry="23" fill="url(#tableShadowAmbient)" />
        <ellipse cx="200" cy="218" rx="102" ry="13.5" fill="url(#tableShadowContact)" />

        {/* Saucer */}
        <g data-intro="saucer">
          {/* Underside skirt giving ceramic thickness */}
          <path
            d="M68 201 C72 217, 128 227, 200 227 C272 227, 328 217, 332 201 L328 199 C292 214, 108 214, 72 199 Z"
            fill="url(#saucerUndersideGrad)"
          />
          {/* Top plate */}
          <ellipse cx="200" cy="200" rx="132" ry="21" fill="url(#saucerTopGrad)" />
          {/* Delicate caramel rim line along saucer front edge */}
          <path
            d="M74 202 C98 216, 146 221, 200 221 C254 221, 302 216, 326 202"
            stroke="url(#caramelTrimGrad)"
            strokeWidth="0.9"
            fill="none"
          />
          {/* Glossy front-left saucer rim highlight */}
          <path
            d="M90 207 C115 215, 146 218, 178 218.5"
            stroke="#FFFDF9"
            strokeWidth="1.4"
            strokeOpacity="0.65"
            strokeLinecap="round"
            fill="none"
          />
          {/* Recessed saucer well */}
          <ellipse cx="200" cy="199.5" rx="64" ry="11" fill="url(#saucerWellGrad)" />
          {/* Contact shadow beneath cup foot ring */}
          <ellipse cx="200" cy="198.5" rx="50" ry="8.5" fill="url(#cupFootShadow)" />
        </g>

        {/* Porcelain handle (classic curved Italian ear silhouette) */}
        <g data-intro="cup-handle">
          <path
            d="M272 113 C312 106, 332 126, 322 152 C313 175, 282 180, 256 171 L260 158 C282 164, 303 160, 308 146 C313 131, 300 120, 270 126 Z"
            fill="url(#handleOuterGrad)"
          />
          {/* Inner handle underside shadow */}
          <path
            d="M271 163 C288 170, 307 166, 314 148"
            stroke="#7B614C"
            strokeWidth="2.2"
            strokeOpacity="0.35"
            strokeLinecap="round"
            fill="none"
          />
          {/* Top glossy highlight on handle arch */}
          <path
            d="M283 116 C304 111, 321 122, 317 139"
            stroke="url(#handleHighlight)"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Cup foot ring */}
        <path
          d="M155 192 C155 199, 174 203.5, 200 203.5 C226 203.5, 245 199, 245 192 L242 186 L158 186 Z"
          fill="url(#cupFootGrad)"
        />
        <ellipse cx="200" cy="199" rx="44" ry="4.5" fill="#B49B82" opacity="0.24" />

        {/* Outer porcelain cup body */}
        <path
          d="M106 96 C106 150, 125 184, 155 194 C170 199, 230 199, 245 194 C275 184, 294 150, 294 96 Z"
          fill="url(#cupBodyGrad)"
        />
        {/* Vertical belly grounding shadow */}
        <path
          d="M106 96 C106 150, 125 184, 155 194 C170 199, 230 199, 245 194 C275 184, 294 150, 294 96 Z"
          fill="url(#cupBellyShade)"
        />
        {/* Soft glossy vertical specular highlight (left-front glaze) */}
        <path
          d="M136 116 C135 144, 141 168, 155 182 C148 164, 146 142, 148 117 Z"
          fill="url(#cupGlossHighlight)"
        />
        {/* Delicate secondary specular streak */}
        <path
          d="M156 121 C156 144, 159 162, 166 176"
          stroke="#FFFDF9"
          strokeWidth="2.4"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
        {/* Subtle warm bounce light on shadowed right cheek */}
        <path
          d="M274 118 C272 146, 265 166, 253 180"
          stroke="url(#cupSoftBounce)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* Minimal artisan caramel hairline below rim */}
        <path
          d="M108 112 C132 128, 165 133, 200 133 C235 133, 268 128, 292 112"
          stroke="url(#caramelTrimGrad)"
          strokeWidth="0.95"
          fill="none"
        />

        {/* Thick rounded porcelain rim */}
        <ellipse cx="200" cy="96" rx="94" ry="22" fill="url(#rimTopGrad)" />

        {/* Subtle glazed inner wall visible inside opening above coffee */}
        <ellipse cx="200" cy="96" rx="84" ry="18" fill="url(#innerWallGrad)" />

        {/* Rising coffee liquid + surface wave + crema + ripples (clipped inside inner opening) */}
        <g clipPath="url(#cupInnerOpening)">
          {/* Group translated vertically from hidden depth (y: 34) up to full surface (y: 0) */}
          <g data-intro="coffee-level" transform="translate(0, 34)">
            {/* Deep espresso body filling below the surface */}
            <path
              d="M110 99 L290 99 L290 160 L110 160 Z"
              fill="url(#coffeeDepthGrad)"
            />

            {/* Main elliptical espresso surface */}
            <ellipse
              cx="200"
              cy="99"
              rx="84.5"
              ry="15.2"
              fill="url(#espressoSurfaceGrad)"
            />

            {/* Animated gentle wave meniscus overlay */}
            <path
              data-intro="coffee-wave"
              d="M116 99 C140 96.5, 168 101.2, 200 99 C232 96.8, 260 101.4, 284 99 C284 109, 250 116, 200 116 C150 116, 116 109, 116 99 Z"
              fill="#462616"
              opacity="0.72"
            />

            {/* Layered caramel crema / foam */}
            <g data-intro="crema-group" opacity="0">
              {/* Outer hazelnut crema collar clinging to porcelain rim */}
              <ellipse
                cx="200"
                cy="99.2"
                rx="83.6"
                ry="14.9"
                fill="url(#cremaRingGrad)"
              />

              {/* Soft blurred caramel crema clouds */}
              <g filter="url(#cremaSoftFilter)">
                <ellipse
                  data-intro="crema-cloud-1"
                  cx="188"
                  cy="98.4"
                  rx="56"
                  ry="9.6"
                  fill="url(#cremaCloudGrad)"
                  opacity="0.88"
                />
                <ellipse
                  data-intro="crema-cloud-2"
                  cx="218"
                  cy="101.2"
                  rx="42"
                  ry="7.4"
                  fill="#B47A45"
                  opacity="0.44"
                />
                <ellipse
                  data-intro="crema-cloud-3"
                  cx="196"
                  cy="99.5"
                  rx="24"
                  ry="5.2"
                  fill="url(#cremaHighlightGrad)"
                  opacity="0.72"
                />
              </g>

              {/* Delicate inner dark swirl ring for authentic pulled-espresso tiger texture */}
              <ellipse
                cx="202"
                cy="99.4"
                rx="48"
                ry="8.2"
                stroke="#2E180E"
                strokeWidth="2.2"
                strokeOpacity="0.34"
                fill="none"
              />
              {/* Soft upper-left porcelain glaze reflection on crema */}
              <path
                d="M142 96.5 C160 91.5, 186 90.5, 212 92"
                stroke="#F5EFE6"
                strokeWidth="1.2"
                strokeOpacity="0.28"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Expanding impact ripples where the coffee stream meets the surface */}
            <g data-intro="ripple-group" opacity="0">
              <ellipse
                data-intro="ripple-1"
                cx="200"
                cy="99"
                rx="10"
                ry="2.6"
                stroke="#D8A772"
                strokeWidth="1.25"
                strokeOpacity="0.65"
                fill="none"
              />
              <ellipse
                data-intro="ripple-2"
                cx="200"
                cy="99"
                rx="6"
                ry="1.8"
                stroke="#F5EFE6"
                strokeWidth="0.9"
                strokeOpacity="0.52"
                fill="none"
              />
            </g>
          </g>
        </g>

        {/* Crisp inner & outer front rim specular accents for wet-glazed porcelain edge */}
        <path
          d="M116 96 A84 18 0 0 0 284 96"
          stroke="#FFFDF9"
          strokeWidth="1.1"
          strokeOpacity="0.55"
          fill="none"
        />
        <path
          d="M112 103 C136 116.5, 168 120.2, 200 120.2 C232 120.2, 264 116.5, 288 103"
          stroke="#D7C3AB"
          strokeWidth="1.1"
          strokeOpacity="0.6"
          fill="none"
        />
        <path
          d="M126 108 C144 115, 164 118, 186 118.6"
          stroke="#FFFDF9"
          strokeWidth="1.6"
          strokeOpacity="0.72"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Falling tapered espresso stream (in front of back rim, behind surface entry visual) */}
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
