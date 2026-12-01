"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Terminal, Activity, Star, Trophy, Award, Users } from "lucide-react";

// Number counting animation hook
function useCounter(end: number, decimals = 0, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(easeProgress * end);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(end);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return { count: count.toFixed(decimals), ref };
}

const LEETCODE_BARS = [42, 68, 55, 84, 72, 95, 63, 88, 76, 92, 81, 100];

export default function Achievements() {
  const leetcodeCount = useCounter(300, 0);

  const [dateStr, setDateStr] = useState("");
  useEffect(() => {
    setDateStr(new Date().toISOString());
    const interval = setInterval(() => setDateStr(new Date().toISOString()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="achievements" className="py-24 relative bg-[#020202] font-mono">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 border-b border-white/10 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <div className="text-[#E8293A] text-[10px] md:text-xs tracking-[0.2em] mb-2 flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              [ SYSTEM.METRICS ]
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tighter">
              Achievements &amp; <span className="text-[#E8293A]">Highlights</span>
            </h2>
          </div>
          <div className="text-[10px] text-white/40 text-left md:text-right flex flex-col gap-1">
            <div>SYS_TIME: {dateStr}</div>
            <div className="flex items-center md:justify-end gap-2 text-green-500">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              LIVE_STREAM: CONNECTED
            </div>
          </div>
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-min">
          
          {/* 1: INTELLIFY 4.0 (2nd Runner-Up) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-4 border border-white/10 bg-[#050505] p-6 relative flex flex-col min-h-[260px]"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="text-[10px] text-[#E8293A] tracking-widest uppercase">HACKATHON // INTELLIFY_4.0</div>
              <Trophy className="w-4 h-4 text-[#E8293A] opacity-70" />
            </div>

            <p className="text-white/50 text-xs mb-6 leading-relaxed">
              Secured 2nd Runner-Up position among 200+ participating teams with TruthLens.
            </p>

            <div className="bg-black/50 border border-white/5 p-3.5 rounded text-[11px] flex flex-col gap-2 mb-6">
              <div className="flex justify-between">
                <span className="text-white/40">POOL:</span>
                <span className="text-white">200+ Teams</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">PROJECT:</span>
                <span className="text-[#E8293A] font-bold">TruthLens</span>
              </div>
            </div>

            <div className="text-3xl md:text-4xl font-bold tracking-tighter text-[#E8293A] mt-auto">
              2ND RUNNER-UP
            </div>
          </motion.div>

          {/* 2: HACKATRON (Finalist) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="md:col-span-4 border border-white/10 bg-[#050505] p-6 relative flex flex-col min-h-[260px]"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="text-[10px] text-[#FF6B35] tracking-widest uppercase">HACKATHON // HACKATRON</div>
              <Activity className="w-4 h-4 text-[#FF6B35] opacity-70" />
            </div>

            <p className="text-white/50 text-xs mb-6 leading-relaxed">
              Selected as a finalist among 1,000+ participating teams at ABV-IIITM Gwalior.
            </p>

            <div className="bg-black/50 border border-white/5 p-3.5 rounded text-[11px] flex flex-col gap-2 mb-6">
              <div className="flex justify-between">
                <span className="text-white/40">POOL:</span>
                <span className="text-white">1,000+ Teams</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">PROJECT:</span>
                <span className="text-[#FF6B35] font-bold">TRAFF-IQ</span>
              </div>
            </div>

            <div className="text-3xl md:text-4xl font-bold tracking-tighter text-[#FF6B35] mt-auto">
              FINALIST
            </div>
          </motion.div>

          {/* 3: ODOO HACKATHON (Finalist) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 border border-white/10 bg-[#050505] p-6 relative flex flex-col min-h-[260px]"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="text-[10px] text-[#10B981] tracking-widest uppercase">COMPETITION // ODOO_HACKATHON</div>
              <Award className="w-4 h-4 text-[#10B981] opacity-70" />
            </div>

            <p className="text-white/50 text-xs mb-6 leading-relaxed">
              Finalist in a national-level competition with 20,000+ participants.
            </p>

            <div className="bg-black/50 border border-white/5 p-3.5 rounded text-[11px] flex flex-col gap-2 mb-6">
              <div className="flex justify-between">
                <span className="text-white/40">PARTICIPANTS:</span>
                <span className="text-white">20,000+</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">STATUS:</span>
                <span className="text-[#10B981] font-bold">[ FINALIST ]</span>
              </div>
            </div>

            <div className="text-3xl md:text-4xl font-bold tracking-tighter text-[#10B981] mt-auto">
              FINALIST
            </div>
          </motion.div>

          {/* 4: CODECHEF 3-STAR */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="md:col-span-6 border border-white/10 bg-[#050505] p-6 relative overflow-hidden flex flex-col min-h-[240px]"
          >
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="text-[10px] text-[#3b82f6] tracking-widest uppercase">COMPETITIVE_PROGRAMMING // CODECHEF</div>
              <Activity className="w-4 h-4 text-[#3b82f6] opacity-50" />
            </div>
            
            <p className="text-white/50 text-xs max-w-md mb-6 relative z-10">
              Achieved a 3-Star competitive programming rating on CodeChef through consistent contest participation.
            </p>

            {/* Rating Graph Visual */}
            <div className="flex-1 w-full relative mb-4 flex items-end justify-between px-2 gap-2 opacity-80">
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-50">
                <path d="M0 40 L0 35 L20 35 L20 25 L40 25 L40 30 L60 30 L60 15 L80 15 L80 5 L100 5 L100 40 Z" fill="rgba(59,130,246,0.15)" />
                <path d="M0 35 L20 35 L20 25 L40 25 L40 30 L60 30 L60 15 L80 15 L80 5 L100 5" fill="none" stroke="#3b82f6" strokeWidth="1" strokeLinejoin="round" />
                <circle cx="100" cy="5" r="2" fill="#3b82f6" className="animate-pulse" />
              </svg>
            </div>

            <div className="mt-auto relative z-10 flex items-end justify-between">
              <div>
                <div className="text-4xl md:text-5xl font-bold tracking-tighter text-[#3b82f6]">
                  3-STAR<span className="text-lg md:text-xl text-white/30 ml-2 font-normal">CODECHEF</span>
                </div>
              </div>
              <div className="flex gap-1 mb-1">
                 {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.25 + 0.3, type: "spring" }}
                    >
                      <Star className="w-7 h-7 md:w-8 md:h-8 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
                    </motion.div>
                 ))}
              </div>
            </div>
          </motion.div>

          {/* 5: LEETCODE 300+ PROBLEMS */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-6 border border-white/10 bg-[#050505] p-6 relative flex flex-col min-h-[240px]"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="text-[10px] text-[#f59e0b] tracking-widest uppercase">ALGO_THROUGHPUT // LEETCODE</div>
            </div>

            <p className="text-white/50 text-xs mb-auto">
              Solved more than 300 problems on LeetCode covering graphs, trees, dynamic programming, and core data structures.
            </p>

            {/* Bar Chart */}
            <div className="flex items-end h-16 gap-1 mt-6 mb-4">
              {LEETCODE_BARS.map((height, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-[#f59e0b] rounded-t-sm transition-all duration-1000 opacity-80"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>

            <div ref={leetcodeCount.ref}>
              <div className="text-4xl md:text-5xl font-bold tracking-tighter text-[#f59e0b]">
                {leetcodeCount.count}<span className="text-2xl text-white/40 ml-1">+</span>
                <span className="text-lg md:text-xl text-white/30 ml-2 font-normal">PROBLEMS</span>
              </div>
            </div>
          </motion.div>

          {/* 6: VAMMAM 2025 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="md:col-span-12 border border-white/10 bg-[#050505] p-6 relative flex flex-col min-h-[180px]"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="text-[10px] text-[#E8293A] tracking-widest uppercase">LEADERSHIP // VAMMAM_2025</div>
              <Users className="w-4 h-4 text-[#E8293A] opacity-70" />
            </div>

            <p className="text-white/50 text-xs mb-6">
              Served as Guest Management Lead for the 9th Prof. Vijaya Agarwala Memorial National Workshop at IIIT Vadodara.
            </p>

            <div className="mt-auto flex items-end justify-between">
              <div className="text-2xl md:text-3xl font-bold tracking-tighter text-white">
                Guest Management Lead
              </div>
              <span className="text-xs text-[#E8293A] border border-[#E8293A]/30 bg-[#E8293A]/10 px-3 py-1 rounded">
                AUG 2025
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
