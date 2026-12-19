import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import CeramicCupSvg from './CeramicCupSvg';
import { BRAND } from '../data/brand';

/**
 * Generates a tapered espresso stream path from y = -1400 down to `endY`
 * with a gentle laminar wobble controlled by `phase` and `amp`.
 */
function buildStreamPath(endY, phase, amp, widthScale = 1) {
  const s1 = Math.sin(phase) * amp;
  const s2 = Math.sin(phase - 1.35) * amp * 0.9;
  const s3 = Math.sin(phase - 2.6) * amp * 0.7;
  const tipX = 200 + Math.sin(phase - 3.3) * amp * 0.35;

  const wTop = 6.8 * widthScale;
  const wUpper = 4.6 * widthScale;
  const wMid = 3.2 * widthScale;
  const wLower = 2.4 * widthScale;
  const wTip = 1.9 * widthScale;

  const yUpper = -720;
  const yMid = -240;
  const yLower = Math.min(-35, endY - 125);
  const yTip = endY - 3;

  return [
    `M${(200 - wTop).toFixed(2)} -1400`,
    `C${(200 + s1 - wUpper).toFixed(2)} ${yUpper}, ${(200 + s2 - wMid).toFixed(2)} ${yMid}, ${(200 + s3 - wLower).toFixed(2)} ${yLower}`,
    `C${(tipX - wLower * 0.88).toFixed(2)} ${(yLower + yTip) * 0.5}, ${(tipX - wTip).toFixed(2)} ${(yTip - 14).toFixed(2)}, ${(tipX - wTip).toFixed(2)} ${yTip.toFixed(2)}`,
    `Q${tipX.toFixed(2)} ${(endY + 1.5).toFixed(2)} ${(tipX + wTip).toFixed(2)} ${yTip.toFixed(2)}`,
    `C${(tipX + wTip).toFixed(2)} ${(yTip - 14).toFixed(2)}, ${(tipX + wLower * 0.88).toFixed(2)} ${(yLower + yTip) * 0.5}, ${(200 + s3 + wLower).toFixed(2)} ${yLower}`,
    `C${(200 + s2 + wMid).toFixed(2)} ${yMid}, ${(200 + s1 + wUpper).toFixed(2)} ${yUpper}, ${(200 + wTop).toFixed(2)} -1400 Z`,
  ].join(' ');
}

function buildStreamHighlight(endY, phase, amp) {
  const s1 = Math.sin(phase) * amp;
  const s2 = Math.sin(phase - 1.35) * amp * 0.9;
  const s3 = Math.sin(phase - 2.6) * amp * 0.7;
  const tipX = 200 + Math.sin(phase - 3.3) * amp * 0.35;

  const yLower = Math.min(-35, endY - 125);
  return [
    `M198.4 -1400`,
    `C${(198.8 + s1).toFixed(2)} -720, ${(199.0 + s2).toFixed(2)} -240, ${(199.2 + s3).toFixed(2)} ${yLower}`,
    `L${(tipX - 0.6).toFixed(2)} ${(endY - 4).toFixed(2)}`,
  ].join(' ');
}

/**
 * Generates a gentle oscillating coffee meniscus wave path across the surface.
 */
function buildWavePath(phase, amp) {
  const w1 = Math.sin(phase) * amp;
  const w2 = Math.sin(phase + 1.8) * amp * 0.9;
  const w3 = Math.sin(phase + 3.4) * amp * 0.85;
  return `M116 99 C140 ${(99 + w1).toFixed(2)}, 168 ${(99 - w2).toFixed(2)}, 200 ${(99 + w3 * 0.55).toFixed(2)} C232 ${(99 + w2).toFixed(2)}, 260 ${(99 - w1).toFixed(2)}, 284 99 C284 109, 250 116, 200 116 C150 116, 116 109, 116 99 Z`;
}

/**
 * Generates the parametric 3D Y-axis turntable path for the porcelain handle
 * as `angle` orbits smoothly around the cup center (x = 200).
 */
