"use client";

import { useId } from "react";

interface RunnerSpriteProps {
  character: "egg" | "shinchan";
}

const ink = "#523732";
const skin = "#ffcaab";
const outline = "#322423";
const shirt = "#f40832";

// One complete stride. Coordinates are relative to the top centre of each 64px cell.
// The opposite foot uses the same poses half a cycle later.
interface Step {
  knee: [number, number];
  ankle: [number, number];
  shoe: number;
  arm: number;
  lift: number;
}
const stride: Step[] = [
  { knee: [8, 52], ankle: [12, 59], shoe: -12, arm: 39, lift: 0 },
  { knee: [3, 54], ankle: [4, 59], shoe: 0, arm: 16, lift: 1 },
  { knee: [-3, 53], ankle: [-6, 59], shoe: 8, arm: -14, lift: 0 },
  { knee: [-6, 51], ankle: [-15, 55], shoe: 36, arm: -48, lift: -3 },
  { knee: [-7, 51], ankle: [-17, 53], shoe: 62, arm: -55, lift: 0 },
  { knee: [-2, 53], ankle: [-12, 55], shoe: 51, arm: -29, lift: 1 },
  { knee: [6, 51], ankle: [2, 56], shoe: 25, arm: 14, lift: 0 },
  { knee: [10, 49], ankle: [9, 55], shoe: -23, arm: 46, lift: -3 },
];

function Leg({ step, side, egg }: { step?: Step; side: number; egg: boolean }) {
  const [kx, ky] = step?.knee ?? [side * 6, 54];
  const [ax, ay] = step?.ankle ?? [side * 6, 59];
  const hipX = 32 + side * (step ? 3 : 5);
  const hipY = 49 + (step?.lift ?? 0);
  const leg = `M${hipX} ${hipY} L${32 + kx} ${ky} L${32 + ax} ${ay}`;
  return (
    <g>
      <path d={leg} fill="none" stroke={egg ? "#191719" : outline} strokeWidth={egg ? 1.95 : 6.1} />
      {!egg && <path d={leg} fill="none" stroke={skin} strokeWidth="4" />}
      <g transform={`translate(${32 + ax} ${ay}) rotate(${step?.shoe ?? 0}) `}>
        {egg ? (
          <path
            transform={!step && side < 0 ? "scale(-1 1)" : undefined}
            d="M-1 1.5Q-1 -.1 .5 .4C2.4 .3 4.8 1.4 4.5 2.5Q4.2 3.4 -.8 2.7Z"
            fill="#fffdf6" stroke="#393430" strokeWidth=".9"
          />
        ) : (
          <>
            <path fill="#fff" stroke={outline} d="M-2.2 -3.2Q0 -2.6 2.2 -3.2V1H-2.2Z" strokeWidth=".65" />
            <path d="M-2.4 -1.2L-1.6 .8H1.5L2.1 -.6Q2.7 .6 5.7 1.5Q7.8 2.8 6.4 3.2Q1 2.6 -2.7 3Z" stroke={outline} strokeWidth=".7" fill="#ffe17b" />
          </>
        )}
      </g>
    </g>
  );
}

