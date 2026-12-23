import {
  Box,
  Can,
  FaceX,
  FaceY,
  Plane,
  Shadow,
  Top,
  pts,
  tone,
  type Tone,
} from "./iso";

/* Every piece is drawn at the origin, in metres. Place it with <At>. */

const rows = (n: number) => Array.from({ length: n }, (_, i) => i);

/** A calm spreadsheet-and-chart desktop, used on most screens. */
function WorkScreen({ w, h }: { w: number; h: number }) {
  return (
    <>
      <rect width={w} height={h} rx={0.015} fill="#f7faff" />
      <rect width={w} height={h * 0.13} rx={0.015} className="screen-accent" />
      <rect y={h * 0.13} width={w * 0.2} height={h * 0.87} fill="#e3edfb" />
      {rows(4).map((i) => (
        <rect
          key={i}
          x={w * 0.04}
          y={h * (0.24 + i * 0.13)}
          width={w * (i % 2 ? 0.09 : 0.12)}
          height={h * 0.045}
          fill="#9db9de"
        />
      ))}
      {[0.3, 0.46, 0.38, 0.62, 0.54].map((v, i) => (
        <rect
          key={i}
          x={w * (0.27 + i * 0.075)}
          y={h * (0.88 - v)}
          width={w * 0.05}
          height={h * v}
          className={i === 3 ? "screen-accent" : undefined}
          fill="#b9d3f7"
        />
      ))}
      {rows(5).map((i) => (
        <rect
          key={i}
          x={w * 0.7}
          y={h * (0.26 + i * 0.13)}
          width={w * (i % 2 ? 0.16 : 0.23)}
          height={h * 0.05}
          fill="#c6d3e4"
        />
      ))}
    </>
  );
}

export function Monitor({ w = 0.98, h = 0.58 }: { w?: number; h?: number }) {
  return (
    <>
      <Box x={w / 2 - 0.17} y={-0.1} w={0.34} d={0.24} h={0.02} t={tone.dark} />
      <Box x={w / 2 - 0.05} y={0} w={0.1} d={0.05} h={0.2} t={tone.dark} />
      <Box z={0.17} w={w} d={0.05} h={h} t={tone.ink} />
      <FaceY x={0.025} y={0.05} z={0.17 + h - 0.025}>
        <WorkScreen w={w - 0.05} h={h - 0.065} />
      </FaceY>
    </>
  );
}

export function Keyboard({ w = 0.5, d = 0.17 }: { w?: number; d?: number }) {
  return (
    <>
      <Box w={w} d={d} h={0.018} t={tone.white} />
      <Top x={0} y={0} z={0.018}>
        {rows(4).map((i) => (
          <line
            key={i}
            x1={0.025}
            x2={w - 0.025}
            y1={(d / 4) * (i + 0.5)}
            y2={(d / 4) * (i + 0.5)}
            stroke="#b9c7d9"
            strokeWidth={d * 0.15}
            strokeDasharray="0.03 0.008"
          />
        ))}
      </Top>
    </>
  );
}

export function Mouse() {
  return (
    <>
      <Can x={0.04} y={0.04} rad={0.035} h={0.02} t={tone.white} />
    </>
  );
}

export function Laptop({ w = 0.64 }: { w?: number }) {
  const d = 0.42;
  return (
    <>
      <Box w={w} d={d} h={0.022} t={tone.steel} />
      <Top x={0} y={0} z={0.022}>
        <rect
          x={0.04}
          y={0.05}
          width={w - 0.08}
          height={0.19}
          rx={0.01}
          fill="#24344c"
        />
        {rows(4).map((i) => (
          <line
            key={i}
            x1={0.055}
            x2={w - 0.055}
            y1={0.078 + i * 0.044}
            y2={0.078 + i * 0.044}
            stroke="#5b6d87"
            strokeWidth={0.03}
            strokeDasharray="0.034 0.008"
          />
        ))}
        <rect
          x={w / 2 - 0.09}
          y={0.27}
          width={0.18}
          height={0.11}
          rx={0.01}
          fill="#cfdae7"
        />
      </Top>
      {/* Lid, leaning back from the hinge. */}
      <polygon
        points={pts(
          [w, 0, 0.022],
          [w, -0.14, 0.44],
          [w, -0.165, 0.435],
          [w, -0.02, 0.01]
        )}
        fill="#8fa1b8"
      />
      <Plane o={[0, -0.14, 0.44]} u={[1, 0, 0]} v={[0, 0.335, -1]}>
        <rect width={w} height={0.418} rx={0.018} fill="#142136" />
        <g transform="translate(.02 .02)">
          <WorkScreen w={w - 0.04} h={0.37} />
        </g>
      </Plane>
    </>
  );
}

