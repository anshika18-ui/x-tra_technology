import {
  At,
  Box,
  FaceX,
  FaceY,
  Shadow,
  Top,
  path,
  pts,
  tone,
  type Tone,
  type V3,
} from "./iso";
import {
  Cabinet,
  Chair,
  ConferenceBar,
  Desk,
  Firewall,
  Keyboard,
  Laptop,
  Monitor,
  Mouse,
  Multifunction,
  Plant,
  Rack,
  SideChair,
  WallDisplay,
} from "./equipment";

const X = 8.8;
const Y = 7;
const H = 2.5;
const T = 0.14;
/** Cut edges of walls are drawn in blue-black, as on an architect's section. */
const cut: Tone = ["#33435a", "#f4f8fd", "#dde7f3"];

function Glass({
  a,
  b,
  h,
  mullions,
}: {
  a: V3;
  b: V3;
  h: number;
  mullions: number[];
}) {
  const at = (t: number, z: number): V3 => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    z,
  ];
  return (
    <>
      <polygon
        points={pts(at(0, 0), at(1, 0), at(1, h), at(0, h))}
        fill="#8dbcf5"
        opacity={0.13}
      />
      {[0.12, 0.62].map((t) => (
        <polygon
          key={t}
          points={pts(
            at(t + 0.13, 0),
            at(t + 0.2, 0),
            at(t + 0.07, h),
            at(t, h)
          )}
          fill="#fff"
          opacity={0.32}
        />
      ))}
      <polygon
        points={pts(at(0, 0), at(1, 0), at(1, h), at(0, h))}
        fill="none"
        stroke="#7f97b8"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      {mullions.map((t) => (
        <polyline
          key={t}
          points={pts(at(t, 0), at(t, h))}
          stroke="#7f97b8"
          strokeWidth={1.6}
        />
      ))}
    </>
  );
}

function Zone({
  area,
  x,
  y,
  w,
  d,
}: {
  area: string;
  x: number;
  y: number;
  w: number;
  d: number;
}) {
  return (
    <polygon
      className="zone"
      data-area={area}
      points={pts([x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0])}
    />
  );
}

function Cable({ area, d }: { area: string; d: string }) {
  return (
    <g className="cable" data-area={area}>
      <path
        d={d}
        className="cable-shadow"
        pathLength={1}
        transform="translate(2 5)"
      />
      <path d={d} className="cable-line" pathLength={1} />
      <path d={d} className="cable-pulse" pathLength={1} />
    </g>
  );
}

/** The outline of a box in space, as one flat shape. */
function Hit({
  area,
  x,
  y,
  w,
  d,
  h,
}: {
  area: string;
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
}) {
  return (
    <polygon
      className="hit"
      data-area={area}
      points={pts(
        [x, y, h],
        [x + w, y, h],
        [x + w, y, 0],
        [x + w, y + d, 0],
        [x, y + d, 0],
        [x, y + d, h]
      )}
    />
  );
}

