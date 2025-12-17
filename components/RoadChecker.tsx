"use client";

import { useState, useMemo } from "react";
import roadData from "@/data/road-documents.json";

type Agency = "FRSC" | "Police" | "VIO" | "Customs";
type VehicleType = "Private" | "Commercial";

export default function RoadChecker() {
  const [agency, setAgency] = useState<Agency>("FRSC");
  const [vehicleType, setVehicleType] = useState<VehicleType>("Private");

  const currentRule = useMemo(() => {
    return roadData.find(
      (r) => r.agency === agency && r.vehicle_type === vehicleType
    );
  }, [agency, vehicleType]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="civic-card mb-8">
        <h2 className="text-xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          Who stopped you?
        </h2>
        
        {/* Agency Selection */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {(["FRSC", "Police", "VIO", "Customs"] as Agency[]).map((a) => (
            <button
              key={a}
              onClick={() => setAgency(a)}
              className={`py-3 px-2 rounded-xl text-sm font-bold transition-all ${
                agency === a
                  ? "bg-civic-green text-white shadow-md scale-105"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-neutral-800 dark:text-gray-400"
              }`}
            >
              {a}
            </button>
          ))}
        </div>

        {/* Vehicle Type Selection */}
        <div className="flex justify-center gap-4 mb-2">
          {(["Private", "Commercial"] as VehicleType[]).map((v) => (
            <button
              key={v}
              onClick={() => setVehicleType(v)}
              className={`py-2 px-6 rounded-full text-sm font-medium transition-all ${
                vehicleType === v
                  ? "bg-civic-green dark:bg-civic-dark text-white ring-2 ring-civic-green-light"
                  : "bg-transparent border border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400"
              }`}
            >
              {v} Vehicle
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {currentRule && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Allowed */}
          <div className="civic-card border-l-4 border-l-green-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Allowed to Request
              </h3>
            </div>
            <ul className="space-y-3">
              {currentRule.allowed.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not Allowed */}
          <div className="civic-card border-l-4 border-l-red-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                NOT Allowed
              </h3>
            </div>
            <ul className="space-y-3">
              {currentRule.not_allowed.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <p className="text-center text-xs text-gray-500 mt-4">
            * Based on current Nigerian traffic laws and official agency guidelines.
          </p>
        </div>
      )}
    </div>
  );
}
