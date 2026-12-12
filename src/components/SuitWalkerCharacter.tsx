import { useEffect, useRef, useState } from 'react';

const HAPPY_QUOTES = [
  'Hi HR! Ready to create!',
  '12K+ YouTube Growth!',
  'Reels · Shorts · Strategy!',
  'Let’s build something great!',
];

type WalkerPhase =
  | 'walk-bottom'
  | 'turn-br'
  | 'walk-right'
  | 'turn-tr'
  | 'walk-top'
  | 'jump-prep'
  | 'jump-down'
  | 'land-bounce';

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

/**
 * A small, cheerful suited character inspired by Shaifan Ahmed
 * who walks smoothly along the bottom border -> up the right border ->
 * across the top border -> and joyfully leaps down to the bottom border in a seamless loop.
 */
export function SuitWalkerCharacter() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const scaleGroupRef = useRef<SVGGElement | null>(null);
  const leftLegRef = useRef<SVGGElement | null>(null);
  const rightLegRef = useRef<SVGGElement | null>(null);
  const leftArmRef = useRef<SVGGElement | null>(null);
  const rightArmRef = useRef<SVGGElement | null>(null);
  const bodyBounceRef = useRef<SVGGElement | null>(null);
  const shadowRef = useRef<SVGEllipseElement | null>(null);
  const noteRef = useRef<SVGGElement | null>(null);

  const clickHopRef = useRef<number>(0);
  const [bubbleText, setBubbleText] = useState<string | null>(null);
  const quoteIdxRef = useRef<number>(0);
  const bubbleTimerRef = useRef<number>(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let lastTs = performance.now();

    const CHAR_W = 46;
    const CHAR_H = 54;
    const INSET = 2;
    const WALK_SPEED = prefersReducedMotion ? 0 : 92; // px/sec smooth brisk stroll
    const TURN_DURATION = 0.28;
    const PREP_DURATION = 0.2;
    const JUMP_DURATION = 1.15;
    const LAND_DURATION = 0.34;

    let phase: WalkerPhase = 'walk-bottom';
    let phaseTime = 0;
    let walkDist = 0;
    let walkCycle = 0;

    // Jump start/end anchors captured dynamically when leaping
    let jumpStartX = 0;
    let jumpStartY = 0;
    let jumpEndX = 0;
    let jumpEndY = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const leftX = INSET + CHAR_H / 2 + 24;
      const rightX = Math.max(vw - CHAR_H / 2 - INSET, leftX + 120);
      const bottomY = vh - CHAR_H / 2 - INSET;
      const topY = CHAR_H / 2 + INSET;

      // Top walk stops around left third before taking the joyful jump down
      const topJumpStopX = Math.max(leftX + 54, vw * 0.16);
      const bottomSpan = Math.max(rightX - leftX, 80);
      const rightSpan = Math.max(bottomY - topY, 80);
      const topSpan = Math.max(rightX - topJumpStopX, 80);

      let x = leftX;
      let y = bottomY;
      let rotDeg = 0;
      let scaleX = 1;
      let scaleY = 1;
      let isWalking = false;
      let isAirborne = false;
      let shadowOpacity = 0.3;

      if (!prefersReducedMotion) {
        phaseTime += dt;

        switch (phase) {
          case 'walk-bottom': {
            isWalking = true;
            walkDist += WALK_SPEED * dt;
            if (walkDist >= bottomSpan) {
              walkDist = bottomSpan;
              phase = 'turn-br';
              phaseTime = 0;
            }
            x = leftX + walkDist;
            y = bottomY;
            rotDeg = 0;
            break;
          }

          case 'turn-br': {
            isWalking = true;
            const p = Math.min(phaseTime / TURN_DURATION, 1);
            const eased = easeInOutCubic(p);
            x = rightX;
            y = bottomY - eased * 6;
            rotDeg = -90 * eased;
            if (p >= 1) {
              phase = 'walk-right';
              phaseTime = 0;
              walkDist = 6;
            }
            break;
          }

          case 'walk-right': {
            isWalking = true;
            walkDist += WALK_SPEED * dt;
            if (walkDist >= rightSpan) {
              walkDist = rightSpan;
              phase = 'turn-tr';
              phaseTime = 0;
            }
            x = rightX;
            y = bottomY - walkDist;
            rotDeg = -90;
            break;
          }

          case 'turn-tr': {
            isWalking = true;
            const p = Math.min(phaseTime / TURN_DURATION, 1);
            const eased = easeInOutCubic(p);
            x = rightX - eased * 6;
            y = topY;
            rotDeg = -90 - 90 * eased;
            if (p >= 1) {
              phase = 'walk-top';
              phaseTime = 0;
              walkDist = 6;
            }
            break;
          }

          case 'walk-top': {
            isWalking = true;
            walkDist += WALK_SPEED * dt;
            if (walkDist >= topSpan) {
              walkDist = topSpan;
              phase = 'jump-prep';
              phaseTime = 0;
              jumpStartX = rightX - topSpan;
              jumpStartY = topY;
              jumpEndX = leftX;
              jumpEndY = bottomY;
            }
            x = rightX - walkDist;
            y = topY;
            rotDeg = -180;
            break;
          }

          case 'jump-prep': {
            // Brief joyful crouch before leaping off the top border
            const p = Math.min(phaseTime / PREP_DURATION, 1);
            const crouch = Math.sin(p * Math.PI);
            x = jumpStartX;
            y = jumpStartY;
            rotDeg = -180;
            scaleX = 1 + crouch * 0.14;
            scaleY = 1 - crouch * 0.16;
            if (p >= 1) {
              phase = 'jump-down';
              phaseTime = 0;
            }
            break;
          }

          case 'jump-down': {
            // Graceful parabolic joyful leap down from top border to bottom-left with upright flip
            isAirborne = true;
            shadowOpacity = 0;
            const p = Math.min(phaseTime / JUMP_DURATION, 1);
            // Smooth horizontal glide with slight outward arc
            const horizontalT = easeInOutCubic(p);
            x =
              jumpStartX +
              (jumpEndX - jumpStartX) * horizontalT -
              Math.sin(p * Math.PI) * 26;
            // Realistic gravity drop curve with gentle push-off off top border
            const fallT = 0.25 * p + 0.75 * p * p;
            y = jumpStartY + (jumpEndY - jumpStartY) * fallT;
            // Smooth playful flip from upside-down (-180deg) to upright (0deg)
            rotDeg = -180 + 180 * easeInOutCubic(Math.min(p * 1.12, 1));
            // Subtle airborne stretch
            const stretch = Math.sin(p * Math.PI);
            scaleX = 1 - stretch * 0.08;
            scaleY = 1 + stretch * 0.12;

            if (p >= 1) {
              phase = 'land-bounce';
              phaseTime = 0;
            }
            break;
          }

          case 'land-bounce': {
            // Soft, happy cushioned landing squash-and-stretch on bottom border
            const p = Math.min(phaseTime / LAND_DURATION, 1);
            x = jumpEndX;
            y = jumpEndY;
            rotDeg = 0;
            const impact = Math.sin(p * Math.PI);
            const settle = easeOutBack(p);
            scaleX = 1 + impact * 0.2 * (1 - p * 0.5);
            scaleY = 1 - impact * 0.22 * (1 - p * 0.5) + (settle - 1) * 0.04;
            shadowOpacity = 0.35 + impact * 0.2;

            if (p >= 1) {
              phase = 'walk-bottom';
              phaseTime = 0;
              walkDist = 0;
            }
            break;
          }
        }
      }

      // Click hop overlay during walking phases
      let hopOffset = 0;
      if (clickHopRef.current > 0) {
        clickHopRef.current = Math.max(0, clickHopRef.current - dt);
        const hopProgress = 1 - clickHopRef.current / 0.52;
        hopOffset = Math.sin(hopProgress * Math.PI) * 16;
      }

      if (isWalking) {
        walkCycle += dt * 10.5;
      }

      // Apply main viewport position + smooth rotation
      const wrapper = wrapperRef.current;
      if (wrapper) {
        wrapper.style.transform = `translate3d(${(x - CHAR_W / 2).toFixed(2)}px, ${(
          y - CHAR_H / 2
        ).toFixed(2)}px, 0) rotate(${rotDeg.toFixed(2)}deg)`;
      }

      // Apply squash/stretch from jump prep, leap, and landing
      if (scaleGroupRef.current) {
        scaleGroupRef.current.style.transform = `scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      }

      if (shadowRef.current) {
        shadowRef.current.style.opacity = String(shadowOpacity);
      }

      // Limb & body gait animation
      if (isAirborne) {
        // Joyful celebration pose mid-jump!
        if (leftLegRef.current) leftLegRef.current.style.transform = 'rotate(-24deg)';
        if (rightLegRef.current) rightLegRef.current.style.transform = 'rotate(24deg)';
        if (leftArmRef.current) leftArmRef.current.style.transform = 'rotate(-130deg)';
        if (rightArmRef.current) rightArmRef.current.style.transform = 'rotate(130deg)';
        if (bodyBounceRef.current) bodyBounceRef.current.style.transform = 'translateY(0px)';
      } else if (isWalking) {
        const stride = Math.sin(walkCycle);
        const bounce = Math.abs(Math.sin(walkCycle)) * 2.4 + hopOffset;

        if (leftLegRef.current) {
          leftLegRef.current.style.transform = `rotate(${(stride * 26).toFixed(1)}deg)`;
        }
        if (rightLegRef.current) {
          rightLegRef.current.style.transform = `rotate(${(-stride * 26).toFixed(1)}deg)`;
        }
        if (leftArmRef.current) {
          const armAngle = hopOffset > 2 ? -75 : -stride * 24;
          leftArmRef.current.style.transform = `rotate(${armAngle.toFixed(1)}deg)`;
        }
        if (rightArmRef.current) {
          const armAngle = hopOffset > 2 ? -120 : stride * 24;
          rightArmRef.current.style.transform = `rotate(${armAngle.toFixed(1)}deg)`;
        }
        if (bodyBounceRef.current) {
          bodyBounceRef.current.style.transform = `translateY(${(-bounce).toFixed(2)}px)`;
        }
      } else {
        // Neutral crouch / landing settle pose
        if (leftLegRef.current) leftLegRef.current.style.transform = 'rotate(0deg)';
        if (rightLegRef.current) rightLegRef.current.style.transform = 'rotate(0deg)';
        if (leftArmRef.current) leftArmRef.current.style.transform = 'rotate(18deg)';
        if (rightArmRef.current) rightArmRef.current.style.transform = 'rotate(-18deg)';
        if (bodyBounceRef.current) bodyBounceRef.current.style.transform = 'translateY(0px)';
      }

      // Cheerful floating music note
      if (noteRef.current) {
        const tNote = now * 0.004;
        const noteFloat = Math.sin(tNote) * 3.2;
        const noteOpacity = isAirborne ? 0.95 : 0.45 + Math.sin(tNote) * 0.4;
        noteRef.current.style.transform = `translateY(${(noteFloat - 2).toFixed(2)}px)`;
        noteRef.current.style.opacity = String(noteOpacity.toFixed(2));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const handleCharacterClick = () => {
    clickHopRef.current = 0.52;
    const msg = HAPPY_QUOTES[quoteIdxRef.current % HAPPY_QUOTES.length];
    quoteIdxRef.current += 1;
    setBubbleText(msg);
    clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubbleText(null);
    }, 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden no-print"
      aria-hidden="true"
    >
      <div
        ref={wrapperRef}
        style={{
          width: 46,
          height: 54,
          willChange: 'transform',
        }}
        className="absolute top-0 left-0 origin-center"
      >
        {/* Optional brief cheerful tooltip when clicked */}
        {bubbleText && (
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#0F172A] border border-[#3B82F6] text-[10px] font-medium text-white whitespace-nowrap shadow-lg">
            {bubbleText}
          </div>
        )}

        <button
          type="button"
          onClick={handleCharacterClick}
          tabIndex={-1}
          title="Say hi to Shaifan!"
          className="pointer-events-auto block w-full h-full bg-transparent border-0 p-0 focus:outline-none"
        >
          <svg
            viewBox="0 0 46 54"
            width="46"
            height="54"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Subtle ground contact shadow */}
            <ellipse
              ref={shadowRef}
              cx="23"
              cy="52"
              rx="11"
              ry="2"
              fill="rgba(59,130,246,0.34)"
            />

            {/* Floating cheerful musical note while enjoying his walk & leap */}
            <g ref={noteRef}>
              <path
                d="M36 9V4.5L41 3.5V8"
                stroke="#60A5FA"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="34.8" cy="9.4" r="1.4" fill="#60A5FA" />
              <circle cx="39.8" cy="8.4" r="1.4" fill="#60A5FA" />
            </g>

            {/* Squash & Stretch Anchor at Feet */}
            <g ref={scaleGroupRef} style={{ transformOrigin: '23px 51px' }}>
              <g ref={bodyBounceRef}>
                {/* Back Arm (Suit Sleeve + Hand) */}
                <g ref={leftArmRef} style={{ transformOrigin: '21px 27px' }}>
                  <path
                    d="M21 27L16 35"
                    stroke="#1E293B"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <circle cx="15.5" cy="36" r="2.1" fill="#E8B896" />
                </g>

                {/* Back Leg (Tailored Dress Pant + Polished Shoe) */}
                <g ref={leftLegRef} style={{ transformOrigin: '21px 38px' }}>
                  <path
                    d="M21 38L19 48.5"
                    stroke="#0F172A"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M17.5 49.5H23"
                    stroke="#020617"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Front Leg (Tailored Dress Pant + Polished Shoe) */}
                <g ref={rightLegRef} style={{ transformOrigin: '25px 38px' }}>
                  <path
                    d="M25 38L26.5 48.5"
                    stroke="#1E293B"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M25 49.5H30.5"
                    stroke="#020617"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Suit Jacket Torso */}
                <rect
                  x="16.5"
                  y="24"
                  width="13"
                  height="15.5"
                  rx="3.8"
                  fill="#1E293B"
                  stroke="#334155"
                  strokeWidth="0.8"
                />
                {/* Crisp White Dress Shirt V-neck */}
                <path d="M20.5 24.5H26.5L24.2 31.5L20.5 24.5Z" fill="#F8FAFC" />
                {/* Cobalt Executive Tie */}
                <path
                  d="M23.6 25.2L25.1 30.8L23.9 33L22.7 30.8L23.6 25.2Z"
                  fill="#3B82F6"
                />
                {/* Suit Pocket Square */}
                <path d="M18.6 29.2L20.5 28.4L20.8 29.9H18.6Z" fill="#93C5FD" />

                {/* Head & Neck */}
                <rect
                  x="21"
                  y="21.5"
                  width="4.2"
                  height="3.2"
                  rx="1.2"
                  fill="#DCA47E"
                />
                <circle cx="23.4" cy="15.2" r="7.2" fill="#E8B896" />

                {/* Short Styled Dark Hair (inspired by Shaifan's portrait) */}
                <path
                  d="M16.2 14.5C16.2 10.2 19.3 7.6 23.6 7.6C27.8 7.6 30.5 10.1 30.5 13.6C29.4 11.8 27.6 11.2 25.2 11.1C22.4 11 19.6 11.5 17.5 13.3C16.9 13.8 16.5 14.3 16.2 14.5Z"
                  fill="#0F172A"
                />

                {/* Subtle Neat Beard / Chin Stubble */}
                <path
                  d="M19.4 18.6C20.5 21.1 22.8 22.1 25.5 21.8C27.5 21.5 29.1 20.1 29.7 18.4C28.8 20.4 26.8 21.1 24.6 21.1C22.4 21.1 20.6 20.3 19.4 18.6Z"
                  fill="#334155"
                  opacity="0.7"
                />

                {/* Happy Expressive Eyes & Joyful Grin */}
                <circle cx="22.4" cy="14.9" r="1.05" fill="#0F172A" />
                <circle cx="26.8" cy="14.9" r="1.05" fill="#0F172A" />
                {/* Warm Rosy Cheeks */}
                <circle
                  cx="20.6"
                  cy="16.7"
                  r="1.15"
                  fill="#F472B6"
                  opacity="0.35"
                />
                <circle
                  cx="28.3"
                  cy="16.7"
                  r="1.15"
                  fill="#F472B6"
                  opacity="0.35"
                />
                {/* Big Happy Smile */}
                <path
                  d="M22.2 17.6C23.3 19.4 26.1 19.4 27.2 17.6"
                  stroke="#0F172A"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />

                {/* Front Arm (Swinging Happily) */}
                <g ref={rightArmRef} style={{ transformOrigin: '25.5px 27px' }}>
                  <path
                    d="M25.5 27L30.5 34.5"
                    stroke="#334155"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <circle cx="31.2" cy="35.4" r="2.1" fill="#E8B896" />
                </g>
              </g>
            </g>
          </svg>
        </button>
      </div>
    </div>
  );
}