export function OfficeScene() {
  return (
    <svg
      viewBox="-404 -172 900 712"
      className="block h-auto w-full overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      {/* Base plate */}
      <polygon
        points={pts(
          [0.3, Y + 0.3, -0.5],
          [X + 0.4, Y + 0.3, -0.5],
          [X + 0.4, 0.3, -0.5],
          [0.3, 0.3, -0.5]
        )}
        fill="#050c18"
        opacity={0.55}
        style={{ filter: "blur(18px)" }}
      />
      <Box
        x={-T}
        y={-T}
        z={-0.2}
        w={X + T}
        d={Y + T}
        h={0.2}
        t={["#f6f9fd", "#d3dfed", "#b5c5da"]}
      />
      <Top x={0} y={0} z={0}>
        {Array.from({ length: 8 }, (_, i) => (
          <line
            key={i}
            x1={i + 1}
            x2={i + 1}
            y1={0}
            y2={Y}
            stroke="#e4ecf6"
            strokeWidth={0.015}
          />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line
            key={i}
            x1={0}
            x2={X}
            y1={i + 1}
            y2={i + 1}
            stroke="#e4ecf6"
            strokeWidth={0.015}
          />
        ))}
      </Top>

      <Zone area="meeting" x={0.02} y={0.02} w={4.86} d={3.36} />
      <Zone area="network" x={5.95} y={0.02} w={2.83} d={2.66} />
      <Zone area="computers" x={0.45} y={3.95} w={4.1} d={2.3} />
      <Zone area="printing" x={5.95} y={3.65} w={1.55} d={1.5} />

      {/* Back walls */}
      <Box x={-T} y={-T} w={X + T} d={T} h={H} t={cut} />
      <Box x={-T} y={-T} w={T} d={Y + T} h={H} t={cut} />
      {/* Windows in the left wall */}
      <FaceX x={0} y={6.75} z={H - 0.35}>
        <rect width={2.95} height={1.45} fill="#c9dffa" />
        <path
          d="M0 1.05Q.6 .7 1.05 .92T2.1 .72T2.95 .88V1.45H0Z"
          fill="#a9c8ee"
        />
        <path d="M0 1.25Q.8 .98 1.5 1.18T2.95 1.12V1.45H0Z" fill="#8db3e2" />
        <path
          d="M.35 0h.5L.1 1.45H0V.7ZM1.5 0h.22L.97 1.45H.75Z"
          fill="#fff"
          opacity={0.4}
        />
        <path
          d="M0 0H2.95V1.45H0ZM.983 0V1.45M1.966 0V1.45"
          fill="none"
          stroke="#fff"
          strokeWidth={0.07}
        />
        <rect x={-0.05} y={1.45} width={3.05} height={0.07} fill="#fff" />
      </FaceX>
      {/* Contact shade where the walls meet the floor */}
      <polygon
        points={pts(
          [0, 0, 0],
          [X, 0, 0],
          [X, 0.35, 0],
          [0.35, 0.35, 0],
          [0.35, Y, 0],
          [0, Y, 0]
        )}
        fill="#6f8db5"
        opacity={0.13}
      />

      {/* Meeting room */}
      <FaceX x={0} y={3.1} z={2.05}>
        <rect
          x={0.25}
          width={1.7}
          height={1.05}
          rx={0.02}
          fill="#fff"
          stroke="#b9c8db"
          strokeWidth={0.035}
        />
        <path
          d="M.45 .3H1.0M.45 .45H.85M.45 .6H.95"
          stroke="#9db4d2"
          strokeWidth={0.035}
        />
        <path
          d="M1.15 .75L1.3 .5L1.45 .6L1.72 .28"
          fill="none"
          stroke="#1970e3"
          strokeWidth={0.04}
        />
      </FaceX>
      <At p={[1.35, 0, 0.98]}>
        <WallDisplay w={2.35} h={1.28} />
      </At>
      <At p={[2.05, 0, 0.74]}>
        <ConferenceBar w={0.95} />
      </At>
      <At p={[1.12, 1.12, 0]}>
        <SideChair back="left" />
      </At>
      <At p={[1.12, 1.95, 0]}>
        <SideChair back="left" />
      </At>
      <Shadow x={1.75} y={1.0} w={1.5} d={1.75} />
      <Box x={2.1} y={1.6} w={0.8} d={0.6} h={0.68} t={tone.shell} />
      <Box x={1.7} y={1.0} z={0.68} w={1.6} d={1.8} h={0.06} t={tone.birch} />
      <At p={[1.85, 1.95, 0.74]} s={0.72}>
        <Laptop />
      </At>
      <Box
        x={2.65}
        y={1.45}
        z={0.74}
        w={0.24}
        d={0.24}
        h={0.04}
        t={tone.dark}
      />
      <At p={[3.45, 1.12, 0]}>
        <SideChair back="right" />
      </At>
      <At p={[3.45, 1.95, 0]}>
        <SideChair back="right" />
      </At>
      <Glass a={[4.9, 3.4, 0]} b={[4.9, 0, 0]} h={2.1} mullions={[0.5]} />
      <Glass
        a={[0, 3.4, 0]}
        b={[4.9, 3.4, 0]}
        h={2.1}
        mullions={[0.36, 0.58]}
      />
      <FaceY x={0} y={3.4} z={1.12}>
        <rect x={2.68} width={0.035} height={0.3} rx={0.015} fill="#33435a" />
      </FaceY>

      {/* Equipment room */}
      <Box x={5.8} y={0} w={T} d={2.7} h={2.1} t={cut} />
      <Cable
        area="meeting"
        d={path(
          [6.6, 0.45, 2.02],
          [
            [6.6, 0.2, 2.75],
            [5.3, 0.1, 2.75],
            [4.5, 0.08, 2.1],
          ],
          [
            [4.25, 0.08, 1.9],
            [4.0, 0.08, 1.75],
            [3.7, 0.08, 1.7],
          ]
        )}
      />
      <At p={[6.2, 0.12, 0]}>
        <Rack h={2} />
      </At>
      <At p={[7.4, 0.14, 0]}>
        <Cabinet w={1.18} d={0.72} h={0.82} />
      </At>
      <At p={[7.5, 0.24, 0.82]}>
        <Firewall w={0.98} d={0.54} h={0.24} />
      </At>
      <path
        d={path(
          [7.62, 0.78, 0.9],
          [
            [7.62, 1.15, 0.5],
            [7.2, 1.0, 0.7],
            [7.06, 0.7, 1.1],
          ]
        )}
        fill="none"
        stroke="#1970e3"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <Box x={5.8} y={2.7} w={1.05} d={T} h={0.5} t={cut} />

      {/* The cable on the floor, sweeping like the line in the logo */}
      <Cable
        area="printing"
        d={path(
          [6.15, 5.75, 0],
          [
            [6.75, 5.4, 0],
            [6.8, 5.1, 0],
            [6.75, 4.7, 0.12],
          ]
        )}
      />
      <Cable
        area="computers"
        d={path(
          [1.35, 4.9, 0],
          [
            [1.0, 6.5, 0],
            [2.6, 7.0, 0],
            [4.3, 6.55, 0],
          ],
          [
            [5.0, 6.36, 0],
            [5.6, 6.1, 0],
            [6.15, 5.75, 0],
          ]
        )}
      />
      <Cable
        area="network"
        d={path(
          [6.15, 5.75, 0],
          [
            [7.9, 4.75, 0],
            [8.1, 3.9, 0],
            [7.6, 3.0, 0],
          ],
          [
            [7.2, 2.28, 0],
            [6.65, 1.9, 0],
            [6.62, 0.97, 0.1],
          ]
        )}
      />
      <Box x={7.95} y={2.7} w={X - 7.95} d={T} h={0.5} t={cut} />

      {/* Open office */}
      <At p={[6.2, 3.85, 0]}>
        <Multifunction />
      </At>
      <At p={[0.4, 3.75, 0]}>
        <Plant />
      </At>
      <At p={[0.65, 4.2, 0]}>
        <Desk w={1.85} />
      </At>
      <At p={[0.85, 4.42, 0.77]}>
        <Monitor w={1.08} h={0.64} />
      </At>
      <At p={[1.0, 4.82, 0.77]}>
        <Keyboard w={0.56} d={0.19} />
      </At>
      <At p={[1.66, 4.88, 0.77]}>
        <Mouse />
      </At>
      <Box x={2.14} y={4.4} z={0.77} w={0.18} d={0.3} h={0.42} t={tone.dark} />
      <At p={[2.55, 4.2, 0]}>
        <Desk w={1.85} />
      </At>
      <At p={[2.75, 4.62, 0.77]} s={1.18}>
        <Laptop />
      </At>
      <Box
        x={3.85}
        y={4.45}
        z={0.77}
        w={0.32}
        d={0.42}
        h={0.05}
        t={tone.blue}
      />
      <Box
        x={3.87}
        y={4.47}
        z={0.82}
        w={0.29}
        d={0.38}
        h={0.03}
        t={tone.white}
      />
      <At p={[1.15, 5.55, 0]}>
        <Chair />
      </At>
      <At p={[3.05, 5.55, 0]}>
        <Chair />
      </At>
      <At p={[8.35, 6.35, 0]}>
        <Plant />
      </At>

      {/* Leader lines out to the labels, which take over from tablet size up */}
      <g
        className="max-sm:hidden"
        fill="none"
        stroke="#7f97b8"
        strokeWidth={1.4}
      >
        <path d="M-380 -122H20L72 -92" />
        <path d="M420 -60V40L352 92" />
        <path d="M-320 420L-268 304" />
        <path d="M330 440L190 330" />
      </g>

      {/* Pointer targets over each area */}
      <Hit area="meeting" x={0} y={0} w={4.9} d={3.4} h={2.1} />
      <Hit area="network" x={5.95} y={0} w={2.85} d={2.8} h={2} />
      <Hit area="computers" x={0.45} y={3.95} w={4.1} d={2.3} h={1.4} />
      <Hit area="printing" x={5.95} y={3.65} w={1.55} d={1.5} h={1.2} />
    </svg>
  );
}
