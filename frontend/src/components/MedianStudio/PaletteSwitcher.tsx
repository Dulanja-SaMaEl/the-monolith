import React, { useState, useEffect, useRef } from 'react';
import {
  THEME_PALETTES,
  ThemePaletteId,
  getSavedPalette,
  applyPalette,
} from '../../lib/themePalettes';

export const PaletteSwitcher: React.FC = () => {
  const [activeId, setActiveId] = useState<ThemePaletteId>(() => getSavedPalette());
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    applyPalette(activeId);
  }, [activeId]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const current = THEME_PALETTES.find((p) => p.id === activeId) || THEME_PALETTES[0];

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 left-4 z-[85] font-mono text-xs select-none"
    >
      {open && (
        <div className="mb-2.5 w-72 rounded-2xl bg-white border border-black/15 shadow-2xl overflow-hidden animate-fade-in">
          <div className="px-3.5 py-2.5 bg-black text-median-cream flex items-center justify-between gap-2">
            <div>
              <span className="font-oswald text-xs font-bold uppercase tracking-widest block leading-none">
                Live Palette Lab
              </span>
              <span className="text-[9px] opacity-75">Instant 0ms preview across entire site</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-6 h-6 rounded-lg hover:bg-white/15 flex items-center justify-center text-sm"
              aria-label="Close palette switcher"
            >
              ×
            </button>
          </div>

          <div className="p-2 space-y-1.5 bg-median-cream/55">
            {THEME_PALETTES.map((pal) => {
              const isSelected = pal.id === activeId;
              return (
                <button
                  key={pal.id}
                  type="button"
                  onClick={() => {
                    setActiveId(pal.id);
                    applyPalette(pal.id);
                  }}
                  className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2.5 ${
                    isSelected
                      ? 'bg-white border-black shadow-sm ring-1 ring-black/15'
                      : 'bg-white/80 border-black/10 hover:border-black/40 hover:bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-oswald text-xs font-bold uppercase text-black truncate">
                        {pal.name}
                      </span>
                      {isSelected && (
                        <span className="px-1.5 py-0.2 rounded bg-black text-white text-[8px] font-bold uppercase">
                          Active
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] text-median-taupe block truncate mt-0.5">
                      {pal.subtitle}
                    </span>
                  </div>

                  {/* 3 Real Color Swatches */}
                  <div className="flex items-center -space-x-1 shrink-0">
                    {pal.swatches.map((hex, i) => (
                      <span
                        key={i}
                        className="w-4 h-4 rounded-full border border-black/25 shadow-sm"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Compact Floating Switch Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="px-3 py-2 rounded-full bg-white/95 backdrop-blur-md border border-black/20 hover:border-black shadow-lg hover:shadow-xl transition-all flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-black"
        title="Switch live color palette (Default / Palette 1 / 2 / 3)"
      >
        <span className="flex items-center -space-x-1">
          {current.swatches.map((hex, idx) => (
            <span
              key={idx}
              className="w-3.5 h-3.5 rounded-full border border-black/25"
              style={{ backgroundColor: hex }}
            />
          ))}
        </span>
        <span>{current.shortLabel}</span>
        <span className="text-[9px] opacity-60">{open ? '▼' : '▲'}</span>
      </button>
    </div>
  );
};
