"use client";

import { useState, useEffect } from "react";
import rules2025 from "@/data/tax-rules-2025.json";
import rules2026 from "@/data/tax-rules-2026.json";

// Define a union type for the rules
type TaxRules = {
  year: number;
  description: string;
  has_cra: boolean;
  cra_fixed?: number;
  cra_percentage?: number;
  cra_gross_percentage?: number;
  has_rent_relief: boolean;
  rent_relief_limit?: number;
  rent_relief_rate?: number;
  bands: { limit: number; rate: number }[];
};

export default function TaxCalculator() {
  const [year, setYear] = useState<2025 | 2026>(2025);
  const [monthlyGross, setMonthlyGross] = useState<string>("");
  const [pensionRate, setPensionRate] = useState<string>("8");
  const [nhf, setNhf] = useState<boolean>(false);
  
  // Additional Reliefs
  const [nhis, setNhis] = useState<string>("");
  const [lifeAssurance, setLifeAssurance] = useState<string>("");

  // New fields for 2026
  const [annualRent, setAnnualRent] = useState<string>("");
  const [capitalGains, setCapitalGains] = useState<string>("");
  
  const [result, setResult] = useState<{
    annualGross: number;
    totalIncome: number; // Gross + Capital Gains
    reliefs: {
      cra: number;
      pension: number;
      nhf: number;
      rent: number;
      nhis: number;
      lifeAssurance: number;
    };
    taxableIncome: number;
    annualTax: number;
    monthlyTax: number;
    takeHome: number;
  } | null>(null);

  const rules: TaxRules = year === 2025 ? rules2025 : rules2026;

  useEffect(() => {
    calculateTax();
  }, [year, monthlyGross, pensionRate, nhf, annualRent, capitalGains, nhis, lifeAssurance]);

  const calculateTax = () => {
    const gross = parseFloat(monthlyGross.replace(/,/g, "")) || 0;
    if (gross <= 0) {
      setResult(null);
      return;
    }

    const annualGross = gross * 12;
    const capGains = year === 2026 ? (parseFloat(capitalGains.replace(/,/g, "")) || 0) : 0;
    const totalIncome = annualGross + capGains;
    
    // 1. Calculate Reliefs
    let cra = 0;
    if (rules.has_cra && rules.cra_fixed && rules.cra_percentage && rules.cra_gross_percentage) {
      const craFixed = Math.max(rules.cra_fixed, annualGross * rules.cra_percentage);
      const craVariable = annualGross * rules.cra_gross_percentage;
      cra = craFixed + craVariable;
    }

    let rentRelief = 0;
    if (rules.has_rent_relief && rules.rent_relief_limit && rules.rent_relief_rate) {
      const rent = parseFloat(annualRent.replace(/,/g, "")) || 0;
      rentRelief = Math.min(rules.rent_relief_limit, rent * rules.rent_relief_rate);
    }

    const pension = annualGross * ((parseFloat(pensionRate) || 0) / 100);
    const nhfAmount = nhf ? annualGross * 0.025 : 0;
    const nhisAmount = parseFloat(nhis.replace(/,/g, "")) || 0;
    const lifeAssuranceAmount = parseFloat(lifeAssurance.replace(/,/g, "")) || 0;
    
    const totalRelief = cra + pension + nhfAmount + rentRelief + nhisAmount + lifeAssuranceAmount;
    
    // 2. Taxable Income
    const taxableIncome = Math.max(0, totalIncome - totalRelief);
    
    // 3. Calculate Tax based on Bands
    let tax = 0;
    let tempTaxable = taxableIncome;

    for (const band of rules.bands) {
      if (tempTaxable <= 0) break;
      
      const taxableAtThisBand = Math.min(tempTaxable, band.limit);
      tax += taxableAtThisBand * band.rate;
      tempTaxable -= taxableAtThisBand;
    }

    setResult({
      annualGross,
      totalIncome,
      reliefs: {
        cra,
        pension,
        nhf: nhfAmount,
        rent: rentRelief,
        nhis: nhisAmount,
        lifeAssurance: lifeAssuranceAmount
      },
      taxableIncome,
      annualTax: tax,
      monthlyTax: tax / 12,
      takeHome: (totalIncome / 12) - (tax / 12) - (pension / 12) - (nhfAmount / 12)
    });
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="civic-card mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">PAYE Calculator</h2>
            <p className="text-xs text-gray-500">{rules.description}</p>
          </div>
          <div className="flex bg-gray-100 dark:bg-neutral-800 rounded-lg p-1 shrink-0">
            <button
              onClick={() => setYear(2025)}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                year === 2025 ? "bg-white dark:bg-neutral-700 shadow text-civic-green" : "text-gray-500"
              }`}
            >
              2025
            </button>
            <button
              onClick={() => setYear(2026)}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                year === 2026 ? "bg-white dark:bg-neutral-700 shadow text-civic-green" : "text-gray-500"
              }`}
            >
              2026
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="civic-label">Monthly Gross Income (₦)</label>
            <input
              type="number"
              value={monthlyGross}
              onChange={(e) => setMonthlyGross(e.target.value)}
              placeholder="e.g. 350000"
              className="civic-input"
            />
          </div>

          {year === 2026 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2">
              <div>
                <label className="civic-label">Annual Rent Paid (₦)</label>
                <input
                  type="number"
                  value={annualRent}
                  onChange={(e) => setAnnualRent(e.target.value)}
                  placeholder="For Rent Relief"
                  className="civic-input"
                />
                <p className="text-xs text-gray-500 mt-1">Relief: Lower of ₦500k or 20% of rent.</p>
              </div>
              <div>
                <label className="civic-label">Capital Gains (₦)</label>
                <input
                  type="number"
                  value={capitalGains}
                  onChange={(e) => setCapitalGains(e.target.value)}
                  placeholder="Profit from asset sales"
                  className="civic-input"
                />
                <p className="text-xs text-gray-500 mt-1">Now taxed with income.</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="civic-label">Pension (%)</label>
              <input
                type="number"
                value={pensionRate}
                onChange={(e) => setPensionRate(e.target.value)}
                className="civic-input"
              />
            </div>
            <div className="flex items-center pt-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={nhf}
                  onChange={(e) => setNhf(e.target.checked)}
                  className="w-5 h-5 rounded text-civic-green focus:ring-civic-green"
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Include NHF (2.5%)</span>
              </label>
            </div>
          </div>

          <div className="border-t border-gray-100 dark:border-neutral-800 pt-4">
            <details className="group">
              <summary className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-civic-green">
                <span>Other Deductions (Optional)</span>
                <span className="group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 animate-in fade-in slide-in-from-top-1">
                <div>
                  <label className="civic-label">NHIS Contribution (₦)</label>
                  <input
                    type="number"
                    value={nhis}
                    onChange={(e) => setNhis(e.target.value)}
                    placeholder="Annual Amount"
                    className="civic-input"
                  />
                </div>
                <div>
                  <label className="civic-label">Life Assurance (₦)</label>
                  <input
                    type="number"
                    value={lifeAssurance}
                    onChange={(e) => setLifeAssurance(e.target.value)}
                    placeholder="Annual Premium"
                    className="civic-input"
                  />
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>

      {result && (
        <div className="civic-card bg-civic-green dark:bg-civic-dark border-civic-green dark:border-none animate-in zoom-in-95 duration-300">
          <div className="text-center mb-6">
            <p className="text-black dark:text-civic-green-light text-sm font-medium uppercase tracking-wider mb-1">Estimated Monthly Tax</p>
            <h3 className="text-4xl font-bold text-black dark:text-white">{formatCurrency(result.monthlyTax)}</h3>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-white/20 dark:border-white/10 pt-6">
            <div>
              <p className="text-xs text-black/90 dark:text-gray-300 mb-1">Net Take Home (Monthly)</p>
              <p className="text-xl font-bold text-black dark:text-white">{formatCurrency(result.takeHome)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-black/90 dark:text-gray-300 mb-1">Effective Tax Rate</p>
              <p className="text-xl font-bold text-black dark:text-white">
                {result.totalIncome > 0 ? ((result.annualTax / result.totalIncome) * 100).toFixed(1) : 0}%
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/20 dark:border-white/10">
            <details className="group">
              <summary className="flex justify-between items-center cursor-pointer list-none text-sm text-black dark:text-civic-green-light hover:text-white/80 dark:hover:text-white transition-colors">
                <span>See Breakdown (Annual)</span>
                <span className="group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-4 space-y-2 text-sm text-black/90 dark:text-gray-300">
                <div className="flex justify-between">
                  <span>Total Income</span>
                  <span>{formatCurrency(result.totalIncome)}</span>
                </div>
                
                {result.reliefs.cra > 0 && (
                  <div className="flex justify-between text-green-600 dark:text-green-400">
                    <span>Consolidated Relief (CRA)</span>
                    <span>-{formatCurrency(result.reliefs.cra)}</span>
                  </div>
                )}
                
                {result.reliefs.rent > 0 && (
                  <div className="flex justify-between text-green-600 dark:text-green-400">
                    <span>Rent Relief</span>
                    <span>-{formatCurrency(result.reliefs.rent)}</span>
                  </div>
                )}

                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Pension & NHF</span>
                  <span>-{formatCurrency(result.reliefs.pension + result.reliefs.nhf)}</span>
                </div>

                {(result.reliefs.nhis > 0 || result.reliefs.lifeAssurance > 0) && (
                  <div className="flex justify-between text-green-600 dark:text-green-400">
                    <span>Other Deductions</span>
                    <span>-{formatCurrency(result.reliefs.nhis + result.reliefs.lifeAssurance)}</span>
                  </div>
                )}

                <div className="flex justify-between border-t border-black/20 dark:border-white/10 pt-1 mt-1">
                  <span>Taxable Income</span>
                  <span>{formatCurrency(result.taxableIncome)}</span>
                </div>
                
                {year === 2026 && result.taxableIncome > 0 && result.taxableIncome <= 800000 && (
                   <div className="text-xs text-black dark:text-civic-green-light italic text-right">
                     * Covered by 0% Tax Band
                   </div>
                )}

                <div className="flex justify-between font-bold text-black dark:text-white pt-2 border-t border-black/20 dark:border-white/10">
                  <span>Annual Tax</span>
                  <span>{formatCurrency(result.annualTax)}</span>
                </div>
              </div>
            </details>
          </div>
        </div>
      )}
      
      <p className="text-center text-xs text-black/90 dark:text-gray-500 mt-4">
        * Estimates only. {year === 2026 ? "Based on Nigeria Tax Act 2025." : "Based on PITA 2011."}
      </p>
    </div>
  );
}