function XiaosaEgg() {
  return (
    <g stroke="none">
      {/* Keep the expression high on the shell, clear of the straps. */}
      <path
        d="M31.5 0C18 0 10.1 14.8 9.6 31.7C9.1 46 16.8 54 32.2 54C48.1 54 55.1 45.3 54.5 31.6C53.8 14.6 45.4 0 31.5 0Z"
        fill="#fff7d9" stroke="#725747" strokeWidth="1.05"
      />
      <path d="M51.3 20Q54 28 51 36.3L53.9 36Q54.6 29 51.3 20Z" fill="#fae8c5" />

      <g stroke="#15648b" strokeWidth=".95">
        <circle cx="48.6" cy="7.5" r="2" fill="#40bbeb" />
        <path d="M15.5 8C19.2 1.8 29.8 -4.7 35.6 -4.7C42.1 -4.7 41.3 .8 45.2 3.9L48.4 7.3Q32.5 1.5 15.5 8Z" fill="#40bbeb" />
        <path d="M15.4 7.2Q30.6 1.2 47.8 6.1Q49.5 7.3 47.8 8.6Q31 3.8 15.8 9.6Q14 9.1 15.4 7.2Z" fill="#1167d0" stroke="#154d9f" />
      </g>

      {/* The waist follows the shell, leaving the feet and waving hand independent. */}
      <g fill="none">
        <path d="M12 19.8Q18 23 22 38M52 19.8Q46 23 42 38" stroke="#a05424" strokeWidth="3.6" />
        <path d="M12 19.8Q18 23 22 38M52 19.8Q46 23 42 38" stroke="#ff9b40" strokeWidth="2.15" />
      </g>
      <path d="M9.8 35.9Q32 37.8 54.3 35.9C53 48.5 45.4 54 32.2 54C19.2 54 11.1 48.5 9.8 35.9Z"
        fill="#53bdea" stroke="#225e82" strokeWidth="1.05" />
      <path d="M11 37.2Q32 39 53 37.2" fill="none" stroke="#cff5ff" strokeWidth="1.2" />
      <path d="M16 38.5Q16.5 44 20 50M26 39L27.5 53M38 39L36.5 53M48 38.5Q47.5 44 44 50"
        fill="none" stroke="#126b9c" opacity=".24" strokeWidth=".8" />
      <g fill="#ffbe58" stroke="#9e501d" strokeWidth=".85">
        <circle cx="22" cy="37.4" r="1.9" />
        <circle cx="42" cy="37.4" r="1.9" />
      </g>

      <path d="M26.4 10Q27.2 8.3 28.6 9.7L29.9 11M33.8 11L35.3 9.6Q36.6 8.3 37.5 10" fill="none" stroke="#281e1b" strokeWidth="1.25" />
      <g className="runner-eyes" fill="#fffdf3" stroke="#211d18" strokeWidth="1.22">
        <circle cx="28.9" cy="14.6" r="1.05" />
        <circle cx="35" cy="14.6" r="1.05" />
      </g>
      <ellipse cx="23.1" cy="16.5" rx="3.15" ry="1.55" fill="#ffb38f" opacity=".72" />
      <ellipse cx="40.6" cy="16.5" rx="3.15" ry="1.55" fill="#ffb38f" opacity=".72" />
      <path d="M24.1 20.5Q32 20 40.9 20.7C38.6 26 27 26 24.1 20.5Z" fill="#181313" stroke="#392c23" strokeWidth=".7" />
      <path d="M24.9 20.8Q32.5 20.4 40.1 21L39 22.1L35.3 21.8L34.1 22L33.2 21.5H30.8L30.1 22L28 21.8L26.5 22.2Z" fill="white" />
    </g>
  );
}

function EggHand({ left, step }: { left: boolean; step?: Step }) {
  const swing = step ? step.arm * .55 : 0;
  return (
    <g transform={`translate(${left ? 10.5 : 53.5} 25.6) rotate(${swing})`}>
      <g className={!step && !left ? "egg-wave" : undefined}>
        <g transform={left ? "scale(-1 1)" : undefined} stroke="#211d1d">
          <path d="M0 0C4.7 1.5 5.4 5.8 2.3 6.7" fill="none" strokeWidth="1.15" />
          <ellipse cx="2" cy="7.9" rx="1.16" ry="1.8" fill="#fffcf6" strokeWidth=".9" />
        </g>
      </g>
    </g>
  );
}

// The reference pose and the moving figure share the same face and outfit.
// Draw in the reference image's coordinate system, then fit it to the 64px cell.
function ShinchanHead() {
  return (
    <g stroke={outline} strokeWidth="3" fill={skin}>
      <path d="M97 94C98 50 124 33 166 33C216 33 246 63 254 102C263 98 273 113 275 132C278 152 263 153 240 143C201 159 158 178 122 177C89 176 65 160 65 135C65 114 76 101 97 94Z" />
      <path fill="#100f12" stroke="none" d="M98 85C100 48 128 32 166 32C213 32 248 60 255 102Q247 105 240 118C247 83 218 46 174 43Q111 31 98 85Z" />
      <path d="M112 63Q132 35 150 62M181 60Q199 39 221 66" fill="none" stroke="#0c0b0e" strokeWidth="14" />
      <path d="M106 91C111 67 143 56 156 89M176 90C186 60 218 60 229 92" fill="none" strokeWidth="2.6" />
      <g className="runner-eyes" stroke="none" fill="#0b0b0e">
        <path d="M111 107C111 94 121 84 134 84C147 84 157 93 157 106C157 120 148 124 134 124C121 124 111 120 111 107Z" />
        <path d="M170 106C170 93 180 84 192 84C204 84 213 93 213 106C213 120 205 124 192 124C177 124 170 120 170 106Z" />
        <path fill="#fff" d="M127 105C127 95 141 91 144 102C145 113 127 115 127 105ZM183 104C183 94 196 93 198 103C199 113 183 114 183 104Z" />
      </g>
      <path d="M120 141Q141 138 156 133Q173 128 173 141C173 152 160 167 149 170Q130 164 120 141Z" fill="#9e382e" stroke="#291516" strokeWidth="3.8" />
      <path d="M131 155Q145 148 161 159Q155 166 149 168Q139 164 131 155Z" fill="#ec7866" stroke="none" />
    </g>
  );
}