export function Tower() {
  return (
    <>
      <Shadow x={0} y={0} w={0.24} d={0.5} />
      <Box w={0.24} d={0.52} h={0.54} t={tone.dark} />
      <FaceY x={0} y={0.52} z={0.54}>
        <rect
          x={0.03}
          y={0.03}
          width={0.18}
          height={0.48}
          rx={0.01}
          fill="#0e1a2c"
        />
        {rows(9).map((i) => (
          <line
            key={i}
            x1={0.05}
            x2={0.19}
            y1={0.2 + i * 0.032}
            y2={0.2 + i * 0.032}
            stroke="#35486a"
            strokeWidth={0.012}
          />
        ))}
        <circle cx={0.12} cy={0.09} r={0.022} className="led" />
        <rect x={0.06} y={0.135} width={0.12} height={0.02} fill="#4c607f" />
      </FaceY>
    </>
  );
}

export function Desk({ w = 1.8, d = 0.95 }: { w?: number; d?: number }) {
  const h = 0.72;
  return (
    <>
      <Shadow x={0} y={0} w={w} d={d} o={0.2} blur={7} />
      <Box x={0.05} y={0.05} w={0.05} d={d - 0.1} h={h} t={tone.white} />
      <Box
        x={0.1}
        y={0.08}
        z={0.3}
        w={w - 0.2}
        d={0.03}
        h={0.4}
        t={tone.shell}
      />
      <Box x={w - 0.1} y={0.05} w={0.05} d={d - 0.1} h={h} t={tone.white} />
      <Box z={h} w={w} d={d} h={0.05} t={tone.birch} />
    </>
  );
}

export function Chair({ t = tone.dark }: { t?: Tone }) {
  return (
    <>
      <Shadow x={0} y={0} w={0.44} d={0.44} o={0.2} blur={4} />
      <Can x={0.24} y={0.24} rad={0.2} h={0.035} t={tone.steel} />
      <Can x={0.24} y={0.24} z={0.03} rad={0.03} h={0.36} t={tone.steel} />
      <Box z={0.38} w={0.48} d={0.46} h={0.08} t={t} />
      <Box x={0.04} y={0.42} z={0.5} w={0.4} d={0.05} h={0.36} t={t} />
    </>
  );
}

/** Meeting chair whose back sits on the -x or +x side. */
export function SideChair({ back }: { back: "left" | "right" }) {
  const t: Tone = ["#f4f8fd", "#d7e2f0", "#b7c8dd"];
  const rest = (
    <Box
      x={back === "left" ? 0 : 0.37}
      y={0.03}
      z={0.42}
      w={0.05}
      d={0.36}
      h={0.36}
      t={t}
    />
  );
  return (
    <>
      <Can x={0.21} y={0.21} rad={0.14} h={0.03} t={tone.steel} />
      <Can x={0.21} y={0.21} z={0.02} rad={0.025} h={0.34} t={tone.steel} />
      {back === "left" && rest}
      <Box z={0.36} w={0.42} d={0.42} h={0.07} t={t} />
      {back === "right" && rest}
    </>
  );
}

