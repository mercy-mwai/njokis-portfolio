"use client";

import { motion } from "motion/react";


const lines = [
  [["Route", "text-yellow-300"], ["::", "text-gray-400"], ["get", "text-blue-300"], ["(", "text-gray-400"], ["'/developer'", "text-green-300"], [", ", "text-gray-400"], ["fn", "text-purple-300"], [" () => [", "text-gray-400"]],
  [["  'name'", "text-green-300"], [" => ", "text-gray-400"], ["'Njoki Mwai'", "text-amber-200"], [",", "text-gray-400"]],
  [["  'role'", "text-green-300"], [" => ", "text-gray-400"], ["'Backend Developer'", "text-amber-200"], [",", "text-gray-400"]],
  [["  'stack'", "text-green-300"], [" => [", "text-gray-400"], ["'Laravel'", "text-amber-200"], [", ", "text-gray-400"], ["'Node.js'", "text-amber-200"], [",", "text-gray-400"]],
  [["    'PostgreSQL'", "text-amber-200"], [", ", "text-gray-400"], ["'Next.js'", "text-amber-200"], ["],", "text-gray-400"]],
  [["  'learning'", "text-green-300"], [" => ", "text-gray-400"], ["'Java'", "text-amber-200"], [",", "text-gray-400"]],
  [["  'open_to_work'", "text-green-300"], [" => ", "text-gray-400"], ["true", "text-pink-300"], [",", "text-gray-400"]],
  [["]);", "text-gray-400"]],
];

export default function HeroCard() {
  return (
    <motion.div
      className="hidden lg:flex justify-center"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      {/* gentle floating loop */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full max-w-lg"
      >
        {/* glow behind the card */}
        <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 opacity-30 blur-2xl" />

        <div className="relative rounded-xl border border-white/15 bg-gray-950/80 backdrop-blur-md shadow-2xl overflow-hidden">
          {/* window bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-3 text-xs text-gray-400">routes/api.php</span>
          </div>

          {/* code */}
          <pre className="p-5 text-sm leading-7 font-mono overflow-x-auto">
            <code>
              {lines.map((line, i) => (
                <div key={i} className="flex">
                  <span className="w-6 mr-3 select-none text-right text-gray-600">
                    {i + 1}
                  </span>
                  <span className="whitespace-pre">
                    {line.map(([text, color], j) => (
                      <span key={j} className={color}>
                        {text}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </motion.div>
    </motion.div>
  );
}