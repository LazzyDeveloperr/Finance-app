import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Polyline, Defs, LinearGradient as SvgGradient, Stop, Rect, G, Circle } from 'react-native-svg';
import { COLORS } from '../constants/theme';

// ─── Line Chart ────────────────────────────────────────────────────────────
interface LineChartProps {
  data: number[];
  width: number;
  height: number;
  color?: string;
  showGradient?: boolean;
  strokeWidth?: number;
}

export function LineChart({ data, width, height, color = COLORS.primary, showGradient = true, strokeWidth = 2.5 }: LineChartProps) {
  if (!data.length) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padX = 0;
  const padY = 8;
  const w = width - padX * 2;
  const h = height - padY * 2;

  const points = data.map((v, i) => ({
    x: padX + (i / (data.length - 1)) * w,
    y: padY + h - ((v - min) / range) * h,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  return (
    <Svg width={width} height={height}>
      <Defs>
        <SvgGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <Stop offset="100%" stopColor={color} stopOpacity={0} />
        </SvgGradient>
      </Defs>
      {showGradient && <Path d={areaPath} fill="url(#lineGrad)" />}
      <Path d={linePath} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// ─── Mini Sparkline ─────────────────────────────────────────────────────────
export function Sparkline({ data, width, height, color = COLORS.green }: { data: number[]; width: number; height: number; color?: string }) {
  if (!data.length) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * height}`).join(' ');
  return (
    <Svg width={width} height={height}>
      <Polyline points={pts} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// ─── Bar Chart ──────────────────────────────────────────────────────────────
interface BarChartProps {
  data: { label: string; value: number }[];
  width: number;
  height: number;
  activeIndex?: number;
  color?: string;
}

export function BarChart({ data, width, height, activeIndex = 3, color = COLORS.primary }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value));
  const barW = (width / data.length) * 0.45;
  const gap = width / data.length;
  const chartH = height - 24;

  return (
    <Svg width={width} height={height}>
      {data.map((item, i) => {
        const barH = (item.value / max) * chartH;
        const x = i * gap + gap / 2 - barW / 2;
        const y = chartH - barH;
        const isActive = i === activeIndex;
        return (
          <G key={i}>
            <Rect x={x} y={y} width={barW} height={barH} rx={6} fill={isActive ? COLORS.primary : COLORS.primary + '33'} />
            {isActive && (
              <Rect x={x - 6} y={y - 28} width={barW + 12} height={22} rx={6} fill={COLORS.primary} />
            )}
          </G>
        );
      })}
    </Svg>
  );
}

// ─── Donut Chart ─────────────────────────────────────────────────────────────
interface DonutChartProps {
  segments: { color: string; percentage: number }[];
  size: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerSub?: string;
}

export function DonutChart({ segments, size, strokeWidth = 16, centerLabel, centerSub }: DonutChartProps) {
  const r = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  const arcs = segments.map((seg) => {
    const dash = (seg.percentage / 100) * circumference;
    const gap = circumference - dash;
    const rotation = (offset / 100) * 360 - 90;
    offset += seg.percentage;
    return { ...seg, dash, gap, rotation };
  });

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        {arcs.map((arc, i) => (
          <Circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={arc.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${arc.dash} ${arc.gap}`}
            strokeDashoffset={0}
            transform={`rotate(${arc.rotation} ${cx} ${cy})`}
            strokeLinecap="round"
          />
        ))}
      </Svg>
      {centerLabel && (
        <View style={{ alignItems: 'center' }}>
          <Text style={{ color: COLORS.white, fontSize: 18, fontWeight: '700' }}>{centerLabel}</Text>
          {centerSub && <Text style={{ color: COLORS.gray, fontSize: 11, marginTop: 2 }}>{centerSub}</Text>}
        </View>
      )}
    </View>
  );
}

// ─── Progress Bar ────────────────────────────────────────────────────────────
export function ProgressBar({ value, total, color }: { value: number; total: number; color: string }) {
  const pct = Math.min((value / total) * 100, 100);
  return (
    <View style={pb.track}>
      <View style={[pb.fill, { width: `${pct}%` as any, backgroundColor: color }]} />
    </View>
  );
}

const pb = StyleSheet.create({
  track: { height: 6, backgroundColor: '#1E2235', borderRadius: 99, overflow: 'hidden', flex: 1 },
  fill: { height: '100%', borderRadius: 99 },
});