/** Floor-standing multifunction printer: paper trays, output bay, scanner lid. */
export function Multifunction() {
  return (
    <>
      <Shadow x={0} y={0} w={1} d={0.85} o={0.26} blur={7} />
      <Box x={0.03} y={0.03} w={0.94} d={0.79} h={0.05} t={tone.dark} />
      <Box z={0.05} w={1} d={0.85} h={0.6} t={tone.white} />
      <FaceY x={0} y={0.85} z={0.65}>
        {rows(3).map((i) => (
          <g key={i} transform={`translate(0 ${0.03 + i * 0.19})`}>
            <rect
              x={0.04}
              width={0.92}
              height={0.165}
              rx={0.015}
              fill="#f9fbfe"
              stroke="#c4d1e2"
              strokeWidth={0.008}
            />
            <rect
              x={0.36}
              y={0.03}
              width={0.28}
              height={0.035}
              rx={0.015}
              fill="#a9bad0"
            />
          </g>
        ))}
      </FaceY>
      {/* Output bay. */}
      <Box z={0.65} w={0.2} d={0.85} h={0.24} t={tone.white} />
      <Box
        x={0.2}
        z={0.65}
        w={0.8}
        d={0.14}
        h={0.24}
        t={["#2b3a50", "#2b3a50", "#1b2940"]}
      />
      <Top x={0.2} y={0.14} z={0.655}>
        <rect width={0.8} height={0.71} fill="#53657e" />
        <rect x={0.14} y={0.06} width={0.42} height={0.58} fill="#fff" />
        {rows(6).map((i) => (
          <rect
            key={i}
            x={0.19}
            y={0.2 + i * 0.06}
            width={i % 3 === 2 ? 0.2 : 0.32}
            height={0.02}
            fill="#9fb4cf"
          />
        ))}
      </Top>
      {/* Scanner and document feeder. */}
      <Box z={0.89} w={1} d={0.85} h={0.13} t={tone.white} />
      <FaceY x={0} y={0.85} z={1.02}>
        <rect y={0.055} width={1} height={0.018} className="object-accent" />
      </FaceY>
      <Box
        x={0.04}
        y={0.04}
        z={1.02}
        w={0.9}
        d={0.62}
        h={0.09}
        t={tone.shell}
      />
      <Box
        x={0.08}
        y={0.08}
        z={1.11}
        w={0.4}
        d={0.52}
        h={0.07}
        t={tone.white}
      />
      <Plane o={[0.5, 0.12, 1.12]} u={[0.95, 0, 0.32]} v={[0, 1, 0]}>
        <rect
          width={0.44}
          height={0.42}
          rx={0.01}
          fill="#dfe8f3"
          stroke="#b9c8db"
          strokeWidth={0.008}
        />
        <rect x={0.02} y={0.04} width={0.34} height={0.34} fill="#fff" />
      </Plane>
      {/* Tilted control panel. */}
      <Plane o={[0.52, 0.8, 1.13]} u={[1, 0, 0]} v={[0, 0.55, -0.6]}>
        <rect width={0.46} height={0.24} rx={0.02} fill="#142136" />
        <rect
          x={0.03}
          y={0.03}
          width={0.3}
          height={0.18}
          rx={0.008}
          className="screen-accent"
        />
        {rows(2).map((j) =>
          rows(3).map((i) => (
            <rect
              key={`${i}${j}`}
              x={0.055 + i * 0.09}
              y={0.052 + j * 0.075}
              width={0.065}
              height={0.055}
              rx={0.006}
              fill="#fff"
              opacity={0.85}
            />
          ))
        )}
        <circle cx={0.395} cy={0.12} r={0.028} fill="#8fd0a4" />
      </Plane>
    </>
  );
}

/** Desktop A4 printer. */
export function SmallPrinter() {
  return (
    <>
      <Shadow x={0} y={0} w={0.62} d={0.5} o={0.24} blur={5} />
      <Box w={0.62} d={0.5} h={0.24} t={tone.dark} />
      <Plane o={[0.1, 0.02, 0.5]} u={[1, 0, 0]} v={[0, 0.3, -1]}>
        <rect
          width={0.42}
          height={0.28}
          rx={0.01}
          fill="#fff"
          stroke="#c4d1e2"
          strokeWidth={0.006}
        />
      </Plane>
      <Box y={0.12} z={0.24} w={0.62} d={0.38} h={0.05} t={tone.dark} />
      <FaceY x={0} y={0.5} z={0.29}>
        <rect
          x={0.08}
          y={0.14}
          width={0.46}
          height={0.07}
          rx={0.01}
          fill="#060f1d"
        />
        <rect
          x={0.38}
          y={0.03}
          width={0.18}
          height={0.07}
          rx={0.008}
          className="screen-accent"
        />
      </FaceY>
      <Plane o={[0.12, 0.5, 0.1]} u={[1, 0, 0]} v={[0, 1, -0.12]}>
        <rect
          width={0.38}
          height={0.26}
          fill="#fff"
          stroke="#c4d1e2"
          strokeWidth={0.006}
        />
        <rect x={0.04} y={0.05} width={0.16} height={0.12} fill="#8ab8f3" />
        {rows(3).map((i) => (
          <rect
            key={i}
            x={0.23}
            y={0.05 + i * 0.045}
            width={0.11}
            height={0.018}
            fill="#b8c7da"
          />
        ))}
      </Plane>
    </>
  );
}

