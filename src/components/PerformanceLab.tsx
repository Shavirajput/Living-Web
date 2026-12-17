import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from 'recharts';
import { CheckCircle2, AlertTriangle, Play, RotateCcw } from 'lucide-react';
import {
  LAB_SCENARIOS,
  NETWORK_MULTIPLIERS,
  type NetworkProfile,
} from '../data/livingWebData';

export function PerformanceLab() {
  const [scenarioId, setScenarioId] = useState<'editorial' | 'commerce' | 'workspace'>('editorial');
  const [mode, setMode] = useState<'before' | 'after'>('after');
  const [network, setNetwork] = useState<NetworkProfile>('4g');
  const [simRunId, setSimRunId] = useState(0);

  const scenario = useMemo(
    () => LAB_SCENARIOS.find((s) => s.id === scenarioId) ?? LAB_SCENARIOS[0],
    [scenarioId]
  );

  const netProfile = NETWORK_MULTIPLIERS[network];
  const factor = netProfile.latencyFactor;

  const activeData = mode === 'before' ? scenario.before : scenario.after;

  const computedLcp = Number((activeData.lcp * factor).toFixed(2));
  const computedInp = Math.round(activeData.inp * (0.85 + (factor - 0.85) * 0.45));
  const computedCls = activeData.cls;

  const lcpGood = computedLcp <= 2.5;
  const inpGood = computedInp <= 200;
  const clsGood = computedCls <= 0.1;

  const comparisonChartData = useMemo(() => {
    const b = scenario.before;
    const a = scenario.after;
    return [
      {
        metric: 'LCP (ms)',
        Before: Math.round(b.lcp * 1000 * factor),
        After: Math.round(a.lcp * 1000 * factor),
      },
      {
        metric: 'INP (ms)',
        Before: Math.round(b.inp * (0.85 + (factor - 0.85) * 0.45)),
        After: Math.round(a.inp * (0.85 + (factor - 0.85) * 0.45)),
      },
      {
        metric: 'Main-Thread Block (ms)',
        Before: b.blockingMs,
        After: a.blockingMs,
      },
      {
        metric: 'JS Payload (KB)',
        Before: b.jsBundleKb,
        After: a.jsBundleKb,
      },
    ];
  }, [scenario, factor]);

  const waterfallStages = useMemo(
    () =>
      activeData.waterfall.map((w) => ({
        phase: w.phase,
        start: Math.round(w.start * factor),
        duration: Math.round(w.duration * factor),
      })),
    [activeData, factor]
  );

  const maxWaterfallEnd = Math.max(...waterfallStages.map((w) => w.start + w.duration), 1000);

  return (
    <section
      id="performance-lab"
      className="relative bg-[#F2EFE5] text-[#202820] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#173E2B]/15">
          <div className="max-w-2xl">
            <p className="font-tech text-xs uppercase tracking-[0.2em] text-[#527B50]">
              Chapter III · Interactive Diagnostics
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2.15rem,4vw,3.45rem)] leading-[1.08] font-medium text-[#173E2B]">
              The Performance Laboratory
            </h2>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#667064]">
              Toggle between unoptimized bottlenecks and engineered architectures across real-world
              network conditions to observe how Core Web Vitals respond.
            </p>
          </div>

          <div className="rounded-[18px] bg-[#DCE5CF]/65 border border-[#173E2B]/12 px-4 py-3 text-xs text-[#173E2B] max-w-sm">
            <span className="font-tech uppercase tracking-[0.14em] block font-semibold">
              Illustrative Simulation Notice
            </span>
            <span className="text-[#202820]/80 mt-0.5 block">
              All values, waterfalls, and payloads below are illustrative benchmarks modeled for
              educational comparison.
            </span>
          </div>
        </div>

        {/* Control Toolbar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Scenario Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Select application scenario">
            {LAB_SCENARIOS.map((item) => {
              const active = item.id === scenarioId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScenarioId(item.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#173E2B] text-[#FBFAF6]'
                      : 'bg-[#FBFAF6] text-[#202820] border border-[#173E2B]/15 hover:border-[#173E2B]/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Before / After + Network Switch */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex p-1 rounded-full bg-[#DCE5CF]/80 border border-[#173E2B]/12"
              role="group"
              aria-label="Optimization state"
            >
              <button
                type="button"
                onClick={() => setMode('before')}
                className={`px-4 py-1.5 rounded-full text-xs font-tech uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'before'
                    ? 'bg-[#202820] text-[#FBFAF6]'
                    : 'text-[#202820]/75 hover:text-[#173E2B]'
                }`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setMode('after')}
                className={`px-4 py-1.5 rounded-full text-xs font-tech uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'after'
                    ? 'bg-[#173E2B] text-[#FBFAF6]'
                    : 'text-[#202820]/75 hover:text-[#173E2B]'
                }`}
              >
                After Optimization
              </button>
            </div>

            <select
              aria-label="Simulated network condition"
              value={network}
              onChange={(e) => setNetwork(e.target.value as NetworkProfile)}
              className="px-4 py-2 rounded-full bg-[#FBFAF6] border border-[#173E2B]/20 text-xs font-tech text-[#173E2B] cursor-pointer"
            >
              {Object.entries(NETWORK_MULTIPLIERS).map(([key, info]) => (
                <option key={key} value={key}>
                  {info.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Core Web Vitals Trio */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* LCP */}
          <div className="rounded-[24px] bg-[#FBFAF6] border border-[#173E2B]/12 p-6 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-tech text-xs uppercase tracking-[0.16em] text-[#527B50]">
                  LCP · Largest Contentful Paint
                </p>
                <p className="text-xs text-[#667064] mt-1">Good threshold: ≤ 2.5 seconds</p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-tech font-medium ${
                  lcpGood ? 'text-[#173E2B]' : 'text-[#8C3B2B]'
                }`}
              >
                {lcpGood ? (
                  <CheckCircle2 className="w-4 h-4 text-[#527B50]" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-[#8C3B2B]" aria-hidden="true" />
                )}
                <span>{lcpGood ? 'Good' : 'Needs Work'}</span>
              </span>
            </div>

            <div className="mt-6 flex items-baseline justify-between">
              <span className="font-editorial text-4xl sm:text-5xl text-[#173E2B] tabular-nums">
                {computedLcp} s
              </span>
              <span className="font-tech text-xs text-[#667064] tabular-nums">
                {netProfile.bandwidthNote}
              </span>
            </div>
          </div>

          {/* INP */}
          <div className="rounded-[24px] bg-[#FBFAF6] border border-[#173E2B]/12 p-6 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-tech text-xs uppercase tracking-[0.16em] text-[#527B50]">
                  INP · Interaction to Next Paint
                </p>
                <p className="text-xs text-[#667064] mt-1">Good threshold: ≤ 200 milliseconds</p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-tech font-medium ${
                  inpGood ? 'text-[#173E2B]' : 'text-[#8C3B2B]'
                }`}
              >
                {inpGood ? (
                  <CheckCircle2 className="w-4 h-4 text-[#527B50]" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-[#8C3B2B]" aria-hidden="true" />
                )}
                <span>{inpGood ? 'Responsive' : 'Sluggish'}</span>
              </span>
            </div>

            <div className="mt-6 flex items-baseline justify-between">
              <span className="font-editorial text-4xl sm:text-5xl text-[#173E2B] tabular-nums">
                {computedInp} ms
              </span>
              <span className="font-tech text-xs text-[#667064] tabular-nums">
                Block: {activeData.blockingMs} ms
              </span>
            </div>
          </div>

          {/* CLS */}
          <div className="rounded-[24px] bg-[#FBFAF6] border border-[#173E2B]/12 p-6 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-tech text-xs uppercase tracking-[0.16em] text-[#527B50]">
                  CLS · Cumulative Layout Shift
                </p>
                <p className="text-xs text-[#667064] mt-1">Good threshold: ≤ 0.1</p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-tech font-medium ${
                  clsGood ? 'text-[#173E2B]' : 'text-[#8C3B2B]'
                }`}
              >
                {clsGood ? (
                  <CheckCircle2 className="w-4 h-4 text-[#527B50]" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-[#8C3B2B]" aria-hidden="true" />
                )}
                <span>{clsGood ? 'Stable' : 'Unstable'}</span>
              </span>
            </div>

            <div className="mt-6 flex items-baseline justify-between">
              <span className="font-editorial text-4xl sm:text-5xl text-[#173E2B] tabular-nums">
                {computedCls.toFixed(2)}
              </span>
              <span className="font-tech text-xs text-[#667064] tabular-nums">
                JS: {activeData.jsBundleKb} KB
              </span>
            </div>
          </div>
        </div>

        {/* Lower Split: Interactive Waterfall + Recharts Comparison */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Animated Waterfall & Diagnostic Notes */}
          <div className="lg:col-span-7 rounded-[28px] bg-[#173E2B] text-[#FBFAF6] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-tech text-xs uppercase tracking-[0.16em] text-[#A5BC85]">
                    Simulated Critical Path Waterfall · {scenario.label}
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl text-[#FBFAF6]">
                    {mode === 'before'
                      ? 'Unoptimized Request & Main-Thread Queue'
                      : 'Engineered Streaming & Selective Hydration'}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSimRunId((n) => n + 1)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FBFAF6] text-[#173E2B] text-xs font-tech font-medium hover:bg-[#DCE5CF] transition-colors whitespace-nowrap shrink-0"
                >
                  {simRunId === 0 ? (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>Replay Waterfall</span>
                </button>
              </div>

              {/* Waterfall Tracks */}
              <div key={`${scenarioId}-${mode}-${network}-${simRunId}`} className="mt-7 space-y-4">
                {waterfallStages.map((stage, idx) => {
                  const leftPct = (stage.start / maxWaterfallEnd) * 100;
                  const widthPct = Math.max(4, (stage.duration / maxWaterfallEnd) * 100);
                  return (
                    <div key={stage.phase} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#F2EFE5] font-medium">{stage.phase}</span>
                        <span className="font-tech text-[#A5BC85] tabular-nums">
                          {stage.start} ms → {stage.start + stage.duration} ms ({stage.duration} ms)
                        </span>
                      </div>
                      <div className="h-3 rounded-full bg-[#0F2B1D] overflow-hidden relative">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: 0.55,
                            delay: idx * 0.09,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{
                            marginLeft: `${leftPct}%`,
                            width: `${Math.min(100 - leftPct, widthPct)}%`,
                            transformOrigin: 'left center',
                          }}
                          className={`h-full rounded-full ${
                            mode === 'before' ? 'bg-[#D9CBB2]' : 'bg-[#A5BC85]'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Diagnostic Insights */}
            <div className="mt-8 pt-6 border-t border-[#FBFAF6]/15">
              <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#A5BC85] mb-3">
                {mode === 'before'
                  ? 'Primary Bottlenecks Observed'
                  : 'Architectural Optimizations Applied'}
              </p>
              <ul className="space-y-2 text-sm text-[#F2EFE5]/90">
                {(mode === 'before'
                  ? scenario.before.bottlenecks
                  : scenario.after.improvements
                ).map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="font-tech text-[#A5BC85] mt-0.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 5 Cols: Recharts Before vs After Quantitative Comparison */}
          <div className="lg:col-span-5 rounded-[28px] bg-[#FBFAF6] border border-[#173E2B]/12 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-tech text-xs uppercase tracking-[0.16em] text-[#527B50]">
                Before vs. After Delta (Illustrative)
              </p>
              <h3 className="mt-1 font-editorial text-2xl text-[#173E2B]">
                Resource & Latency Compression
              </h3>
              <p className="mt-1 text-xs text-[#667064]">
                Comparing {scenario.label} budgets on {netProfile.label}
              </p>
            </div>

            <div className="mt-6 h-[270px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={comparisonChartData}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 6, bottom: 4 }}
                  barGap={4}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(23,62,43,0.1)" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: '#667064', fontSize: 11, fontFamily: 'Space Grotesk' }}
                    axisLine={{ stroke: 'rgba(23,62,43,0.15)' }}
                    tickLine={false}
                  />
                  <YAxis
                    dataKey="metric"
                    type="category"
                    width={118}
                    tick={{ fill: '#202820', fontSize: 11, fontFamily: 'Space Grotesk' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(220,229,207,0.35)' }}
                    contentStyle={{
                      backgroundColor: '#173E2B',
                      border: 'none',
                      borderRadius: '14px',
                      color: '#FBFAF6',
                      fontSize: '12px',
                      fontFamily: 'Space Grotesk',
                    }}
                  />
                  <Bar dataKey="Before" radius={[0, 6, 6, 0]} barSize={12}>
                    {comparisonChartData.map((entry) => (
                      <Cell key={`before-${entry.metric}`} fill="#D9CBB2" />
                    ))}
                  </Bar>
                  <Bar dataKey="After" radius={[0, 6, 6, 0]} barSize={12}>
                    {comparisonChartData.map((entry) => (
                      <Cell key={`after-${entry.metric}`} fill="#173E2B" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 pt-4 border-t border-[#173E2B]/12 flex items-center justify-between text-xs font-tech text-[#667064]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#D9CBB2]" aria-hidden="true" />
                  Before
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#173E2B]" aria-hidden="true" />
                  After
                </span>
              </div>
              <span className="tabular-nums">
                Image Payload: {activeData.imagePayloadKb} KB
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
