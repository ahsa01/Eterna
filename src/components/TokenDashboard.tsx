
'use client';

import React, { useState, useEffect } from 'react';
import {
  Globe,
  Twitter,
  MessageCircle,
  Zap,
  SlidersHorizontal,
  ShieldCheck,
  Flame,
} from 'lucide-react';

// ------------------------------------
// TYPES
// ------------------------------------
interface TokenInfo {
  id: string;
  label: string;
  slug: string;
  icon: string;
  cap: number;
  elapsed: string;
  vol: number;
  tx: number;
  tags: string[];
  delta: {
    five: number;
    hour: number;
  };
  focus?: boolean;
}

// ------------------------------------
// HELPERS
// ------------------------------------
const compactNumber = (n: number) => {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
};

// ------------------------------------
// TOKEN ITEM CARD
// ------------------------------------
const TokenCard = ({ data }: { data: TokenInfo }) => {
  const rise5 = data.delta.five >= 0;
  const rise1h = data.delta.hour >= 0;

  return (
    <div
      className={`
        relative mb-3 rounded-xl p-3 border transition-colors
        cursor-pointer group
        ${
          data.focus
            ? 'bg-[#10121a] border-blue-900/40 shadow-[0_0_12px_rgba(30,58,138,0.25)]'
            : 'bg-[#0a0b0f] border-gray-800/50 hover:border-gray-700 hover:bg-[#15161b]'
        }
      `}
    >
      {/* Top Row: Icon + Info */}
      <div className="flex gap-3 mb-2">
        <div className="relative w-12 h-12 flex-shrink-0">
          <img
            src={data.icon}
            alt={data.label}
            className="w-full h-full object-cover rounded-md bg-gray-800 transition-transform group-hover:scale-105"
          />
          <span className="absolute -right-1 -bottom-1 p-0.5 bg-gray-900 rounded-full">
            <span className="block w-3 h-3 rounded-full bg-green-500 border border-black" />
          </span>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="min-w-0">
              <p className="font-bold text-gray-200 text-sm truncate">
                {data.slug}
              </p>
              <p className="text-xs text-gray-500 truncate max-w-[100px]">
                {data.label}
              </p>
            </div>

            <p className="text-sm text-blue-400 font-mono font-bold">
              MC {compactNumber(data.cap)}
            </p>
          </div>
        </div>
      </div>

      {/* Middle Row: Time, Socials, Volumes */}
      <div className="flex justify-between mb-2 text-xs">
        <div className="flex items-center gap-2 text-green-400 font-mono">
          <span>{data.elapsed}</span>

          <div className="flex gap-1 text-gray-500">
            <Globe size={12} className="hover:text-gray-300 cursor-pointer" />
            <Twitter size={12} className="hover:text-blue-400 cursor-pointer" />
            <MessageCircle
              size={12}
              className="hover:text-blue-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="text-[10px] text-gray-400 font-mono flex flex-col items-end leading-tight">
          <div className="flex items-center gap-1">
            <span className="opacity-50">V</span>
            <span className="text-white">{compactNumber(data.vol)}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="opacity-50">Tx</span>
            <span className="text-white">{data.tx}</span>
          </div>
        </div>
      </div>

      {/* Bottom Grid: % changes */}
      <div className="grid grid-cols-4 gap-1 text-[10px] font-mono border-t border-gray-800/50 pt-2">
        <div
          className={`flex items-center gap-1 ${
            rise5 ? 'text-green-400' : 'text-red-400'
          }`}
        >
          <span className="opacity-50">5m</span>
          {Math.abs(data.delta.five).toFixed(2)}%
        </div>

        <div
          className={`flex items-center gap-1 ${
            rise1h ? 'text-green-400' : 'text-red-400'
          }`}
        >
          <span className="opacity-50">1h</span>
          {Math.abs(data.delta.hour).toFixed(2)}%
        </div>

        <div className="col-span-2 flex justify-end gap-2 text-gray-500">
          <span className="flex items-center gap-0.5 text-red-400">
            <Flame size={10} /> 1
          </span>
          <span className="flex items-center gap-0.5 text-green-400">
            <ShieldCheck size={10} /> 0
          </span>
        </div>
      </div>

      {/* Progress Line */}
      <div className="absolute bottom-0 left-2 right-2 h-[2px] bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full w-1/3 ${
            data.focus ? 'bg-blue-500/50' : 'bg-green-500/50'
          }`}
        />
      </div>
    </div>
  );
};

// ------------------------------------
// COLUMN TITLE
// ------------------------------------
const ColumnHeader = ({ title, count }: { title: string; count?: number }) => {
  return (
    <div className="flex items-center justify-between mb-4 px-1">
      <div className="flex items-center gap-2">
        <h2 className="text-sm font-bold text-gray-200">{title}</h2>

        {count !== undefined && (
          <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-800/50 px-1.5 py-0.5 rounded">
            <Zap size={10} className="text-yellow-500" />
            {count}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex bg-gray-900 border border-gray-800 rounded-md p-0.5">
          <button className="px-1.5 py-0.5 text-[10px] bg-gray-800 text-blue-400 shadow-sm font-mono rounded">
            P1
          </button>
          <button className="px-1.5 py-0.5 text-[10px] text-gray-500 font-mono hover:text-gray-300">
            P2
          </button>
          <button className="px-1.5 py-0.5 text-[10px] text-gray-500 font-mono hover:text-gray-300">
            P3
          </button>
        </div>

        <SlidersHorizontal
          size={14}
          className="text-gray-500 hover:text-gray-300 cursor-pointer"
        />
      </div>
    </div>
  );
};

// ------------------------------------
// MAIN DASHBOARD
// ------------------------------------
export default function TokenDashboard() {
  const [colA, setColA] = useState<TokenInfo[]>([]);
  const [colB, setColB] = useState<TokenInfo[]>([]);
  const [colC, setColC] = useState<TokenInfo[]>([]);

  // Random token generator
  const generateList = (tag: string, highlight = false): TokenInfo[] => {
    const pool = [
      'Pepe',
      'Doge',
      'Shiba',
      'Floki',
      'Bonk',
      'Wif',
      'Popcat',
      'Mog',
      'Brett',
      'Andy',
      'Wolf',
      'Trump',
      'Biden',
      'Cat',
      'Moon',
    ];

    return Array.from({ length: 10 }).map((_, idx) => {
      const base = pool[Math.floor(Math.random() * pool.length)];
      const final = Math.random() > 0.5 ? `${base} Inu` : base;

      return {
        id: `${tag}-${idx}`,
        label: `${final} on Sol`,
        slug: final.split(' ')[0].toUpperCase(),
        icon: `https://api.dicebear.com/7.x/avataaars/svg?seed=${tag}${idx}`,
        cap: Math.floor(Math.random() * 500_000) + 5_000,
        elapsed: `${Math.floor(Math.random() * 58) + 1}m`,
        vol: Math.floor(Math.random() * 10_000) + 500,
        tx: Math.floor(Math.random() * 120),
        tags: [],
        delta: {
          five: parseFloat((Math.random() * 20 - 10).toFixed(2)),
          hour: parseFloat((Math.random() * 80 - 20).toFixed(2)),
        },
        focus: highlight,
      };
    });
  };

  // Initial load
  useEffect(() => {
    setColA(generateList('A'));
    setColB(generateList('B', true));
    setColC(generateList('C'));
  }, []);

  // Periodic live updates
  useEffect(() => {
    const tick = setInterval(() => {
      const update = (arr: TokenInfo[]) =>
        arr.map((t) => {
          if (Math.random() > 0.6) {
            const diff = (Math.random() - 0.5) * 2;

            return {
              ...t,
              cap: Math.max(1000, t.cap * (1 + diff / 100)),
              vol: t.vol + Math.floor(Math.random() * 150),
              tx: t.tx + (Math.random() > 0.7 ? 1 : 0),
              delta: {
                five: parseFloat((t.delta.five + diff).toFixed(2)),
                hour: parseFloat((t.delta.hour + diff).toFixed(2)),
              },
            };
          }
          return t;
        });

      setColA((p) => update(p));
      setColB((p) => update(p));
      setColC((p) => update(p));
    }, 2000);

    return () => clearInterval(tick);
  }, []);

  return (
    <div className="p-4 w-full h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[1600px] mx-auto">

        {/* Column 1 */}
        <div className="flex flex-col">
          <ColumnHeader title="New Pairs" count={colA.length} />
          {colA.map((t) => (
            <TokenCard key={t.id} data={t} />
          ))}
        </div>

        {/* Column 2 */}
        <div className="flex flex-col border-x border-gray-800/30 px-2 md:px-4">
          <ColumnHeader title="Final Stretch" count={colB.length} />
          {colB.map((t) => (
            <TokenCard key={t.id} data={t} />
          ))}
        </div>

        {/* Column 3 */}
        <div className="flex flex-col">
          <ColumnHeader title="Migrated" count={colC.length} />
          {colC.map((t) => (
            <TokenCard key={t.id} data={t} />
          ))}
        </div>

      </div>
    </div>
  );
}
