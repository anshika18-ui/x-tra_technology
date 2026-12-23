import type { ReactNode, SVGProps } from "react";

/**
 * A tiny isometric drawing kit.
 *
 * World axes, in "metres": x runs down-right, y runs down-left, z runs up.
 * Faces that look towards +y sit on the left of an object and catch the light;
 * faces that look towards +x sit on the right and fall into shade.
 */
export const S = 64;
const C = Math.cos(Math.PI / 6);

export type V3 = readonly [number, number, number];
const r = (n: number) => Math.round(n * 10) / 10;

export const pt = (x: number, y: number, z = 0): [number, number] => [
  r((x - y) * C * S),
  r(((x + y) / 2 - z) * S),
];
export const pts = (...points: V3[]) =>
  points.map((p) => pt(...p).join(",")).join(" ");

/** SVG path from world-space points: M start, then cubic or straight parts. */
export function path(
  start: V3,
  ...parts: (readonly [V3] | readonly [V3, V3, V3])[]
) {
  return (
    `M${pt(...start).join(" ")}` +
    parts
      .map((part) =>
        part.length === 1
          ? `L${pt(...part[0]).join(" ")}`
          : `C${part.map((p) => pt(...p).join(" ")).join(" ")}`
      )
      .join("")
  );
}

/** Any flat surface. Children draw in metres from the origin along u and v. */
export function Plane({
  o,
  u,
  v,
  children,
}: {
  o: V3;
  u: V3;
  v: V3;
  children: ReactNode;
}) {
  const vec = ([x, y, z]: V3) => [
    Math.round((x - y) * C * S * 100) / 100,
    Math.round(((x + y) / 2 - z) * S * 100) / 100,
  ];
  return (
    <g transform={`matrix(${[...vec(u), ...vec(v), ...pt(...o)].join(" ")})`}>
      {children}
    </g>
  );
}

type FaceProps = { x: number; y: number; z: number; children: ReactNode };
/** Vertical surface facing +y (lit). Origin is its top-left corner. */
export const FaceY = ({ x, y, z, children }: FaceProps) => (
  <Plane o={[x, y, z]} u={[1, 0, 0]} v={[0, 0, -1]}>
    {children}
  </Plane>
);
/** Vertical surface facing +x (shaded). Origin is its top-left corner. */
export const FaceX = ({ x, y, z, children }: FaceProps) => (
  <Plane o={[x, y, z]} u={[0, -1, 0]} v={[0, 0, -1]}>
    {children}
  </Plane>
);
/** Horizontal surface seen from above. */
export const Top = ({ x, y, z, children }: FaceProps) => (
  <Plane o={[x, y, z]} u={[1, 0, 0]} v={[0, 1, 0]}>
    {children}
  </Plane>
);

export type Tone = readonly [top: string, left: string, right: string];
export const tone = {
  white: ["#ffffff", "#eaf0f8", "#cfdbea"],
  shell: ["#fbfdff", "#dfe8f3", "#c0cfe1"],
  steel: ["#e4ebf4", "#c3cfdf", "#a3b3c8"],
  dark: ["#33435a", "#1d2b40", "#121d2e"],
  ink: ["#22314a", "#142136", "#0b182c"],
  birch: ["#f5e8d5", "#e6d2b6", "#d2b992"],
  blue: ["#4a90ee", "#1970e3", "#105cc5"],
  sky: ["#dcebfd", "#bfd9fa", "#9fc3f3"],
} satisfies Record<string, Tone>;

export function Box({
  x = 0,
  y = 0,
  z = 0,
  w,
  d,
  h,
  t = tone.white,
}: {
  x?: number;
  y?: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  t?: Tone;
}) {
  const [X, Y, Z] = [x + w, y + d, z + h];
  // A hairline stroke in the face colour closes seams and softens corners.
  const face = (points: string, fill: string) => (
    <polygon
      points={points}
      fill={fill}
      stroke={fill}
      strokeWidth={0.8}
      strokeLinejoin="round"
    />
  );
  return (
    <>
      {face(pts([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z]), t[1])}
      {face(pts([X, Y, Z], [X, y, Z], [X, y, z], [X, Y, z]), t[2])}
      {face(pts([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]), t[0])}
      <polyline
        points={pts([x, Y, Z], [X, Y, Z], [X, y, Z])}
        fill="none"
        stroke="#fff"
        strokeOpacity={0.55}
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
    </>
  );
}

/** Upright cylinder. */
export function Can({
  x,
  y,
  z = 0,
  rad,
  h,
  t = tone.white,
}: {
  x: number;
  y: number;
  z?: number;
  rad: number;
  h: number;
  t?: Tone;
}) {
  const [cx, cy] = pt(x, y, z);
  const rx = r(rad * 1.2247 * S);
  const ry = r(rx / Math.sqrt(3));
  const H = r(h * S);
  return (
    <>
      <path
        d={`M${cx - rx} ${cy - H}V${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${r(cy - H)}Z`}
        fill={t[1]}
      />
      <path
        d={`M${r(cx + rx * 0.25)} ${r(cy - H)}V${r(cy + ry * 0.97)}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${r(cy - H)}Z`}
        fill={t[2]}
      />
      <ellipse cx={cx} cy={r(cy - H)} rx={rx} ry={ry} fill={t[0]} />
    </>
  );
}

/** Soft footprint on the floor, stretched away from the light. */
export function Shadow({
  x,
  y,
  z = 0,
  w,
  d,
  o = 0.22,
  blur = 6,
}: {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  o?: number;
  blur?: number;
}) {
  return (
    <polygon
      points={pts(
        [x - 0.03, y - 0.03, z],
        [x + w + 0.22, y - 0.03, z],
        [x + w + 0.22, y + d + 0.08, z],
        [x - 0.03, y + d + 0.08, z]
      )}
      fill="#0b2a57"
      opacity={o}
      style={{ filter: `blur(${blur}px)` }}
    />
  );
}

export function At({
  p,
  s,
  ...rest
}: { p: V3; s?: number } & SVGProps<SVGGElement>) {
  return (
    <g
      transform={`translate(${pt(...p).join(" ")})${s ? ` scale(${s})` : ""}`}
      {...rest}
    />
  );
}