/** Flatbed document scanner with a sheet feeder. */
export function Scanner() {
  return (
    <>
      <Shadow x={0} y={0} w={0.6} d={0.44} o={0.24} blur={5} />
      <Box w={0.6} d={0.44} h={0.08} t={tone.white} />
      <Box
        x={0.01}
        y={0.01}
        z={0.09}
        w={0.58}
        d={0.4}
        h={0.045}
        t={tone.shell}
      />
      <Box
        x={0.08}
        y={0.02}
        z={0.135}
        w={0.44}
        d={0.14}
        h={0.1}
        t={tone.white}
      />
      <Plane o={[0.12, -0.12, 0.46]} u={[1, 0, 0]} v={[0, 0.5, -1]}>
        <rect
          width={0.36}
          height={0.26}
          fill="#fff"
          stroke="#c4d1e2"
          strokeWidth={0.006}
        />
        {rows(4).map((i) => (
          <rect
            key={i}
            x={0.04}
            y={0.04 + i * 0.05}
            width={i % 2 ? 0.2 : 0.28}
            height={0.018}
            fill="#b8c7da"
          />
        ))}
      </Plane>
      <FaceY x={0} y={0.44} z={0.08}>
        <rect
          x={0.44}
          y={0.02}
          width={0.11}
          height={0.035}
          rx={0.01}
          className="object-accent"
        />
      </FaceY>
    </>
  );
}

/** The front of one rack unit, drawn on a face u wide. */
function Unit({
  kind,
  w,
}: {
  kind: "server" | "disks" | "switch" | "blank" | "fire";
  w: number;
}) {
  const h = 0.13;
  return (
    <>
      <rect
        width={w}
        height={h}
        rx={0.008}
        fill={
          kind === "switch"
            ? "#e7eef7"
            : kind === "fire"
              ? undefined
              : "#26374f"
        }
        className={kind === "fire" ? "object-accent" : undefined}
      />
      {kind === "server" && (
        <>
          {rows(9).map((i) => (
            <line
              key={i}
              x1={0.05 + i * 0.045}
              x2={0.05 + i * 0.045}
              y1={0.025}
              y2={h - 0.025}
              stroke="#4a5f7e"
              strokeWidth={0.02}
            />
          ))}
          <circle cx={w - 0.05} cy={0.045} r={0.014} className="led" />
          <circle cx={w - 0.05} cy={0.09} r={0.014} fill="#8fd0a4" />
        </>
      )}
      {kind === "disks" &&
        rows(6).map((i) => (
          <g
            key={i}
            transform={`translate(${0.025 + (i * (w - 0.05)) / 6} .02)`}
          >
            <rect
              width={(w - 0.05) / 6 - 0.012}
              height={h - 0.04}
              rx={0.005}
              fill="#3d5170"
            />
            <circle cx={0.02} cy={0.07} r={0.009} className="led" />
          </g>
        ))}
      {(kind === "switch" || kind === "fire") &&
        rows(2).map((j) =>
          rows(9).map((i) => (
            <rect
              key={`${i}${j}`}
              x={0.05 + (i * (w - 0.18)) / 9}
              y={0.024 + j * 0.046}
              width={0.036}
              height={0.034}
              fill={kind === "fire" ? "#dbe9fd" : "#33476a"}
            />
          ))
        )}
      {kind === "switch" && (
        <circle cx={w - 0.055} cy={h / 2} r={0.015} className="led" />
      )}
    </>
  );
}

export function Rack({
  h = 2,
  units = [
    "switch",
    "switch",
    "blank",
    "server",
    "server",
    "disks",
    "disks",
    "blank",
    "server",
    "blank",
  ],
}: {
  h?: number;
  units?: ("server" | "disks" | "switch" | "blank" | "fire")[];
}) {
  const w = 0.86;
  const d = 0.85;
  return (
    <>
      <Shadow x={0} y={0} w={w} d={d} o={0.3} blur={8} />
      <Box w={w} d={d} h={h} t={tone.ink} />
      <FaceY x={0} y={d} z={h}>
        <rect
          x={0.06}
          y={0.06}
          width={w - 0.12}
          height={h - 0.14}
          rx={0.01}
          fill="#0a1424"
        />
        {units.slice(0, Math.floor((h - 0.18) / 0.165)).map((kind, i) => (
          <g
            key={i}
            transform={`translate(.09 ${(0.09 + i * 0.165).toFixed(3)})`}
          >
            <Unit kind={kind} w={w - 0.18} />
          </g>
        ))}
        {/* Patch leads between the two switches. */}
        {units[0] === "switch" &&
          units[1] === "switch" &&
          rows(5).map((i) => (
            <path
              key={i}
              d={`M${0.18 + i * 0.105} .175q-.03 .07 .012 .13`}
              fill="none"
              className="lead"
              strokeWidth={0.016}
            />
          ))}
      </FaceY>
      <FaceX x={w} y={d} z={h}>
        {rows(2).map((j) =>
          rows(7).map((i) => (
            <line
              key={`${i}${j}`}
              x1={0.12 + j * 0.34}
              x2={0.38 + j * 0.34}
              y1={0.18 + i * 0.05}
              y2={0.18 + i * 0.05}
              stroke="#2b3c57"
              strokeWidth={0.016}
            />
          ))
        )}
      </FaceX>
    </>
  );
}