function buildOrbitHandlePath(angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const frontDepth = s < 0 ? -s : 0;

  const topX = 200 + 86 * c;
  const midTopX = 200 + 132 * c;
  const midBotX = 200 + 122 * c;
  const botX = 200 + 66 * c;

  const topY = 118 + frontDepth * 2.5;
  const ctrlTopY = 109 + frontDepth * 3.0;
  const ctrlBotY = 152 + frontDepth * 4.0;
  const botY = 169 + frontDepth * 3.5;

  return {
    c,
    s,
    frontDepth,
    d: `M${topX.toFixed(2)} ${topY.toFixed(2)} C${midTopX.toFixed(2)} ${ctrlTopY.toFixed(2)}, ${midBotX.toFixed(2)} ${ctrlBotY.toFixed(2)}, ${botX.toFixed(2)} ${botY.toFixed(2)}`,
    shadowD: `M${(topX + 4.5).toFixed(2)} ${(topY + 3).toFixed(2)} C${(midTopX + 5).toFixed(2)} ${(ctrlTopY + 3).toFixed(2)}, ${(midBotX + 5).toFixed(2)} ${(ctrlBotY + 3).toFixed(2)}, ${(botX + 4.5).toFixed(2)} ${(botY + 3).toFixed(2)}`,
  };
}

const WAVE_SEGMENTS = 40;

function sampleExitWaveY(t, baseY, phase, amp) {
  const primary = Math.sin(t * Math.PI * 2.2 + phase) * amp;
  const secondary = Math.sin(t * Math.PI * 4.4 - phase * 0.7 + 1.1) * (amp * 0.28);
  return baseY + primary + secondary;
}

/**
 * Generates a full-width SVG path anchored to the top of the viewport with
 * an organic multi-harmonic liquid wave along its bottom edge.
 */
function buildExitWavePath(baseY, phase, amp) {
  let d = `M0 -260 L1000 -260`;
  for (let i = WAVE_SEGMENTS; i >= 0; i -= 1) {
    const t = i / WAVE_SEGMENTS;
    const x = (t * 1000).toFixed(1);
    const y = sampleExitWaveY(t, baseY, phase, amp).toFixed(1);
    d += ` L${x} ${y}`;
  }
  return `${d} Z`;
}

function buildExitWaveCrest(baseY, phase, amp) {
  let d = '';
  for (let i = 0; i <= WAVE_SEGMENTS; i += 1) {
    const t = i / WAVE_SEGMENTS;
    const x = (t * 1000).toFixed(1);
    const y = sampleExitWaveY(t, baseY, phase, amp).toFixed(1);
    d += i === 0 ? `M${x} ${y}` : ` L${x} ${y}`;
  }
  return d;
}

