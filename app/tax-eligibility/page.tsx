"use client";

import { useState } from "react";

export default function TaxEligibilityPage() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const handleAnswer = (key: string, value: boolean) => {
    setAnswers({ ...answers, [key]: value });
    setStep(step + 1);
  };

  const reset = () => {
    setStep(1);
    setAnswers({});
  };

  const renderResult = () => {
    if (answers.employed) {
      return (
        <div className="text-center animate-in fade-in zoom-in duration-300">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">You are likely Taxable (PAYE)</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            As an employed person, your employer should deduct tax automatically from your salary (PAYE).
          </p>
          <button onClick={() => window.location.href = '/tax-calculator'} className="civic-button w-full justify-center">
            Calculate How Much
          </button>
        </div>
      );
    }

    if (answers.selfEmployed) {
      if (answers.incomeAboveThreshold) {
        return (
          <div className="text-center animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">You are likely Taxable (Direct Assessment)</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Self-employed individuals earning a decent income must file returns via Direct Assessment.
            </p>
          </div>
        );
      } else {
        return (
          <div className="text-center animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold">?</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Likely Exempt or Low Tax</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              If your income is very low (below minimum wage thresholds), you may be exempt from personal income tax, though other levies might apply.
            </p>
          </div>
        );
      }
    }

    return (
      <div className="text-center animate-in fade-in zoom-in duration-300">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Not Taxable</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          If you are unemployed and have no income source, you generally do not pay Personal Income Tax.
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-neutral-900">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
            Am I Taxable?
          </h1>
        </div>

        <div className="civic-card min-h-[300px] flex flex-col justify-center">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right duration-300">
              <h3 className="text-xl font-bold text-center mb-8">Do you have a job (Employed)?</h3>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => handleAnswer('employed', true)} className="civic-button justify-center">Yes</button>
                <button onClick={() => handleAnswer('employed', false)} className="civic-button-outline justify-center">No</button>
              </div>
            </div>
          )}

          {step === 2 && !answers.employed && (
            <div className="animate-in fade-in slide-in-from-right duration-300">
              <h3 className="text-xl font-bold text-center mb-8">Are you Self-Employed / Business Owner?</h3>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => handleAnswer('selfEmployed', true)} className="civic-button justify-center">Yes</button>
                <button onClick={() => handleAnswer('selfEmployed', false)} className="civic-button-outline justify-center">No</button>
              </div>
            </div>
          )}

          {step === 3 && answers.selfEmployed && (
            <div className="animate-in fade-in slide-in-from-right duration-300">
              <h3 className="text-xl font-bold text-center mb-8">Is your monthly profit above ₦70,000?</h3>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => handleAnswer('incomeAboveThreshold', true)} className="civic-button justify-center">Yes</button>
                <button onClick={() => handleAnswer('incomeAboveThreshold', false)} className="civic-button-outline justify-center">No</button>
              </div>
            </div>
          )}

          {(step > 3 || (step === 2 && answers.employed) || (step === 3 && !answers.selfEmployed)) && (
            <div>
              {renderResult()}
              <button onClick={reset} className="mt-8 text-sm text-gray-500 hover:text-civic-green underline w-full text-center">
                Start Over
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