/** Rack-width firewall appliance. */
export function Firewall({
  w = 0.92,
  d = 0.5,
  h = 0.17,
}: {
  w?: number;
  d?: number;
  h?: number;
}) {
  return (
    <>
      <Box w={w} d={d} h={h} t={tone.white} />
      <FaceY x={0} y={d} z={h}>
        <rect width={w} height={h} className="object-accent" />
        <path
          d={`M${h * 0.28} ${h * 0.24}l${h * 0.24} -${h * 0.09} ${h * 0.24} ${h * 0.09}v${h * 0.24}q0 ${h * 0.2} -${h * 0.24} ${h * 0.32}q-${h * 0.24} -${h * 0.12} -${h * 0.24} -${h * 0.32}z`}
          fill="#fff"
        />
        {rows(2).map((j) =>
          rows(6).map((i) => (
            <rect
              key={`${i}${j}`}
              x={w * 0.32 + i * w * 0.08}
              y={h * (0.18 + j * 0.36)}
              width={w * 0.055}
              height={h * 0.26}
              rx={h * 0.03}
              fill="#0b2a57"
            />
          ))
        )}
        <circle cx={w * 0.87} cy={h * 0.5} r={h * 0.09} fill="#a7f0bf" />
        <circle cx={w * 0.93} cy={h * 0.5} r={h * 0.09} fill="#fff" />
      </FaceY>
      <Top x={0} y={0} z={h}>
        {rows(8).map((i) => (
          <line
            key={i}
            x1={w * 0.3 + i * w * 0.055}
            x2={w * 0.3 + i * w * 0.055}
            y1={d * 0.25}
            y2={d * 0.6}
            stroke="#c9d6e6"
            strokeWidth={0.014}
          />
        ))}
      </Top>
    </>
  );
}

export function Cabinet({
  w = 1.1,
  d = 0.65,
  h = 0.8,
}: {
  w?: number;
  d?: number;
  h?: number;
}) {
  return (
    <>
      <Shadow x={0} y={0} w={w} d={d} o={0.22} blur={6} />
      <Box w={w} d={d} h={h} t={tone.white} />
      <FaceY x={0} y={d} z={h}>
        {[0.03, w / 2 + 0.01].map((x) => (
          <g key={x}>
            <rect
              x={x}
              y={0.05}
              width={w / 2 - 0.04}
              height={h - 0.12}
              rx={0.01}
              fill="#f6f9fd"
              stroke="#c4d1e2"
              strokeWidth={0.008}
            />
          </g>
        ))}
        <rect
          x={w / 2 - 0.06}
          y={0.3}
          width={0.018}
          height={0.14}
          fill="#9fb0c6"
        />
        <rect
          x={w / 2 + 0.04}
          y={0.3}
          width={0.018}
          height={0.14}
          fill="#9fb0c6"
        />
      </FaceY>
    </>
  );
}

