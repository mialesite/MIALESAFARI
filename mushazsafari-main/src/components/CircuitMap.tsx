"use client";

import { useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { buildParksProjection } from "@/lib/parks-projection";
import { PARK_SHAPES, REF_POINTS } from "@/lib/parks-geo";
import { REGION_SHAPES } from "@/lib/regions-geo";
import { SHAPE_KEYS_BY_DEST, SHAPE_LABEL } from "@/lib/destination-shapes";

/**
 * @fileOverview Compact to-scale Tanzania map for destination heroes. Focused
 * views drop every fill: the places render as outlines on the card background,
 * with faint country and region borders, gold strokes marking the selection.
 * Boundaries come from public OSM/Natural Earth data, same as the parks map.
 */

const DEST_NAMES = Object.keys(SHAPE_KEYS_BY_DEST);

export function CircuitMap({
  activeNames,
  activeKeys: rawKeys,
  glass = false,
}: {
  activeNames?: string[];
  activeKeys?: string[];
  /** Glass mode paints strokes and labels only: no country, lake or park
   * fills, so the hero photograph reads through the map. */
  glass?: boolean;
}) {
  const { t } = useLanguage();
  const proj = useMemo(() => buildParksProjection(560, 16), []);
  const active = useMemo(() => new Set(activeNames || []), [activeNames]);

  const activeKeys = useMemo(
    () =>
      new Set(
        rawKeys
          ? rawKeys
          : DEST_NAMES.filter((name) => active.has(name)).flatMap(
              (name) => SHAPE_KEYS_BY_DEST[name] || []
            )
      ),
    [active, rawKeys]
  );

  const destKeys = useMemo(
    () => Array.from(new Set(Object.values(SHAPE_KEYS_BY_DEST).flat())),
    []
  );

  // A single place (or circuit) gets its own perspective: the viewBox crops to
  // the active shapes' bounding box so a small park fills the frame instead of
  // being a sliver on the country map. The crop is rectangular so multi-park
  // circuits frame tightly instead of collapsing back to the country view.
  const focus = useMemo(() => {
    if (activeKeys.size === 0) return null;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    PARK_SHAPES.forEach((shape) => {
      if (!activeKeys.has(shape.key)) return;
      shape.rings.forEach((ring) =>
        ring.forEach(([lon, lat]) => {
          const [x, y] = proj.pointAt(lon, lat);
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        })
      );
    });
    if (!Number.isFinite(minX)) return null;
    const spanX = maxX - minX;
    const spanY = maxY - minY;
    const pad = Math.max(Math.max(spanX, spanY) * 0.42, 16);
    let w = Math.min(Math.max(spanX + pad * 2, 130), proj.VW);
    const h = Math.min(Math.max(spanY + pad * 2, 130), proj.VH);
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    let x = Math.min(Math.max(cx - w / 2, 0), proj.VW - w);
    const y = Math.min(Math.max(cy - h / 2, 0), proj.VH - h);

    // Keep the Arusha reference marker and its italic label inside tight crops
    // when it sits near the selected places; distant parks keep their own framing.
    const ar = proj.pointAt(REF_POINTS.arusha.lon, REF_POINTS.arusha.lat);
    if (
      Math.abs(ar[0] - cx) < spanX / 2 + 110 &&
      Math.abs(ar[1] - cy) < spanY / 2 + 110
    ) {
      for (let i = 0; i < 4; i++) {
        const rightNeed = ar[0] + 110 * (w / proj.VW) + 8;
        if (rightNeed <= x + w) break;
        const grow = rightNeed - (x + w) + 6;
        if (grow <= 0 || w >= proj.VW) break;
        w = Math.min(w + grow, proj.VW);
        x = Math.max(0, Math.min(cx - w / 2, proj.VW - w));
      }
    }
    return { x, y, w, h };
  }, [activeKeys, proj]);

  // Inside a tight crop every SVG unit renders larger, so line weights and
  // label metrics are scaled to keep the drawn weight constant.
  const unit = focus ? focus.w / proj.VW : 1;
  const zoomed = unit < 0.92;
  const textScale = zoomed ? unit * 2.4 : 1;

  // Labels are painted in viewBox units while tight crops clip at the frame
  // edge, so their anchors are pulled back inside the crop when one sits on
  // the boundary (the Arusha tag clipped on the Serengeti detail page).
  const frame =
    focus && zoomed ? { left: focus.x, right: focus.x + focus.w, width: focus.w } : null;

  const countryPath = proj.pathFor("tanzania");
  const arusha = proj.pointAt(REF_POINTS.arusha.lon, REF_POINTS.arusha.lat);

  return (
    <svg
      viewBox={
        focus && zoomed
          ? `${focus.x.toFixed(1)} ${focus.y.toFixed(1)} ${focus.w.toFixed(1)} ${focus.h.toFixed(1)}`
          : `0 0 ${proj.VW} ${proj.VH}`
      }
      className="w-full h-auto"
      role="img"
      aria-label={t("pm.a11y")}
    >
      <defs>
        <clipPath id="circuit-map-clip">
          <path d={countryPath} />
        </clipPath>
      </defs>

      {/* Focused views keep only faint borders: transparent background, the
          country edge and region outlines traced rather than filled. Stroke
          widths are floored so tight crops keep the lines visible. */}
      <path
        d={countryPath}
        fill={glass || zoomed ? "none" : "#EFE8D8"}
        stroke={glass ? "#DFCFA6" : "#C9B992"}
        strokeWidth={Math.max((glass ? 1.8 : zoomed ? 1.2 : 1.5) * unit, 0.55)}
      />

      <g clipPath="url(#circuit-map-clip)">
        <path
          d={proj.pathFor("victoria")}
          fill="none"
          stroke={glass ? "#A9C2CF" : zoomed ? "#C6D6DD" : "#B9CBD4"}
          strokeWidth={Math.max(1 * unit, 0.45)}
        />
      </g>

      {zoomed &&
        REGION_SHAPES.map((r) => (
          <path
            key={r.key}
            d={proj.pathFor(r.key)}
            fill="none"
            stroke={glass ? "#C7B98F" : "#D8CCB2"}
            strokeWidth={Math.max(1.1 * unit, 0.45)}
            strokeDasharray={`${Math.max(3.2 * unit, 1.6)} ${Math.max(2.4 * unit, 1.3)}`}
          />
        ))}

      {PARK_SHAPES.filter((s) => s.kind === "context").map((s) => {
        const isActive = activeKeys.has(s.key);
        return (
          <path
            key={s.key}
            d={proj.pathFor(s.key)}
            fill={glass || zoomed ? "none" : isActive ? "#F6E3A6" : "#E4DCC9"}
            stroke={
              isActive
                ? glass || zoomed
                  ? "#E5C37D"
                  : "#B68D40"
                : glass
                  ? "#BFB18B"
                  : zoomed
                    ? "#D6CBB0"
                    : "#CFC4A9"
            }
            strokeWidth={Math.max((isActive ? 2.2 : 1.2) * unit, isActive ? 0.6 : 0.45)}
            className="transition-all duration-300"
          />
        );
      })}

      {destKeys.map((key) => {
        const d = proj.pathFor(key);
        if (!d) return null;
        const isActive = activeKeys.has(key);
        return (
          <path
            key={key}
            d={d}
            fill={glass || zoomed ? "none" : isActive ? "#F6E3A6" : "#E9E1CF"}
            stroke={isActive ? (glass ? "#E5C37D" : "#B68D40") : glass ? "#BFB18B" : "#D6CBB0"}
            strokeWidth={Math.max((isActive ? 2.2 : 1.2) * unit, isActive ? 0.6 : 0.45)}
            className="transition-all duration-300"
          />
        );
      })}

      {Array.from(activeKeys).map((key) => {
        const label = SHAPE_LABEL[key];
        if (!label) return null;
        const [cx, cy] = proj.centroidFor(key);
        const fontSize = 13 * textScale;
        const halfW = (label.text.length * 0.55 * fontSize + 3.5 * textScale) / 2;
        let lx = cx + (label.dx || 0) * unit;
        if (frame && frame.width > 2 * halfW + 4) {
          lx = Math.min(Math.max(lx, frame.left + halfW + 1), frame.right - halfW - 1);
        }
        return (
          <text
            key={key}
            x={lx}
            y={cy + (label.dy || 0) * unit}
            textAnchor="middle"
            fontSize={13 * textScale}
            fontWeight={700}
            fill={glass ? "#FFFFFF" : "#3D3223"}
            stroke={glass ? "#17301F" : "#FFF9EE"}
            strokeWidth={3.5 * textScale}
            paintOrder="stroke"
            style={{ pointerEvents: "none" }}
          >
            {label.text}
          </text>
        );
      })}

      <circle cx={arusha[0]} cy={arusha[1]} r={4 * textScale} fill={glass ? "#E2633C" : "#B04A2A"} />
      {(() => {
        const fs = 12.5 * textScale;
        let ax = arusha[0] + 10 * unit;
        let anchor: "start" | "end" = "start";
        if (frame && ax + fs * 3.3 > frame.right) {
          anchor = "end";
          ax = arusha[0] - 12 * unit;
          if (ax - fs * 3.3 < frame.left) {
            anchor = "start";
            ax = frame.left + 2;
          }
        }
        return (
          <text
            x={ax}
            y={arusha[1] + 4 * unit}
            textAnchor={anchor}
            fontSize={12.5 * textScale}
            fontWeight={600}
            fontStyle="italic"
            fill={glass ? "#E8905E" : "#B04A2A"}
            stroke={glass ? "#17301F" : "#FFF9EE"}
            strokeWidth={3.5 * textScale}
            paintOrder="stroke"
            style={{ pointerEvents: "none" }}
          >
            Arusha
          </text>
        );
      })()}
    </svg>
  );
}
