import type { ReactNode } from "react";
import {
  At,
  Box,
  FaceX,
  FaceY,
  Plane,
  Shadow,
  Top,
  path,
  tone,
  type V3,
} from "./iso";
import {
  ConferenceBar,
  Desk,
  Firewall,
  Keyboard,
  Laptop,
  Monitor,
  Mouse,
  Multifunction,
  Rack,
  Scanner,
  SmallPrinter,
  Tower,
  WallDisplay,
} from "./equipment";
import type { SolutionSlug } from "@/data/site";

/** Frames a drawing: `box` is its extent (x, y, width, height), then margin. */
function Frame({
  box: [x, y, w, h],
  ratio = 0.6,
  margin = 1.16,
  children,
}: {
  box: readonly [number, number, number, number];
  ratio?: number;
  margin?: number;
  children: ReactNode;
}) {
  const W = Math.max(w, h / ratio) * margin;
  const H = W * ratio;
  return (
    <svg
      viewBox={[x + w / 2 - W / 2, y + h / 2 - H / 2, W, H]
        .map((n) => n.toFixed(1))
        .join(" ")}
      className="block h-full w-full overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function Lead({ d, width = 3 }: { d: string; width?: number }) {
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke="#0b2a57"
        strokeOpacity={0.14}
        strokeWidth={width + 1}
        transform="translate(1.5 4)"
      />
      <path
        d={d}
        fill="none"
        stroke="#1970e3"
        strokeWidth={width}
        strokeLinecap="round"
      />
    </>
  );
}

export function ComputersDetail() {
  return (
    <Frame box={[-94, -59, 272, 209]}>
      <Shadow x={-0.2} y={0.05} w={3.4} d={1.5} o={0.16} blur={10} />
      <Box x={-0.2} y={0} z={0} w={3.4} d={1.5} h={0.09} t={tone.birch} />
      <At p={[0.1, 0.3, 0.09]}>
        <Monitor w={1.42} h={0.86} />
      </At>
      <At p={[0.2, 0.86, 0.09]}>
        <Keyboard w={0.82} d={0.27} />
      </At>
      <At p={[1.14, 0.96, 0.09]} s={1.4}>
        <Mouse />
      </At>
      <At p={[1.66, 0.18, 0.09]} s={1.4}>
        <Tower />
      </At>
      <Shadow x={2.12} y={0.72} z={0.09} w={0.95} d={0.6} o={0.25} blur={4} />
      <At p={[2.12, 0.68, 0.09]} s={1.42}>
        <Laptop />
      </At>
    </Frame>
  );
}