/** Two people on a video call. */
export function CallScreen({
  w,
  h,
  tiles = 4,
}: {
  w: number;
  h: number;
  tiles?: 1 | 4;
}) {
  const n = tiles === 4 ? 2 : 1;
  const gap = 0.03;
  const tw = (w - gap * (n + 1)) / n;
  const th = (h - gap * (n + 1)) / n;
  const looks = [
    ["#2f7fe6", "#f0cfb0", "#22314a", "#fff"],
    ["#cfe2fb", "#c98f63", "#142136", "#105cc5"],
    ["#e9f1fc", "#e0b48d", "#3b2a20", "#33435a"],
    ["#8fbaf4", "#a86f48", "#0b182c", "#f5e8d5"],
  ];
  return (
    <>
      <rect width={w} height={h} rx={0.015} fill="#0b182c" />
      {rows(n * n).map((i) => {
        const [bg, skin, hair, top] = looks[i];
        const k = th;
        return (
          <svg
            key={i}
            x={gap + (i % n) * (tw + gap)}
            y={gap + Math.floor(i / n) * (th + gap)}
            width={tw}
            height={th}
            viewBox={`0 0 ${tw / k} 1`}
          >
            <rect width={tw / k} height={1} fill={bg} />
            <g transform={`translate(${tw / k / 2} 0)`}>
              <path d="M-.42 1.02Q-.4 .7 0 .68Q.4 .7 .42 1.02Z" fill={top} />
              <rect
                x={-0.08}
                y={0.55}
                width={0.16}
                height={0.17}
                rx={0.06}
                fill={skin}
              />
              <ellipse cy={0.44} rx={0.165} ry={0.2} fill={skin} />
              <path
                d={
                  i % 2
                    ? "M-.2 .5Q-.24 .18 0 .18Q.24 .18 .2 .5Q.17 .33 0 .32Q-.17 .33 -.2 .5Z"
                    : "M-.24 .66Q-.27 .17 0 .17Q.27 .17 .24 .66Q.17 .6 .16 .38Q0 .36 -.09 .28Q-.17 .4 -.24 .66Z"
                }
                fill={hair}
              />
            </g>
          </svg>
        );
      })}
    </>
  );
}

/** Large wall display on a +y facing wall, with its conference bar. */
export function WallDisplay({ w = 2.3, h = 1.3 }: { w?: number; h?: number }) {
  return (
    <>
      <polygon
        points={pts(
          [0.06, 0, h - 0.1],
          [w + 0.14, 0, h - 0.1],
          [w + 0.14, 0, -0.14],
          [0.06, 0, -0.14]
        )}
        fill="#0b2a57"
        opacity={0.16}
        style={{ filter: "blur(5px)" }}
      />
      <Box w={w} d={0.07} h={h} t={tone.ink} />
      <FaceY x={0.035} y={0.07} z={h - 0.035}>
        <CallScreen w={w - 0.07} h={h - 0.07} />
      </FaceY>
    </>
  );
}

export function ConferenceBar({ w = 0.9 }: { w?: number }) {
  return (
    <>
      <Box w={w} d={0.12} h={0.13} t={tone.dark} />
      <FaceY x={0} y={0.12} z={0.13}>
        <line
          x1={0.06}
          x2={w * 0.38}
          y1={0.065}
          y2={0.065}
          stroke="#4c607f"
          strokeWidth={0.07}
          strokeDasharray=".012 .012"
        />
        <line
          x1={w * 0.62}
          x2={w - 0.06}
          y1={0.065}
          y2={0.065}
          stroke="#4c607f"
          strokeWidth={0.07}
          strokeDasharray=".012 .012"
        />
        <circle cx={w / 2} cy={0.065} r={0.05} fill="#060f1d" />
        <circle cx={w / 2} cy={0.065} r={0.028} className="object-accent" />
      </FaceY>
    </>
  );
}

export function Plant() {
  const leaf = (rot: number, len: number, fill: string) => (
    <path
      key={`${rot}${len}`}
      d={`M0 0C-9 -${len * 0.35} -8 -${len * 0.8} 0 -${len}C8 -${len * 0.8} 9 -${len * 0.35} 0 0Z`}
      transform={`rotate(${rot})`}
      fill={fill}
    />
  );
  return (
    <>
      <Shadow x={-0.18} y={-0.18} w={0.34} d={0.34} o={0.25} blur={4} />
      <Can x={0} y={0} rad={0.17} h={0.34} t={tone.white} />
      <Can
        x={0}
        y={0}
        z={0.33}
        rad={0.14}
        h={0.01}
        t={["#4b4238", "#4b4238", "#4b4238"]}
      />
      <g transform={`translate(0 ${-0.34 * 64})`}>
        {leaf(-58, 34, "#4d8a72")}
        {leaf(56, 36, "#2f6a55")}
        {leaf(-34, 46, "#5f9d83")}
        {leaf(32, 48, "#3c7a63")}
        {leaf(-12, 56, "#4d8a72")}
        {leaf(12, 52, "#6cab90")}
      </g>
    </>
  );
}
