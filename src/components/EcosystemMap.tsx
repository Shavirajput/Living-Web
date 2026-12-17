import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ECOSYSTEM_NODES, type EcosystemNode } from '../data/livingWebData';

type LayerFilter = 'all' | 'interface' | 'build' | 'runtime';

const LAYER_FILTERS: { id: LayerFilter; label: string }[] = [
  { id: 'all', label: 'All Technologies' },
  { id: 'interface', label: 'Interface & Composition' },
  { id: 'build', label: 'Build & Verification' },
  { id: 'runtime', label: 'Runtime & Delivery' },
];

export function EcosystemMap() {
  const [selectedId, setSelectedId] = useState<string>('nextjs');
  const [layerFilter, setLayerFilter] = useState<LayerFilter>('all');

  const selectedNode = useMemo(
    () => ECOSYSTEM_NODES.find((n) => n.id === selectedId) ?? ECOSYSTEM_NODES[0],
    [selectedId]
  );

  // Deduplicated edges across nodes
  const edges = useMemo(() => {
    const list: { from: EcosystemNode; to: EcosystemNode; key: string }[] = [];
    const seen = new Set<string>();
    for (const node of ECOSYSTEM_NODES) {
      for (const targetId of node.connections) {
        const key = [node.id, targetId].sort().join('--');
        if (seen.has(key)) continue;
        seen.add(key);
        const target = ECOSYSTEM_NODES.find((n) => n.id === targetId);
        if (target) {
          list.push({ from: node, to: target, key });
        }
      }
    }
    return list;
  }, []);

  const connectedIds = useMemo(
    () => new Set([selectedNode.id, ...selectedNode.connections]),
    [selectedNode]
  );

  return (
    <section
      id="ecosystem"
      className="relative bg-[#FBFAF6] text-[#202820] py-20 sm:py-28 lg:py-32 border-t border-[#173E2B]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="font-tech text-xs uppercase tracking-[0.2em] text-[#527B50]">
              Chapter IV · Connected Tooling Graph
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2.15rem,4vw,3.45rem)] leading-[1.08] font-medium text-[#173E2B]">
              A connected ecosystem of technologies.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#667064]">
              No tool operates in isolation. Component libraries, compilers, browser profilers, and
              edge runtimes form an interdependent living web. Select any node to trace its links.
            </p>
          </div>
        </div>

        {/* Layer Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {LAYER_FILTERS.map((f) => {
            const active = layerFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setLayerFilter(f.id)}
                className={`px-4 py-2 rounded-full text-xs font-tech tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#173E2B] text-[#FBFAF6]'
                    : 'bg-[#F2EFE5] text-[#202820] hover:bg-[#DCE5CF]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Organic Map Canvas + Inspector Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Spatial Map */}
          <div className="lg:col-span-8 relative rounded-[32px] bg-[#F2EFE5] border border-[#173E2B]/12 overflow-hidden min-h-[460px] sm:min-h-[540px]">
            {/* Organic soft botanical background contours */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <ellipse
                cx="28"
                cy="45"
                rx="24"
                ry="38"
                fill="#DCE5CF"
                fillOpacity="0.45"
              />
              <ellipse
                cx="56"
                cy="48"
                rx="22"
                ry="35"
                fill="#B9D9E7"
                fillOpacity="0.22"
              />
              <ellipse
                cx="82"
                cy="60"
                rx="18"
                ry="32"
                fill="#A5BC85"
                fillOpacity="0.22"
              />

              {/* Curved Spline Connections */}
              {edges.map(({ from, to, key }) => {
                const isLinkedToSelected =
                  from.id === selectedNode.id || to.id === selectedNode.id;
                const midX = (from.x + to.x) / 2;
                const midY = (from.y + to.y) / 2 - 6;
                return (
                  <path
                    key={key}
                    d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                    fill="none"
                    stroke={isLinkedToSelected ? '#173E2B' : '#527B50'}
                    strokeWidth={isLinkedToSelected ? 0.55 : 0.22}
                    strokeOpacity={isLinkedToSelected ? 0.85 : 0.28}
                    strokeDasharray={isLinkedToSelected ? undefined : '1.2 1.2'}
                  />
                );
              })}
            </svg>

            {/* Zone Labels */}
            <div className="hidden sm:flex absolute top-4 inset-x-6 justify-between text-[11px] font-tech uppercase tracking-[0.16em] text-[#527B50]/85 pointer-events-none">
              <span>Interface &amp; Composition</span>
              <span>Build &amp; Verification</span>
              <span>Runtime &amp; Delivery</span>
            </div>

            {/* Interactive Nodes on Desktop/Tablet Canvas */}
            <div className="hidden sm:block relative w-full h-[540px]">
              {ECOSYSTEM_NODES.map((node) => {
                const isSelected = node.id === selectedNode.id;
                const isNeighbor = connectedIds.has(node.id);
                const matchesFilter = layerFilter === 'all' || node.layer === layerFilter;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-4 py-2.5 rounded-full border transition-all duration-200 whitespace-nowrap ${
                      isSelected
                        ? 'z-30 bg-[#173E2B] text-[#FBFAF6] border-[#173E2B] shadow-[0_14px_30px_rgba(23,62,43,0.28)] scale-105'
                        : isNeighbor && matchesFilter
                        ? 'z-20 bg-[#FBFAF6] text-[#173E2B] border-[#527B50] shadow-sm hover:scale-105'
                        : matchesFilter
                        ? 'z-10 bg-[#FBFAF6]/90 text-[#202820] border-[#173E2B]/18 hover:border-[#173E2B]/45'
                        : 'z-0 bg-[#FBFAF6]/40 text-[#667064]/50 border-[#173E2B]/10'
                    }`}
                  >
                    <span className="font-tech text-xs sm:text-sm font-medium">{node.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Organic Flow Fallback List (< 640px) */}
            <div className="sm:hidden p-5 grid grid-cols-2 gap-2.5">
              {ECOSYSTEM_NODES.filter(
                (n) => layerFilter === 'all' || n.layer === layerFilter
              ).map((node) => {
                const isSelected = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`text-left px-3.5 py-3 rounded-[16px] border transition-colors ${
                      isSelected
                        ? 'bg-[#173E2B] text-[#FBFAF6] border-[#173E2B]'
                        : 'bg-[#FBFAF6] text-[#202820] border-[#173E2B]/12'
                    }`}
                  >
                    <span className="block font-tech text-xs font-medium">{node.name}</span>
                    <span
                      className={`block text-[10px] mt-0.5 ${
                        isSelected ? 'text-[#DCE5CF]' : 'text-[#667064]'
                      }`}
                    >
                      {node.layerLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 4 Cols: Selected Technology Inspector */}
          <motion.aside
            key={selectedNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            aria-live="polite"
            className="lg:col-span-4 rounded-[32px] bg-[#173E2B] text-[#FBFAF6] p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="font-tech text-xs uppercase tracking-[0.16em] text-[#A5BC85]">
                {selectedNode.layerLabel}
              </p>
              <h3 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#FBFAF6]">
                {selectedNode.name}
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#DCE5CF]/75">
                    Architectural Role
                  </h4>
                  <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#F2EFE5]/90">
                    {selectedNode.role}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#FBFAF6]/15">
                  <h4 className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#A5BC85]">
                    Performance Leverage
                  </h4>
                  <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#FBFAF6]">
                    {selectedNode.performanceLeverage}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#FBFAF6]/15">
              <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#DCE5CF]/75 mb-3">
                Directly Connected In Graph
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedNode.connections.map((connId) => {
                  const target = ECOSYSTEM_NODES.find((n) => n.id === connId);
                  if (!target) return null;
                  return (
                    <button
                      key={connId}
                      type="button"
                      onClick={() => setSelectedId(connId)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#0F2B1D] border border-[#FBFAF6]/15 text-xs font-tech text-[#DCE5CF] hover:bg-[#FBFAF6] hover:text-[#173E2B] transition-colors"
                    >
                      <span>{target.name}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