export default function CoffeeIntro({ onComplete }) {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const exitSvgRef = useRef(null);
  const masterTlRef = useRef(null);
  const exitTlRef = useRef(null);
  const steamLoopRef = useRef([]);
  const surfaceLoopRef = useRef([]);
  const rotateLoopRef = useRef(null);
  const isExitingRef = useRef(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const update = (e) => setIsCompact(e.matches);
    setIsCompact(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  const handleDismiss = useCallback(() => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    setIsExiting(true);

    if (masterTlRef.current) {
      masterTlRef.current.kill();
    }
    steamLoopRef.current.forEach((tween) => tween.kill());
    steamLoopRef.current = [];
    surfaceLoopRef.current.forEach((tween) => tween.kill());
    surfaceLoopRef.current = [];
    if (rotateLoopRef.current) {
      rotateLoopRef.current.kill();
      rotateLoopRef.current = null;
    }

    const container = containerRef.current;
    const exitSvg = exitSvgRef.current;
    if (!container || !exitSvg) {
      onComplete();
      return;
    }

    const waveMain = exitSvg.querySelector('[data-exit="wave-main"]');
    const waveVignette = exitSvg.querySelector('[data-exit="wave-vignette"]');
    const waveMocha = exitSvg.querySelector('[data-exit="wave-mocha"]');
    const waveCaramel = exitSvg.querySelector('[data-exit="wave-caramel"]');
    const waveCrest = exitSvg.querySelector('[data-exit="wave-crest"]');
    const fadeNodes = container.querySelectorAll('[data-intro="exit-fade"]');

    const waveState = {
      progress: 0,
      phase: 0,
    };

    const renderExitWaves = () => {
      const p = waveState.progress;
      // Smooth bell-shaped amplitude: flat at start/end, lush rolling wave across mid-sweep
      const amp = Math.sin(p * Math.PI) * 78;
      const mainY = 1045 - p * 1210;
      const mochaY = mainY + Math.sin(p * Math.PI) * 26;
      const caramelY = mainY + Math.sin(p * Math.PI) * 52;

      const mainD = buildExitWavePath(mainY, waveState.phase, amp);
      const mochaD = buildExitWavePath(mochaY, waveState.phase + 0.55, amp * 1.12);
      const caramelD = buildExitWavePath(caramelY, waveState.phase + 1.05, amp * 1.24);
      const crestD = buildExitWaveCrest(mainY, waveState.phase, amp);

      if (waveMain) waveMain.setAttribute('d', mainD);
      if (waveVignette) waveVignette.setAttribute('d', mainD);
      if (waveMocha) waveMocha.setAttribute('d', mochaD);
      if (waveCaramel) waveCaramel.setAttribute('d', caramelD);
      if (waveCrest) {
        waveCrest.setAttribute('d', crestD);
        waveCrest.setAttribute('stroke-opacity', (Math.sin(p * Math.PI) * 0.62).toFixed(3));
      }
    };

    renderExitWaves();

    const exitTl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    exitTl
      .to(
        fadeNodes,
        {
          y: -46,
          opacity: 0,
          duration: 0.42,
          ease: 'power2.in',
        },
        0
      )
      .to(
        waveState,
        {
          progress: 1,
          phase: Math.PI * 2.5,
          duration: 1.18,
          ease: 'power3.inOut',
          onUpdate: renderExitWaves,
        },
        0.04
      );

    exitTlRef.current = exitTl;
  }, [onComplete]);

  useEffect(() => {
    const container = containerRef.current;
    const svg = svgRef.current;
    if (!container || !svg) return undefined;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(container);
      const streamClip = svg.querySelector('[data-intro="stream-clip"]');
      const streamPath = svg.querySelector('[data-intro="stream-path"]');
      const streamHighlight = svg.querySelector('[data-intro="stream-highlight"]');
      const wavePath = svg.querySelector('[data-intro="coffee-wave"]');
      const cupAssembly = svg.querySelector('[data-intro="cup-assembly"]');
      const handleBack = svg.querySelector('[data-intro="handle-back"]');
      const handleBackPaths = svg.querySelectorAll('[data-handle^="back-"]');
      const handleFront = svg.querySelector('[data-intro="handle-front"]');
      const handleFrontShadow = svg.querySelector('[data-handle="front-shadow"]');
      const handleFrontPaths = svg.querySelectorAll(
        '[data-handle="front-edge"], [data-handle="front-fill"], [data-handle="front-bevel"]'
      );
      const coffeeLevel = svg.querySelector('[data-intro="coffee-level"]');
      const cremaGroup = svg.querySelector('[data-intro="crema-group"]');
      const cremaCloud1 = svg.querySelector('[data-intro="crema-cloud-1"]');
      const cremaCloud2 = svg.querySelector('[data-intro="crema-cloud-2"]');
      const cremaCloud3 = svg.querySelector('[data-intro="crema-cloud-3"]');
      const foamBubbles = svg.querySelector('[data-intro="foam-bubbles"]');
      const bubbleGroups = [0, 1, 2].map((g) =>
        svg.querySelectorAll(`[data-intro="bubble-group-${g}"]`)
      );
      const latteArt = svg.querySelector('[data-intro="latte-art"]');
      const rippleGroup = svg.querySelector('[data-intro="ripple-group"]');
      const ripple1 = svg.querySelector('[data-intro="ripple-1"]');
      const ripple2 = svg.querySelector('[data-intro="ripple-2"]');
      const steamPaths = [1, 2, 3, 4].map((n) => svg.querySelector(`[data-intro="steam-${n}"]`));

      const animState = {
        phase: 0,
        amp: 1.5,
        widthScale: 1,
        endY: 111,
        wavePhase: 0,
        waveAmp: 2.2,
      };

      const rotateState = {
        angle: 0,
      };

      const renderCupRotation = () => {
        const { s, frontDepth, d, shadowD } = buildOrbitHandlePath(rotateState.angle);
        const isFront = s < 0;

        if (handleBack) handleBack.setAttribute('opacity', isFront ? '0' : '1');
        if (handleFront) handleFront.setAttribute('opacity', isFront ? '1' : '0');

        if (isFront) {
          handleFrontPaths.forEach((node) => node.setAttribute('d', d));
          if (handleFrontShadow) {
            handleFrontShadow.setAttribute('d', shadowD);
            handleFrontShadow.setAttribute('stroke-opacity', (0.08 + frontDepth * 0.2).toFixed(3));
          }
        } else {
          handleBackPaths.forEach((node) => node.setAttribute('d', d));
        }
      };

      renderCupRotation();

      // Continuous smooth 3D turntable rotation of the cup handle right from the start
      rotateLoopRef.current = gsap.to(rotateState, {
        angle: Math.PI * 2,
        duration: 7.2,
        ease: 'none',
        repeat: -1,
        onUpdate: renderCupRotation,
      });

      const renderStreamAndWave = () => {
        if (streamPath) {
          streamPath.setAttribute(
            'd',
            buildStreamPath(animState.endY, animState.phase, animState.amp, animState.widthScale)
          );
        }
        if (streamHighlight) {
          streamHighlight.setAttribute(
            'd',
            buildStreamHighlight(animState.endY, animState.phase, animState.amp)
          );
        }
        if (wavePath) {
          wavePath.setAttribute('d', buildWavePath(animState.wavePhase, animState.waveAmp));
        }
      };

      // Initial hidden states
      gsap.set(q('[data-intro="ambient-halo"]'), { opacity: 0, scale: 0.82 });
      gsap.set(cupAssembly, {
        opacity: 0,
        y: 44,
        scale: 0.95,
        svgOrigin: '200 210',
      });
      gsap.set(streamClip, { attr: { y: -1400, height: 0 } });
      gsap.set(coffeeLevel, { attr: { transform: 'translate(0, 34)' } });
      gsap.set(cremaGroup, { opacity: 0 });
      gsap.set([cremaCloud1, cremaCloud2, cremaCloud3], { scale: 0.55, svgOrigin: '200 99' });
      gsap.set(foamBubbles, { opacity: 0 });
      gsap.set(latteArt, { opacity: 0, scale: 0.84, svgOrigin: '200 100' });
      gsap.set(rippleGroup, { opacity: 0 });
      gsap.set([ripple1, ripple2], {
        scaleX: 0.35,
        scaleY: 0.35,
        opacity: 0,
        svgOrigin: '200 99',
      });
      gsap.set(steamPaths, { opacity: 0, y: 12, x: 0, transformOrigin: '50% 100%' });
      gsap.set(q('[data-intro="brand-title"]'), {
        opacity: 0,
        y: 18,
        letterSpacing: '0.28em',
      });
      gsap.set(q('[data-intro="brand-rule"]'), {
        scaleX: 0,
        opacity: 0,
        transformOrigin: 'center center',
      });
      gsap.set(q('[data-intro="brand-tagline"]'), { opacity: 0, y: 12 });
      gsap.set(q('[data-intro="enter-cta"]'), { opacity: 0, y: 14 });

      renderStreamAndWave();

      const startSteamLoops = () => {
        if (isExitingRef.current) return;
        const configs = [
          { driftX: -7, riseY: -28, dur: 4.2, peakOpacity: 0.42, delay: 0 },
          { driftX: 8, riseY: -34, dur: 4.8, peakOpacity: 0.5, delay: 0.35 },
          { driftX: -5, riseY: -24, dur: 4.0, peakOpacity: 0.38, delay: 0.75 },
          { driftX: 6, riseY: -22, dur: 3.6, peakOpacity: 0.3, delay: 1.05 },
        ];

        steamPaths.forEach((el, index) => {
          if (!el) return;
          const cfg = configs[index];
          const loop = gsap.timeline({ repeat: -1, delay: cfg.delay });
          loop
            .fromTo(
              el,
              { y: 10, x: 0, opacity: 0, scaleX: 0.92 },
              {
                y: cfg.riseY * 0.45,
                x: cfg.driftX * 0.55,
                opacity: cfg.peakOpacity,
                scaleX: 1.04,
                duration: cfg.dur * 0.42,
                ease: 'sine.inOut',
              }
            )
            .to(el, {
              y: cfg.riseY,
              x: cfg.driftX,
              opacity: 0,
              scaleX: 1.14,
              duration: cfg.dur * 0.58,
              ease: 'sine.in',
            });
          steamLoopRef.current.push(loop);
        });
      };

      const startSurfaceLoops = () => {
        if (isExitingRef.current) return;

        // Gentle slow continuous ripple across the settled coffee surface (seamlessly periodic)
        const ampEase = gsap.to(animState, {
          waveAmp: 0.62,
          duration: 0.9,
          ease: 'sine.inOut',
        });
        surfaceLoopRef.current.push(ampEase);

        const waveLoop = gsap.to(animState, {
          wavePhase: animState.wavePhase + Math.PI * 2,
          duration: 5.4,
          ease: 'none',
          repeat: -1,
          onUpdate: () => {
            if (wavePath) {
              wavePath.setAttribute('d', buildWavePath(animState.wavePhase, animState.waveAmp));
            }
          },
        });
        surfaceLoopRef.current.push(waveLoop);

        // Subtle micro-foam bubble drift & gentle pop pulses
        const bubbleConfigs = [
          { dx: 1.1, dy: -0.45, dur: 2.8, minOp: 0.55, delay: 0 },
          { dx: -1.0, dy: 0.4, dur: 3.3, minOp: 0.48, delay: 0.5 },
          { dx: 0.8, dy: 0.5, dur: 2.6, minOp: 0.52, delay: 1.0 },
        ];

        bubbleGroups.forEach((nodes, idx) => {
          if (!nodes || nodes.length === 0) return;
          const cfg = bubbleConfigs[idx];
          const bubbleLoop = gsap.timeline({ repeat: -1, yoyo: true, delay: cfg.delay });
          bubbleLoop.to(nodes, {
            x: cfg.dx,
            y: cfg.dy,
            scale: 1.14,
            opacity: cfg.minOp,
            transformOrigin: 'center center',
            duration: cfg.dur,
            stagger: { each: 0.14, from: 'random' },
            ease: 'sine.inOut',
          });
          surfaceLoopRef.current.push(bubbleLoop);
        });
      };

      // ONE master GSAP timeline (~5.0s total)
      const tl = gsap.timeline({
        defaults: { overwrite: 'auto' },
        onUpdate: renderStreamAndWave,
      });

      // 1. Vignette halo & ceramic cup + saucer rise smoothly into center (0.00s - 0.90s)
      tl.to(
        q('[data-intro="ambient-halo"]'),
        { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' },
        0
      )
        .to(
          cupAssembly,
          { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' },
          0.08
        )

        // 2. Tapered espresso stream falls cleanly from top of viewport into cup (0.68s - 1.06s)
        .fromTo(
          streamClip,
          { attr: { y: -1400, height: 760 } },
          { attr: { y: -1400, height: 1511 }, duration: 0.38, ease: 'power1.in' },
          0.68
        )

        // 3. Organic wobble + gentle wave oscillation during pour (0.68s - 3.05s)
        .to(
          animState,
          {
            phase: Math.PI * 5.6,
            wavePhase: Math.PI * 4.5,
            duration: 2.38,
            ease: 'none',
          },
          0.68
        )

        // 4. Coffee level rises inside clipPath (0.98s - 2.86s)
        .to(
          coffeeLevel,
          {
            attr: { transform: 'translate(0, 0)' },
            duration: 1.88,
            ease: 'power1.inOut',
          },
          0.98
        )
        // Stream tip tracks gently upward with rising espresso surface
        .to(
          animState,
          {
            endY: 100,
            duration: 1.88,
            ease: 'power1.inOut',
          },
          0.98
        )

        // Impact ripple pulses while espresso hits the rising surface
        .to(rippleGroup, { opacity: 1, duration: 0.25, ease: 'power1.out' }, 1.06)
        .to(
          ripple1,
          {
            scaleX: 4.8,
            scaleY: 3.1,
            opacity: 0,
            duration: 0.65,
            repeat: 2,
            ease: 'power1.out',
            startAt: { scaleX: 0.5, scaleY: 0.45, opacity: 0.72 },
          },
          1.06
        )
        .to(
          ripple2,
          {
            scaleX: 3.6,
            scaleY: 2.4,
            opacity: 0,
            duration: 0.62,
            repeat: 2,
            ease: 'power1.out',
            startAt: { scaleX: 0.35, scaleY: 0.35, opacity: 0.62 },
          },
          1.28
        )

        // 5. Layered caramel foam / crema thickens & softly swirls as cup fills (1.35s - 2.95s)
        .to(cremaGroup, { opacity: 1, duration: 1.25, ease: 'power2.out' }, 1.35)
        .to(
          [cremaCloud1, cremaCloud2, cremaCloud3],
          {
            scale: 1,
            x: (i) => (i === 0 ? 2 : i === 1 ? -5 : 3),
            duration: 1.55,
            stagger: 0.14,
            ease: 'power2.out',
          },
          1.4
        )
        // Micro-foam bubbles emerge as the cup nears full
        .to(foamBubbles, { opacity: 1, duration: 0.95, ease: 'power2.out' }, 1.95)

        // 6. Stream thins & releases cleanly down into the cup (2.68s - 3.06s)
        .to(
          animState,
          {
            widthScale: 0.48,
            amp: 0.4,
            waveAmp: 0.55,
            duration: 0.34,
            ease: 'power2.in',
          },
          2.68
        )
        .to(
          streamClip,
          {
            attr: { y: 102, height: 0 },
            duration: 0.36,
            ease: 'power2.in',
          },
          2.7
        )
        .to(rippleGroup, { opacity: 0, duration: 0.45, ease: 'power1.out' }, 2.95)

        // 7. Steam wisps awaken as pour ends, then hand off into smooth staggered loops
        .add(startSteamLoops, 2.86)

        // Gentle settle of the wave surface
        .to(animState, { waveAmp: 0.25, wavePhase: Math.PI * 5.2, duration: 1.0, ease: 'sine.out' }, 3.06)

        // Latte-art heart fades in softly right as the stream stops
        .to(
          latteArt,
          {
            opacity: 0.92,
            scale: 1,
            duration: 0.95,
            ease: 'power2.out',
          },
          3.06
        )
        .add(startSurfaceLoops, 4.06)

        // 8. Brand name fades in with Playfair Display letter-spacing reveal (3.20s - 4.25s)
        .to(
          q('[data-intro="brand-title"]'),
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.06em',
            duration: 1.05,
            ease: 'power3.out',
          },
          3.2
        )
        .to(
          q('[data-intro="brand-rule"]'),
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.72,
            ease: 'power2.inOut',
          },
          3.55
        )
        .to(
          q('[data-intro="brand-tagline"]'),
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: 'power2.out',
          },
          3.72
        )

        // 9. "ENTER EXPERIENCE" button fades in (~4.20s - 4.95s)
        .to(
          q('[data-intro="enter-cta"]'),
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
          },
          4.2
        );

      masterTlRef.current = tl;
    }, containerRef);

    return () => {
      if (exitTlRef.current) {
        exitTlRef.current.kill();
        exitTlRef.current = null;
      }
      steamLoopRef.current.forEach((tween) => tween.kill());
      steamLoopRef.current = [];
      surfaceLoopRef.current.forEach((tween) => tween.kill());
      surfaceLoopRef.current = [];
      if (rotateLoopRef.current) {
        rotateLoopRef.current.kill();
        rotateLoopRef.current = null;
      }
      ctx.revert();
    };
  }, []);

  // Allow Escape key to skip the intro smoothly
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleDismiss]);

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${BRAND.name} animated introduction`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6 text-soft-white"
    >
      {/* Layered liquid-wave Espresso background curtain (exact match to intro backdrop, waves up on exit) */}
      <svg
        ref={exitSvgRef}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      >
        <defs>
          <radialGradient
            id="exitCurtainVignette"
            cx="500"
            cy="440"
            r="680"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#5C3C2C" stopOpacity="0.42" />
            <stop offset="48%" stopColor="#2B1E1A" stopOpacity="0.94" />
            <stop offset="100%" stopColor="#1B120F" stopOpacity="1" />
          </radialGradient>
        </defs>
        {/* Trailing soft caramel wave peeking beneath the espresso edge */}
        <path
          data-exit="wave-caramel"
          d="M0 -260 L1000 -260 L1000 1045 L0 1045 Z"
          fill="#B47A45"
          fillOpacity="0.34"
        />
        {/* Mid roasted mocha wave for layered coffee depth */}
        <path
          data-exit="wave-mocha"
          d="M0 -260 L1000 -260 L1000 1045 L0 1045 Z"
          fill="#3E271E"
          fillOpacity="0.78"
        />
        {/* Primary espresso wave matching intro background */}
        <path
          data-exit="wave-main"
          d="M0 -260 L1000 -260 L1000 1045 L0 1045 Z"
          fill="#2B1E1A"
        />
        <path
          data-exit="wave-vignette"
          d="M0 -260 L1000 -260 L1000 1045 L0 1045 Z"
          fill="url(#exitCurtainVignette)"
        />
        {/* Delicate luminous caramel-gold crest tracing the bottom wave edge */}
        <path
          data-exit="wave-crest"
          d="M0 1045 L1000 1045"
          fill="none"
          stroke="#D8A772"
          strokeWidth="1.6"
          strokeOpacity="0"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Skip button visible immediately from frame 0 */}
      <button
        data-intro="exit-fade"
        type="button"
        onClick={handleDismiss}
        disabled={isExiting}
        aria-label="Skip introduction animation and enter website"
        className="absolute right-5 top-5 z-20 rounded-full border border-beige/25 bg-espresso/40 px-4 py-1.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-beige/85 transition-colors duration-300 hover:border-caramel/75 hover:bg-caramel/15 hover:text-soft-white focus-visible:outline-caramel sm:right-8 sm:top-7"
      >
        {BRAND.skipLabel}
      </button>

      {/* Soft ambient porcelain glow behind the cup */}
      <div
        data-intro="exit-fade"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      >
        <div
          data-intro="ambient-halo"
          className="intro-ambient-halo pointer-events-none absolute left-1/2 top-[43%] h-[min(86vw,540px)] w-[min(86vw,540px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        />
      </div>

      {/* Centered stage: responsive cup scaled with vw/vh so it fits any screen */}
      <div
        data-intro="exit-fade"
        className="relative z-10 flex w-full max-w-xl flex-col items-center justify-center pt-10 sm:pt-12"
      >
        <div
          className="relative mx-auto flex items-end justify-center"
          style={{ width: 'min(74vw, 39vh, 390px)' }}
        >
          <CeramicCupSvg ref={svgRef} isCompact={isCompact} />
        </div>

        {/* Brand reveal + tagline + invitation */}
        <div className="mt-4 flex flex-col items-center text-center sm:mt-6">
          <h1
            data-intro="brand-title"
            className="font-display text-[clamp(2.1rem,6vw,3.65rem)] font-medium leading-[1.08] tracking-[0.06em] text-soft-white"
          >
            {BRAND.name}
          </h1>

          <div
            data-intro="brand-rule"
            aria-hidden="true"
            className="mt-3 h-px w-16 bg-gradient-to-r from-transparent via-caramel to-transparent sm:mt-3.5 sm:w-20"
          />

          <p
            data-intro="brand-tagline"
            className="mt-3 font-sans text-[clamp(0.84rem,1.8vw,1rem)] font-light tracking-[0.09em] text-beige/90"
          >
            {BRAND.tagline}
          </p>

          <button
            data-intro="enter-cta"
            type="button"
            onClick={handleDismiss}
            disabled={isExiting}
            aria-label="Enter the Caffè Aura website experience"
            className="intro-enter-btn mt-7 rounded-none border border-caramel/90 bg-transparent px-7 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-warm-cream sm:mt-8 sm:px-9 sm:py-3.5 sm:text-xs"
          >
            {BRAND.enterLabel}
          </button>
        </div>
      </div>

      {/* Subtle corner craft detail */}
      <span
        data-intro="exit-fade"
        aria-hidden="true"
        className="pointer-events-none fixed bottom-6 left-1/2 hidden -translate-x-1/2 font-sans text-[10px] uppercase tracking-[0.3em] text-beige/30 sm:block"
      >
        Specialty Coffee House
      </span>
    </div>
  );
}