export function ServersDetail() {
  return (
    <Frame box={[-47, -128, 197, 250]}>
      <At p={[0, 0, 0]}>
        <Rack h={2} />
      </At>
      {/* Tower server */}
      <Shadow x={1.35} y={0.05} w={0.5} d={0.85} o={0.26} blur={7} />
      <Box x={1.35} y={0.05} w={0.48} d={0.85} h={0.98} t={tone.dark} />
      <FaceY x={1.35} y={0.9} z={0.98}>
        <rect
          x={0.04}
          y={0.04}
          width={0.4}
          height={0.9}
          rx={0.015}
          fill="#0b182c"
        />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} transform={`translate(.075 ${0.09 + i * 0.105})`}>
            <rect width={0.33} height={0.085} rx={0.008} fill="#3d5170" />
            <circle cx={0.28} cy={0.043} r={0.013} fill="#6fb0ff" />
          </g>
        ))}
        <circle cx={0.24} cy={0.83} r={0.035} fill="#1970e3" />
      </FaceY>
      {/* Desktop storage unit */}
      <Shadow x={2.2} y={0.25} w={0.75} d={0.6} o={0.26} blur={6} />
      <Box x={2.2} y={0.25} w={0.75} d={0.6} h={0.56} t={tone.white} />
      <FaceY x={2.2} y={0.85} z={0.56}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${0.05 + i * 0.165} .06)`}>
            <rect width={0.15} height={0.37} rx={0.012} fill="#22314a" />
            <rect
              x={0.03}
              y={0.27}
              width={0.09}
              height={0.03}
              rx={0.01}
              fill="#5f7391"
            />
            <circle cx={0.075} cy={0.06} r={0.016} fill="#6fb0ff" />
          </g>
        ))}
        <rect
          x={0.05}
          y={0.47}
          width={0.645}
          height={0.03}
          rx={0.012}
          fill="#1970e3"
        />
      </FaceY>
    </Frame>
  );
}

/** An RJ45 plug lying on the floor, pointing along +y. */
function Plug({ p, s = 1 }: { p: V3; s?: number }) {
  return (
    <At p={p} s={s}>
      <Shadow x={0} y={0} w={0.3} d={0.5} o={0.25} blur={4} />
      <Box x={0.03} y={-0.32} w={0.24} d={0.34} h={0.17} t={tone.blue} />
      <Box w={0.3} d={0.46} h={0.21} t={["#eef5fe", "#cfe0f6", "#aecaed"]} />
      <Top x={0} y={0} z={0.215}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect
            key={i}
            x={0.03 + i * 0.031}
            y={0.27}
            width={0.016}
            height={0.17}
            fill="#d9a441"
          />
        ))}
        <rect
          x={0.09}
          y={0}
          width={0.12}
          height={0.22}
          fill="#fff"
          opacity={0.8}
        />
      </Top>
    </At>
  );
}

export function NetworkingDetail() {
  const ports = Array.from({ length: 12 }, (_, i) => i);
  return (
    <Frame box={[-75, -45, 312, 191]}>
      {/* Fibre patch tray, under the switch */}
      <Shadow x={0} y={0} w={2.7} d={1} o={0.26} blur={9} />
      <Box w={2.7} d={1} h={0.3} t={tone.white} />
      <FaceY x={0} y={1} z={0.3}>
        {ports.slice(0, 9).map((i) => (
          <g key={i} transform={`translate(${0.14 + i * 0.275} .09)`}>
            <rect width={0.2} height={0.13} rx={0.01} fill="#1970e3" />
            <rect
              x={0.025}
              y={0.03}
              width={0.065}
              height={0.07}
              fill="#0b2a57"
            />
            <rect
              x={0.11}
              y={0.03}
              width={0.065}
              height={0.07}
              fill="#0b2a57"
            />
          </g>
        ))}
      </FaceY>
      {/* Switch */}
      <Box x={0} y={0} z={0.34} w={2.7} d={1} h={0.36} t={tone.dark} />
      <FaceY x={0} y={1} z={0.7}>
        <rect
          x={0.05}
          y={0.04}
          width={0.28}
          height={0.28}
          rx={0.01}
          fill="#0b182c"
        />
        <circle cx={0.13} cy={0.11} r={0.022} fill="#a7f0bf" />
        <circle cx={0.13} cy={0.19} r={0.022} fill="#6fb0ff" />
        {ports.map((i) =>
          [0, 1].map((j) => (
            <g
              key={`${i}${j}`}
              transform={`translate(${0.4 + i * 0.185} ${0.045 + j * 0.145})`}
            >
              <rect width={0.15} height={0.12} rx={0.008} fill="#a9bad0" />
              <path
                d="M.02 .025H.13V.075H.105V.1H.045V.075H.02Z"
                fill="#0b182c"
              />
            </g>
          ))
        )}
      </FaceY>
      <Lead
        width={5}
        d={path(
          [0.5, 1, 0.45],
          [
            [0.5, 1.5, 0.5],
            [0.3, 1.9, 0],
            [0.75, 2.0, 0.03],
          ],
          [
            [1.1, 2.06, 0.03],
            [1.25, 1.9, 0.05],
            [1.25, 1.75, 0.09],
          ]
        )}
      />
      <Lead
        width={5}
        d={path(
          [1.24, 1, 0.45],
          [
            [1.24, 1.4, 0.5],
            [1.7, 1.5, 0],
            [1.95, 1.35, 0.03],
          ],
          [
            [2.2, 1.2, 0.04],
            [2.3, 1.3, 0.08],
            [2.3, 1.45, 0.09],
          ]
        )}
      />
      <Lead
        width={2.4}
        d={path(
          [2.3, 1, 0.14],
          [
            [2.3, 1.5, 0.1],
            [3.1, 1.3, 0],
            [3.3, 0.6, 0.02],
          ],
          [
            [3.4, 0.2, 0.02],
            [3.3, -0.3, 0.02],
            [3.2, -0.9, 0.02],
          ]
        )}
      />
      <Lead
        width={2.4}
        d={path(
          [2.02, 1, 0.14],
          [
            [2.02, 1.6, 0.1],
            [3.25, 1.5, 0],
            [3.45, 0.6, 0.02],
          ],
          [
            [3.55, 0.2, 0.02],
            [3.45, -0.3, 0.02],
            [3.35, -0.9, 0.02],
          ]
        )}
      />
      <Plug p={[1.1, 1.95, 0]} />
      <Plug p={[2.15, 1.65, 0]} />
    </Frame>
  );
}

export function SecurityDetail() {
  return (
    <Frame box={[-140, -48, 351, 208]}>
      {/* What arrives from outside, checked at the firewall, then on to devices. */}
      <path
        d={path(
          [-1.9, 0.4, 0],
          [
            [-1.2, 0.4, 0],
            [-0.7, 0.5, 0],
            [-0.2, 0.5, 0.12],
          ]
        )}
        fill="none"
        stroke="#8fa1b8"
        strokeWidth={4}
        strokeDasharray="2 9"
        strokeLinecap="round"
      />
      <Lead
        width={4}
        d={path(
          [1.5, 0.5, 0.1],
          [
            [2.0, 0.5, 0],
            [2.1, 0.2, 0],
            [2.6, 0.2, 0.05],
          ]
        )}
      />
      <Lead
        width={4}
        d={path(
          [0.9, 1.0, 0.1],
          [
            [0.9, 1.5, 0],
            [1.9, 1.7, 0],
            [1.75, 2.35, 0.05],
          ]
        )}
      />
      <Shadow x={-0.3} y={0} w={1.95} d={1} o={0.28} blur={9} />
      <At p={[-0.3, 0, 0.05]}>
        <Firewall w={1.95} d={1} h={0.4} />
      </At>
      {[
        [2.4, -0.15],
        [0.85, 2.2],
      ].map(([x, y]) => (
        <g key={x}>
          <Shadow x={x} y={y} w={1} d={0.66} o={0.22} blur={6} />
          <At p={[x, y, 0]} s={1.55}>
            <Laptop />
            <Plane o={[0.32, -0.065, 0.255]} u={[1, 0, 0]} v={[0, 0.335, -1]}>
              <circle r={0.155} fill="#fff" />
              <path
                d="M0 -.115L.09 -.08V0Q.09 .075 0 .12Q-.09 .075 -.09 0V-.08Z"
                fill="#1970e3"
              />
              <path
                d="M-.042 .002L-.01 .036L.046 -.036"
                fill="none"
                stroke="#fff"
                strokeWidth={0.024}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Plane>
          </At>
        </g>
      ))}
    </Frame>
  );
}

export function PrintingDetail() {
  return (
    <Frame box={[-53, -79, 219, 209]}>
      <At p={[0, 0, 0]} s={1.12}>
        <Multifunction />
      </At>
      <At p={[1.35, 0.1, 0]} s={0.9}>
        <Desk w={1.95} d={1.05} />
      </At>
      <At p={[1.45, 0.28, 0.7]} s={1.12}>
        <SmallPrinter />
      </At>
      <At p={[2.33, 0.28, 0.7]} s={1.1}>
        <Scanner />
      </At>
    </Frame>
  );
}

export function MeetingDetail() {
  return (
    <Frame box={[-94, -143, 363, 349]}>
      {/* Video wall, three by two */}
      <Shadow x={0} y={0} w={2.9} d={0.4} o={0.2} blur={9} />
      <Box x={0.1} y={0.05} w={2.7} d={0.14} h={0.55} t={tone.shell} />
      <Box x={0} y={0} z={0.55} w={2.9} d={0.14} h={1.68} t={tone.ink} />
      <FaceY x={0} y={0.14} z={2.23}>
        <rect x={0.03} y={0.03} width={2.84} height={1.62} fill="#1970e3" />
        <path d="M.03 1.15Q.9 .35 2.87 .5V.03H.03Z" fill="#4a90ee" />
        <path d="M.03 1.45Q1.1 .5 2.87 .42V.56Q1.2 .66 .03 1.45Z" fill="#fff" />
        <path
          d="M.98 0V1.68M1.93 0V1.68M0 .84H2.9"
          stroke="#0b182c"
          strokeWidth={0.022}
        />
      </FaceY>
      {/* Interactive panel on a stand */}
      <At p={[0.35, 0, 0]}>
        <Shadow x={3.35} y={0.1} w={1.5} d={0.6} o={0.22} blur={8} />
        <Box x={3.55} y={0.2} w={1.1} d={0.5} h={0.06} t={tone.steel} />
        <Box
          x={3.85}
          y={0.4}
          z={0.06}
          w={0.08}
          d={0.06}
          h={0.9}
          t={tone.steel}
        />
        <Box
          x={4.3}
          y={0.4}
          z={0.06}
          w={0.08}
          d={0.06}
          h={0.9}
          t={tone.steel}
        />
        <Box
          x={3.3}
          y={0.46}
          z={0.82}
          w={1.65}
          d={0.09}
          h={1.05}
          t={tone.ink}
        />
        <FaceY x={3.3} y={0.55} z={1.87}>
          <rect x={0.04} y={0.04} width={1.57} height={0.95} fill="#fff" />
          <path
            d="M.2 .3H.65M.2 .42H.55M.2 .54H.6"
            stroke="#9db4d2"
            strokeWidth={0.035}
            strokeLinecap="round"
          />
          <path
            d="M.85 .75Q.95 .3 1.12 .52T1.42 .25"
            fill="none"
            stroke="#1970e3"
            strokeWidth={0.04}
            strokeLinecap="round"
          />
          <circle
            cx={1.12}
            cy={0.52}
            r={0.13}
            fill="none"
            stroke="#33435a"
            strokeWidth={0.022}
          />
        </FaceY>
      </At>
      {/* Table with a conference camera and microphone */}
      <Shadow x={0.75} y={1.45} w={2.3} d={0.95} o={0.2} blur={9} />
      <Box x={1.2} y={1.7} w={1.4} d={0.4} h={0.5} t={tone.shell} />
      <Box x={0.7} y={1.4} z={0.5} w={2.4} d={1} h={0.07} t={tone.birch} />
      <At p={[1.0, 1.55, 0.57]} s={1.15}>
        <ConferenceBar w={0.9} />
      </At>
      <Shadow x={2.3} y={1.75} z={0.57} w={0.3} d={0.3} o={0.25} blur={3} />
      <Box x={2.3} y={1.75} z={0.57} w={0.3} d={0.3} h={0.05} t={tone.dark} />
      <Lead
        width={2.4}
        d={path(
          [2.03, 1.62, 0.6],
          [
            [2.2, 1.6, 0.57],
            [2.1, 1.9, 0.57],
            [2.3, 1.9, 0.59],
          ]
        )}
      />
      {/* Projector */}
      <Shadow x={3.6} y={1.55} w={0.75} d={0.6} o={0.26} blur={6} />
      <Box x={3.6} y={1.55} z={0.04} w={0.78} d={0.6} h={0.27} t={tone.white} />
      <FaceY x={3.6} y={2.15} z={0.31}>
        <circle cx={0.24} cy={0.135} r={0.115} fill="#33435a" />
        <circle cx={0.24} cy={0.135} r={0.082} fill="#1970e3" />
        <circle cx={0.215} cy={0.11} r={0.026} fill="#fff" />
        <path
          d="M.46 .08H.7M.46 .135H.7M.46 .19H.7"
          stroke="#a9bad0"
          strokeWidth={0.022}
        />
      </FaceY>
      <FaceX x={4.38} y={2.15} z={0.31}>
        <path
          d="M.12 .08H.48M.12 .135H.48M.12 .19H.48"
          stroke="#9fb0c6"
          strokeWidth={0.022}
        />
      </FaceX>
    </Frame>
  );
}

export const solutionArt: Record<SolutionSlug, ReactNode> = {
  "laptops-desktops": <ComputersDetail />,
  "servers-storage": <ServersDetail />,
  "networking-fibre": <NetworkingDetail />,
  cybersecurity: <SecurityDetail />,
  "printing-scanning": <PrintingDetail />,
  "meeting-rooms": <MeetingDetail />,
};

/* Single pieces for the 25-person office example. */
const piece = (
  box: readonly [number, number, number, number],
  node: ReactNode,
  margin = 1.04
) => (
  <Frame box={box} ratio={0.72} margin={margin}>
    {node}
  </Frame>
);
export const setupArt = {
  firewall: piece(
    [-28, -11, 79, 56],
    <>
      <Shadow x={0} y={0} w={0.92} d={0.5} />
      <Firewall />
    </>,
    1.3
  ),
  cabling: piece([-47, -77, 95, 132], <Rack h={1.2} />),
  laptops: piece(
    [-66, -33, 159, 119],
    <>
      {[
        [0, 0],
        [0.86, 0],
        [0, 0.78],
        [0.86, 0.78],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <Shadow x={x} y={y} w={0.64} d={0.42} blur={4} />
          <At p={[x, y, 0]}>
            <Laptop />
          </At>
        </g>
      ))}
    </>
  ),
  printer: piece([-47, -70, 103, 128], <Multifunction />),
  meeting: piece(
    [-22, -118, 146, 198],
    <>
      <Shadow x={0} y={0} w={2.2} d={0.4} o={0.18} blur={8} />
      <Box x={0.1} y={0} w={2.1} d={0.4} h={0.42} t={tone.birch} />
      <At p={[0, 0.05, 0.62]}>
        <WallDisplay w={2.3} h={1.25} />
      </At>
      <At p={[0.7, 0.15, 0.42]}>
        <ConferenceBar />
      </At>
    </>
  ),
};
