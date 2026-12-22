import { useEffect, useRef } from "react";

type Point = [number, number];
/** Technical plates are drawn in display coordinates for crisp lines on high-density screens. */
type ArtKind = "book" | "web" | "systems" | "patterns" | "security" | "devops";
const subjectArt: Record<string, ArtKind> = {
  "application-security": "security",
  "design-patterns": "patterns",
  devops: "devops",
  "web-mobile": "web",
};
export function SubjectArt({ subject }: { subject: string }) {
  return <Art kind={subjectArt[subject] ?? "systems"} />;
}
export function Art({ kind }: { kind: ArtKind }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const c = canvas.getContext("2d");
      if (!c || !w || !h) return;
      c.scale(dpr, dpr);
      const hero = kind === "book";
      c.fillStyle = hero ? "#657775" : "#61737a";
      for (let x = 10; x < w; x += 16)
        for (let y = 8; y < h; y += 16) c.fillRect(x, y, 1, 1);
      const scale = hero
        ? Math.min(w / 440, h / 258)
        : Math.min(w / 230, h / 148);
      c.translate(w / 2, h / 2);
      c.scale(scale, scale);
      function line(points: Point[], color: string, width = 1, fill?: string) {
        if (!c || points.length === 0) return;
        c.beginPath();
        points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        if (fill) {
          c.closePath();
          c.fillStyle = fill;
          c.fill();
        }
        c.strokeStyle = color;
        c.lineWidth = width;
        c.lineJoin = "round";
        c.stroke();
      }
      if (hero) {
        // Two curved page surfaces meet in a low spine, viewed in oblique projection.
        const point = (u: number, v: number, z = 0): Point => [
          u * 141 + v * 43,
          v * 54 -
            u * 22 -
            33 * Math.sin(Math.abs(u) * 2.58) -
            9 * Math.abs(u) +
            z +
            12,
        ];
        for (const side of [-1, 1]) {
          for (let z = 13; z >= 0; z -= 2.6) {
            const rim: Point[] = [];
            for (let i = 0; i <= 55; i++)
              rim.push(point((side * i) / 55, 1, z));
            rim.push(point(side, -1, z));
            for (let i = 55; i >= 0; i--)
              rim.push(point((side * i) / 55, -1, z));
            rim.push(point(0, 1, z));
            line(rim, "#d5deb1", 0.95, "#35403a");
          }
          for (let j = 0; j <= 32; j++) {
            const pts: Point[] = [];
            for (let i = 0; i <= 44; i++)
              pts.push(point((side * i) / 44, -1 + j / 16));
            line(pts, "#c2d3a4", 0.72);
          }
          for (let i = 0; i <= 26; i++)
            line(
              [point((side * i) / 26, -1), point((side * i) / 26, 1)],
              "#a2b681",
              0.68,
            );
        }
      } else if (kind === "web") {
        // A desktop browser and a mobile viewport share an isometric plane.
        const p = (u: number, v: number, x = 0, y = 0): Point => [
          u + x,
          v - u * 0.2 + y,
        ];
        const rect = (
          u: number,
          v: number,
          a: number,
          b: number,
          x: number,
          y: number,
          fill: string,
        ) =>
          line(
            [
              p(u, v, x, y),
              p(u + a, v, x, y),
              p(u + a, v + b, x, y),
              p(u, v + b, x, y),
              p(u, v, x, y),
            ],
            "#bad5e3",
            1.6,
            fill,
          );
        for (let i = 3; i >= 0; i--)
          rect(-65, -35, 111, 78, i * 2, i * 2, "#344f60");
        rect(-65, -35, 111, 12, 0, 0, "#496578");
        for (let i = 0; i < 3; i++) {
          c.beginPath();
          let [x, y] = p(-58 + i * 6, -29);
          c.arc(x, y, 1.45, 0, Math.PI * 2);
          c.fillStyle = "#bad5e3";
          c.fill();
        }
        rect(-54, -11, 30, 37, 0, 0, "#546f7d");
        for (let i = 0; i < 4; i++)
          line(
            [p(-16, -9 + i * 8), p(29 - (i % 2) * 10, -9 + i * 8)],
            "#94bed5",
            2,
          );
        for (let i = 2; i >= 0; i--)
          rect(20, 0, 40, 62, i * 2, i * 2, "#344d5c");
        rect(25, 8, 30, 43, 0, 0, "#55778a");
        line([p(34, 56), p(47, 56)], "#bad5e3", 2);
      } else if (kind === "security") {
        line([[-40,-32],[0,-45],[40,-32],[36,9],[21,31],[0,44],[-21,31],[-36,9],[-40,-32]], "#aacfd2", 2, "#314c55");
        line([[-32,-27],[0,-37],[32,-27],[29,7],[17,25],[0,36],[-17,25],[-29,7],[-32,-27]], "#81a6af");
        line([[-16,0],[-5,12],[18,-13]], "#cad996", 3);
      } else if (kind === "devops") {
        // Delivery pipeline with build, test and release stages.
        for (const x of [-64, 0, 64]) {
          line(
            [[x - 21, -20], [x + 21, -20], [x + 21, 20], [x - 21, 20], [x - 21, -20]],
            "#aed7ed", 1.5, "#314a55",
          );
          line([[x - 11, -8], [x + 11, -8]], "#aed7ed", 1.5);
          line([[x - 11, 0], [x + 11, 0]], "#aed7ed", 1.5);
          line([[x - 11, 8], [x + 4, 8]], "#cad996", 2);
        }
        for (const x of [-43, 21]) {
          line([[x, 0], [x + 22, 0]], "#cad996", 1.5);
          line([[x + 16, -5], [x + 22, 0], [x + 16, 5]], "#cad996", 1.5);
        }
      } else if (kind === "patterns") {
        // One creator and three implementations, connected as a class diagram.
        const node = (x: number, y: number, width: number) => {
          const top = y - 13, bottom = y + 13;
          line([[x, top], [x + width, top], [x + width, bottom], [x, bottom], [x, top]], "#c5cfe9", 1.5, "#3c4b62");
          line([[x, y - 4], [x + width, y - 4]], "#abb9d8");
          line([[x + 6, y + 4], [x + width - 9, y + 4]], "#8fa7c6");
        };
        line([[-54, 24], [-54, 5], [54, 5], [54, 24]], "#adbed9", 1.5);
        line([[0, -13], [0, 24]], "#adbed9", 1.5);
        node(-30, -25, 60);
        for (const x of [-54, 0, 54]) node(x - 21, 31, 42);
      } else {
        const iso = (x: number, y: number, z: number): Point => [
          (x - y) * 0.87,
          (x + y) * 0.4 - z,
        ];
        for (const [x, y, z, s] of [
          [-22, -22, -22, 51],
          [-17, -17, 3, 41],
          [-12, -12, 27, 31],
        ]) {
          const face = (v: number[][], fill: string) =>
            line(
              v.map(([a, b, d]) => iso(a + x, b + y, d + z)),
              "#bac9a1",
              1.5,
              fill,
            );
          face(
            [
              [0, s, 0],
              [s, s, 0],
              [s, s, 12],
              [0, s, 12],
            ],
            "#455037",
          );
          face(
            [
              [s, 0, 0],
              [s, s, 0],
              [s, s, 12],
              [s, 0, 12],
            ],
            "#35412f",
          );
          face(
            [
              [0, 0, 12],
              [s, 0, 12],
              [s, s, 12],
              [0, s, 12],
            ],
            "#637055",
          );
          for (let j = 6; j < s; j += 6)
            line(
              [iso(x + j, y, z + 12), iso(x + j, y + s, z + 12)],
              "#95a87e",
              0.7,
            );
        }
      }
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [kind]);
  return <canvas ref={ref} aria-hidden="true" className={"plate " + kind} />;
}