function ShinchanOutfit({ waving }: { waving: boolean }) {
  return (
    <g>
      <path fill="#fff68a" d="M99 232Q93 251 93 276Q128 278 165 275Q194 278 237 276L233 232Z" />
      <path fill="none" d="M161 263Q166 267 166 275" />
      <path fill={shirt} d="M105 170L217 147L230 182L232 235Q233 240 224 238Q211 235 198 241Q183 248 173 239Q168 235 153 241Q143 245 134 239Q130 236 118 241Q111 244 96 242Q91 235 104 185Z" />
      {waving && (
        <>
          <path fill={shirt} d="M108 173L82 145L72 173Q86 182 103 190L105 183" />
          <path fill={skin} d="M231 195Q236 207 234 218Q242 225 238 234Q228 228 231 242Q231 249 241 249Q254 250 251 231Q257 218 253 193Z" />
          <path fill={shirt} d="M202 158Q225 149 250 151Q256 163 265 195L218 208L217 191" />
        </>
      )}
    </g>
  );
}

function ShinchanGreeting({ head }: { head: string }) {
  return (
    <g transform="translate(-1 -5.8) scale(.208)" fill={skin} stroke={outline} strokeWidth="3.3">
      <path d="M114 272L120 304L135 303L141 272ZM193 273L200 303L214 302L219 272Z" />
      <path fill="white" d="M119 302L137 300L135 319L122 320ZM198 298L216 298L214 317H201Z" />
      <path fill="#ffe480" d="M115 309L121 317L136 318L137 313L142 325Q123 324 100 330Q86 327 114 319ZM199 309L204 315L214 316L217 310L220 317Q251 327 235 328Q214 322 194 325Z" />
      <ShinchanOutfit waving />
      <g className="shin-greeting">
        <path d="M82 112L66 102L68 82Q68 73 64 82L60 90L53 76Q46 67 49 81L52 93L38 85Q28 81 37 92L44 98L34 99Q25 102 37 105L44 106L39 112Q33 119 45 115L57 112L76 163L88 150Z" />
      </g>
      <use href={`#${head}`} />
    </g>
  );
}

function RunningArm({ front, step }: { front: boolean; step: Step }) {
  const swing = -step.arm * (front && step.arm < 0 ? .6 : .97);
  return (
    <g transform={`translate(${front ? 210 : 109} 173) rotate(${swing})`}>
      <path fill={skin} d="M-9 24L-16 37L-29 31Q-33 23 -39 26Q-50 24 -51 37Q-52 48 -41 50L-17 63Q-5 67 5 54L17 29Z" />
      <path fill={shirt} d="M-12 -7Q9 -12 23 29L-12 40L-18 17" />
    </g>
  );
}

function ShinchanRun({ head, step, opposite }: { head: string; step: Step; opposite: Step }) {
  return (
    <g transform={`translate(69 ${-2.7 + step.lift}) scale(-.204 .202) skewX(4)`} stroke={outline} strokeWidth="3.5">
      <RunningArm step={opposite} front={false} />
      <g transform="translate(0 14) scale(1 .91)">
        <ShinchanOutfit waving={false} />
      </g>
      <use href={`#${head}`} />
      <RunningArm step={step} front />
    </g>
  );
}

export default function RunnerSprite({ character }: RunnerSpriteProps) {
  const bodyId = useId();
  const egg = character === "egg";
  const frames = [undefined, ...stride];
  // Extend only the top of the viewport, keeping the 64px stride and foot anchor.
  const headroom = egg ? 8 : 0;
  return (
    <span aria-hidden="true" className="relative block h-16 w-16">
      <span className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ height: 64 + headroom }}>
        <svg
          className={`runner-strip block max-w-none${egg ? " egg-runner" : ""}`}
          width={64 * frames.length}
          height={64 + headroom}
          viewBox={`0 ${-headroom} ${64 * frames.length} ${64 + headroom}`}
          stroke={ink}
          strokeWidth="1.05"
          strokeLinejoin="round"
          strokeLinecap="round"
          shapeRendering="geometricPrecision"
        >
          <defs>
            <g id={bodyId}>{egg ? <XiaosaEgg /> : <ShinchanHead />}</g>
          </defs>
          {frames.map((step, index) => {
            if (!egg && !step) return <ShinchanGreeting key={index} head={bodyId} />;
            const opposite = stride[(index - 1 + 4) % stride.length];
            return (
              <g key={index} transform={`translate(${64 * index} 0)`}>
                <Leg step={step && opposite} side={-1} egg={egg} />
                <Leg step={step} side={1} egg={egg} />
                {!egg && step ? (
                  <ShinchanRun head={bodyId} step={step} opposite={opposite} />
                ) : (
                  <g transform={`translate(0 ${4.5 + (step?.lift ?? 0)})`}>
                    <use href={`#${bodyId}`} />
                    <EggHand step={step && opposite} left={false} />
                    <EggHand step={step} left />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </span>
    </span>
  );
}
