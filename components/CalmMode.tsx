"use client";

import { useState } from "react";
import scripts from "@/data/calm-scripts.json";

export default function CalmMode() {
  const [activeScript, setActiveScript] = useState<number | null>(null);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100 text-yellow-600 mb-4 animate-pulse">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Stay Calm. Stay Safe.</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Select a situation below for a respectful response script.
        </p>
      </div>

      <div className="space-y-4">
        {scripts.map((item, idx) => (
          <div 
            key={idx}
            className={`civic-card cursor-pointer transition-all duration-300 ${
              activeScript === idx 
                ? "ring-2 ring-civic-green shadow-lg scale-[1.02]" 
                : "hover:bg-gray-50 dark:hover:bg-neutral-800"
            }`}
            onClick={() => setActiveScript(activeScript === idx ? null : idx)}
          >
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-gray-800 dark:text-white">{item.title}</h3>
              <span className="text-gray-400 text-xl">
                {activeScript === idx ? "−" : "+"}
              </span>
            </div>
            
            {activeScript === idx && (
              <div className="mt-4 animate-in fade-in slide-in-from-top-2">
                <div className="bg-civic-green/10 p-4 rounded-xl border border-civic-green/20 mb-3">
                  <p className="text-lg font-medium text-civic-dark dark:text-civic-green-light font-serif italic">
                    "{item.script}"
                  </p>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-start gap-2">
                  <span className="text-civic-accent">💡</span>
                  {item.context}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
        <h4 className="font-bold text-blue-800 dark:text-blue-300 mb-2 text-sm">Golden Rules</h4>
        <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1 list-disc list-inside">
          <li>Keep your hands visible on the steering wheel.</li>
          <li>Do not argue or raise your voice.</li>
          <li>Do not touch the officer.</li>
          <li>If unsafe, drive to the nearest public place.</li>
        </ul>
      </div>
    </div>
  );
}
