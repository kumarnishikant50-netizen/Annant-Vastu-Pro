import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { vastuZones32, vastuZones16, VastuZone, getIndividualMarmaData } from '../lib/vastuData';
import { X, Info, Sparkles, Compass, CheckCircle2, XCircle, ArrowLeft } from 'lucide-react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';

function getWedgePath(startAngle: number, endAngle: number, radius: number = 50) {
  const cx = 50;
  const cy = 50;
  const startRad = (startAngle - 90) * Math.PI / 180;
  const endRad = (endAngle - 90) * Math.PI / 180;

  const x1 = cx + radius * Math.cos(startRad);
  const y1 = cy + radius * Math.sin(startRad);
  const x2 = cx + radius * Math.cos(endRad);
  const y2 = cy + radius * Math.sin(endRad);

  return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;
}

export default function VastuChakra() {
  const [mode, setMode] = useState<'16' | '32'>('16');
  const [selectedZone, setSelectedZone] = useState<VastuZone | null>(null);
  const [showMarmas, setShowMarmas] = useState(false);
  const [showEnergyFlow, setShowEnergyFlow] = useState(false);

  const currentZones = mode === '16' ? vastuZones16 : vastuZones32;
  const wedges = currentZones.filter(z => z.id !== 'CENTER');
  const angleStep = mode === '16' ? 22.5 : 11.25;
  const baseStartAngle = mode === '16' ? -11.25 : -45;

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-[80vh]">
      {/* Left: Interactive Circular Grid */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="text-center mb-6 w-full relative">
          <div className="absolute left-0 top-0">
            <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Link>
          </div>
          <h1 className="text-3xl font-serif text-amber-50 mb-2">Vastu Purusha Mandala</h1>
          <p className="text-zinc-400 text-sm">Interactive {mode === '16' ? '16 Zones' : '32 Entrances'} Chakra</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <div className="bg-zinc-900/50 p-1 rounded-xl border border-zinc-800/50 inline-flex">
            <button
              onClick={() => { setMode('16'); setSelectedZone(null); }}
              className={clsx(
                "px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                mode === '16' ? "bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/20" : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              16 Zones (Maha Vastu)
            </button>
            <button
              onClick={() => { setMode('32'); setSelectedZone(null); }}
              className={clsx(
                "px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                mode === '32' ? "bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/20" : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              32 Entrances (Pada)
            </button>
          </div>
          <button
            onClick={() => setShowMarmas(!showMarmas)}
            className={clsx(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 border",
              showMarmas ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-zinc-900/50 text-zinc-400 border-zinc-800/50 hover:text-zinc-200"
            )}
          >
            {showMarmas ? 'Hide Marma Points' : 'Show Marma Points'}
          </button>
          <button
            onClick={() => setShowEnergyFlow(!showEnergyFlow)}
            className={clsx(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 border",
              showEnergyFlow ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/30" : "bg-zinc-900/50 text-zinc-400 border-zinc-800/50 hover:text-zinc-200"
            )}
          >
            {showEnergyFlow ? 'Hide Energy Flow' : 'Show Energy Flow'}
          </button>
        </div>

        <div className="relative w-full max-w-[600px] aspect-square p-4 flex items-center justify-center">
          {/* Background decorative rotation */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-[1px] border-amber-500/20 rounded-full border-dashed"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
            className="absolute inset-8 border-[1px] border-indigo-500/20 rounded-full border-dashed"
          />

          {/* SVG Circular Chakra */}
          <svg viewBox="-5 -5 110 110" className="w-full h-full drop-shadow-[0_0_30px_rgba(245,158,11,0.15)] overflow-visible">
            <style>
              {`
                @keyframes energyFlowOut {
                  from { stroke-dashoffset: 12; }
                  to { stroke-dashoffset: 0; }
                }
                .energy-line {
                  stroke-dasharray: 2 10;
                  animation: energyFlowOut 1s linear infinite;
                  stroke-linecap: round;
                }
              `}
            </style>
            {/* Wedges */}
            {wedges.map((zone, index) => {
              const startAngle = baseStartAngle + (index * angleStep);
              const endAngle = startAngle + angleStep;
              const midAngle = startAngle + (angleStep / 2);
              
              const isSelected = selectedZone?.id === zone.id;
              
              // Calculate text position (radius 35)
              const textR = 35;
              const textRad = (midAngle - 90) * Math.PI / 180;
              const textX = 50 + textR * Math.cos(textRad);
              const textY = 50 + textR * Math.sin(textRad);
              
              // Rotate text to face outward
              const textRotation = midAngle > 90 && midAngle < 270 ? midAngle + 180 : midAngle;

              return (
                <g 
                  key={zone.id} 
                  onClick={() => setSelectedZone(zone)}
                  className="cursor-pointer group transition-all duration-300 origin-center"
                  style={{ transformOrigin: '50px 50px' }}
                >
                  <path 
                    d={getWedgePath(startAngle, endAngle, 50)} 
                    className={clsx(
                      "stroke-zinc-900 stroke-[0.2] transition-all duration-300",
                      zone.color,
                      isSelected ? "opacity-100" : "opacity-60 group-hover:opacity-80"
                    )}
                  />
                  {/* Inner ring path to create a donut effect (hiding the center tips) */}
                  <path 
                    d={getWedgePath(startAngle, endAngle, 15)} 
                    className="fill-zinc-950 stroke-zinc-900 stroke-[0.2]"
                  />
                  
                  <text 
                    x={textX} 
                    y={textY} 
                    textAnchor="middle" 
                    dominantBaseline="middle"
                    transform={`rotate(${textRotation}, ${textX}, ${textY})`}
                    className={clsx(
                      "text-[2.5px] font-medium transition-all duration-300 pointer-events-none",
                      isSelected ? "fill-white font-bold text-[3px]" : "fill-zinc-300 group-hover:fill-white"
                    )}
                  >
                    {zone.id}
                  </text>
                </g>
              );
            })}

            {/* Energy Flow Lines */}
            {showEnergyFlow && (
              <g className="energy-flow">
                {wedges.map((zone, index) => {
                  const startAngle = baseStartAngle + (index * angleStep);
                  const midAngle = startAngle + (angleStep / 2);
                  const rad = (midAngle - 90) * Math.PI / 180;
                  
                  const r1 = 16; // Start just outside Brahmasthan
                  const r2 = 48; // End near the outer edge
                  const x1 = 50 + r1 * Math.cos(rad);
                  const y1 = 50 + r1 * Math.sin(rad);
                  const x2 = 50 + r2 * Math.cos(rad);
                  const y2 = 50 + r2 * Math.sin(rad);

                  const strokeColor = 
                    zone.effect === 'Positive' ? 'stroke-emerald-400' :
                    zone.effect === 'Negative' ? 'stroke-rose-400' :
                    zone.effect === 'Sensitive' ? 'stroke-red-400' :
                    'stroke-amber-400';

                  return (
                    <line
                      key={`energy-${zone.id}`}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      strokeWidth="0.8"
                      className={clsx("energy-line pointer-events-none opacity-60", strokeColor)}
                    />
                  );
                })}
              </g>
            )}

            {/* Center Brahmasthan */}
            <g 
              onClick={() => setSelectedZone(currentZones.find(z => z.id === 'CENTER')!)}
              className="cursor-pointer group transition-all duration-300 origin-center"
              style={{ transformOrigin: '50px 50px' }}
            >
              <circle cx="50" cy="50" r="15" className={clsx(
                "stroke-amber-500/50 stroke-[0.5] transition-all duration-300",
                selectedZone?.id === 'CENTER' ? "fill-amber-500/20" : "fill-zinc-950 group-hover:fill-zinc-900"
              )} />
              <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" className={clsx(
                "text-[3px] font-serif tracking-widest transition-all duration-300 pointer-events-none",
                selectedZone?.id === 'CENTER' ? "fill-amber-400 font-bold" : "fill-amber-500/80 group-hover:fill-amber-400"
              )}>
                BRAHMASTHAN
              </text>
            </g>

            {/* Marma Points */}
            {showMarmas && (
              <g className="marma-points">
                {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => {
                  return [22, 36].map(r => {
                    const rad = (angle - 90) * Math.PI / 180;
                    const cx = 50 + r * Math.cos(rad);
                    const cy = 50 + r * Math.sin(rad);
                    return (
                      <circle
                        key={`${angle}-${r}`}
                        cx={cx}
                        cy={cy}
                        r="1.5"
                        onClick={(e) => { e.stopPropagation(); setSelectedZone(getIndividualMarmaData(angle, r)); }}
                        className={clsx(
                          "cursor-pointer transition-all duration-300",
                          selectedZone?.id.startsWith('MARMA') ? "fill-red-400 stroke-red-500 stroke-[0.5]" : "fill-red-500/80 hover:fill-red-400 animate-pulse"
                        )}
                      />
                    );
                  });
                })}
              </g>
            )}

            {/* Direction Labels (N, E, S, W) */}
            <text x="50" y="-2" textAnchor="middle" className="fill-amber-500 text-[4px] font-serif font-bold">NORTH</text>
            <text x="102" y="50" textAnchor="start" dominantBaseline="middle" className="fill-emerald-500 text-[4px] font-serif font-bold">EAST</text>
            <text x="50" y="102" textAnchor="middle" dominantBaseline="hanging" className="fill-rose-500 text-[4px] font-serif font-bold">SOUTH</text>
            <text x="-2" y="50" textAnchor="end" dominantBaseline="middle" className="fill-indigo-500 text-[4px] font-serif font-bold">WEST</text>
          </svg>
        </div>

        {/* Legend Section */}
        <div className="w-full max-w-[600px] mt-8 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl p-5">
          <h3 className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-500" /> Energy & Color Legend
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-zinc-800/30 transition-colors">
              <div className="w-3 h-3 rounded-full bg-emerald-500/50 border border-emerald-500 mt-1 shrink-0"></div>
              <div>
                <span className="text-xs font-medium text-emerald-400 block mb-0.5">Positive Zone</span>
                <span className="text-[10px] text-zinc-500 leading-tight block">Beneficial areas for main activities. Enhances growth, wealth, and peace.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-zinc-800/30 transition-colors">
              <div className="w-3 h-3 rounded-full bg-rose-500/50 border border-rose-500 mt-1 shrink-0"></div>
              <div>
                <span className="text-xs font-medium text-rose-400 block mb-0.5">Negative Zone</span>
                <span className="text-[10px] text-zinc-500 leading-tight block">Areas of disposal or low energy. Best used for toilets, dustbins, or heavy storage.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-zinc-800/30 transition-colors">
              <div className="w-3 h-3 rounded-full bg-amber-500/50 border border-amber-500 mt-1 shrink-0"></div>
              <div>
                <span className="text-xs font-medium text-amber-400 block mb-0.5">Mixed Effect</span>
                <span className="text-[10px] text-zinc-500 leading-tight block">Neutral zones that yield results based on usage. Requires careful balancing.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-zinc-800/30 transition-colors">
              <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-500 animate-pulse mt-1 shrink-0"></div>
              <div>
                <span className="text-xs font-medium text-red-400 block mb-0.5">Marma (Sensitive)</span>
                <span className="text-[10px] text-zinc-500 leading-tight block">Vital energy points of the Vastu Purusha. Must be kept completely free of heavy objects or pillars.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Details Panel */}
      <div className="w-full lg:w-[400px] xl:w-[450px] relative">
        <AnimatePresence mode="wait">
          {selectedZone ? (
            <motion.div
              key={selectedZone.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className={clsx(
                "bg-zinc-900/80 backdrop-blur-xl border rounded-2xl p-6 shadow-2xl sticky top-24",
                selectedZone.id.startsWith('MARMA') ? "border-red-500/50 shadow-red-500/10" : "border-zinc-800"
              )}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className={clsx(
                      "text-3xl font-serif",
                      selectedZone.id.startsWith('MARMA') ? "text-red-400" : "text-amber-400"
                    )}>{selectedZone.id.split('-')[0]}</h2>
                    <span className="px-2 py-1 rounded-md bg-zinc-800 text-xs font-medium text-zinc-300 border border-zinc-700">
                      {selectedZone.direction}
                    </span>
                  </div>
                  <p className="text-xl text-zinc-200 font-serif">{selectedZone.name}</p>
                </div>
                <button 
                  onClick={() => setSelectedZone(null)}
                  className="p-1 text-zinc-500 hover:text-zinc-300 transition-colors bg-zinc-800/50 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50 flex items-center justify-between">
                  <span className="text-sm text-zinc-400 uppercase tracking-wider">Energy Effect</span>
                  <span className={clsx(
                    "px-3 py-1 rounded-full text-sm font-medium border",
                    selectedZone.effect === 'Positive' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                    selectedZone.effect === 'Negative' ? "bg-rose-500/10 text-rose-400 border-rose-500/20" :
                    selectedZone.effect === 'Sensitive' ? "bg-red-500/10 text-red-400 border-red-500/20 animate-pulse" :
                    "bg-amber-500/10 text-amber-400 border-amber-500/20"
                  )}>
                    {selectedZone.effect}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-zinc-300 flex items-center gap-2 mb-2">
                    <Info className={clsx("w-4 h-4", selectedZone.id.startsWith('MARMA') ? "text-red-400" : "text-indigo-400")} /> Description & Impact
                  </h3>
                  <p className={clsx(
                    "text-sm text-zinc-400 leading-relaxed p-4 rounded-xl border",
                    selectedZone.id.startsWith('MARMA') ? "bg-red-500/5 border-red-500/10" : "bg-indigo-500/5 border-indigo-500/10"
                  )}>
                    {selectedZone.description}
                  </p>
                </div>

                {selectedZone.dos && selectedZone.dos.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-emerald-400 flex items-center gap-2 mb-3">
                      <CheckCircle2 className="w-4 h-4" /> Recommended (Do's)
                    </h3>
                    <ul className="space-y-2">
                      {selectedZone.dos.map((item, i) => (
                        <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 mt-1.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedZone.donts && selectedZone.donts.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-rose-400 flex items-center gap-2 mb-3">
                      <XCircle className="w-4 h-4" /> Avoid (Don'ts)
                    </h3>
                    <ul className="space-y-2">
                      {selectedZone.donts.map((item, i) => (
                        <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500/50 mt-1.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-medium text-amber-400 flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4" /> Recommended Remedies
                  </h3>
                  <ul className="space-y-2">
                    {selectedZone.remedies.map((item, i) => (
                      <li key={i} className="text-sm text-zinc-300 flex items-start gap-2 bg-amber-500/5 p-3 rounded-xl border border-amber-500/10">
                        <span className="text-amber-500 text-xs mt-0.5 shrink-0">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex flex-col items-center justify-center text-center p-8 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl border-dashed"
            >
              <Compass className="w-16 h-16 text-zinc-700 mb-4" />
              <h3 className="text-lg font-medium text-zinc-300 mb-2">Select a Zone</h3>
              <p className="text-sm text-zinc-500">
                Click on any of the {mode === '16' ? '16 zones' : '32 entrances'} in the Vastu Chakra to reveal its cosmic significance, effects, and remedies.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
