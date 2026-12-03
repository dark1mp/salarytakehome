"use client";
import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  GraduationCap,
  Calculator,
  Info,
  AlertTriangle,
  CheckCircle2,
  Share2,
  TrendingUp
} from 'lucide-react';
import AdUnit from '../components/AdUnit';

const TAX_YEARS = ["2027/28", "2026/27"];

// Repayment thresholds and rates.
// 2026/27 figures match STUDENT_LOAN in take-home-pay-calculator/TaxCalculatorClient.js.
// 2027/28: only Plan 1 (GBP 28,005) and Plan 2 (frozen at GBP 29,385 to 2029/30) were
// confirmed; Plans 4, 5 and postgraduate carry forward unchanged. Same position as
// STUDENT_LOAN_BY_YEAR there.
const PLANS = {
  plan1: {
    label: "Plan 1",
    blurb: "Started before Sept 2012 (England/Wales), or any year in Northern Ireland",
    rate: 0.09,
    thresholds: { "2026/27": 26900, "2027/28": 28005 },
    writeOffYears: 25,
    writeOffNote: "25 years after the April you were first due to repay (or age 65 if your first loan was paid before 1 September 2006)",
    // Lower of RPI or Bank of England base rate + 1%. 1 Sep 2026 - 31 Aug 2027: 4.1%.
    interest: { type: "fixed", rate: 0.041, formula: "Lower of RPI or Bank of England base rate + 1%" }
  },
  plan2: {
    label: "Plan 2",
    blurb: "Started Sept 2012 to Aug 2023 (England/Wales)",
    rate: 0.09,
    thresholds: { "2026/27": 29385, "2027/28": 29385 },
    writeOffYears: 30,
    writeOffNote: "30 years after the April you were first due to repay",
    // Income-scaled: RPI at or below the lower threshold, rising pro-rata to RPI+3% at or
    // above the higher threshold, then capped. Cap applied at 6% from 1 Sep 2026 to
    // 31 Aug 2027. Source: GOV.UK "How interest is calculated - Plan 2".
    interest: {
      type: "scaled",
      rpi: 0.041,
      maxUplift: 0.03,
      lowerThreshold: 29385,
      higherThreshold: 52885,
      cap: 0.06,
      formula: "RPI, rising to RPI + 3% between £29,385 and £52,885, capped at 6%"
    }
  },
  plan4: {
    label: "Plan 4",
    blurb: "Scottish student loans (moved off Plan 1 on 6 April 2021)",
    rate: 0.09,
    thresholds: { "2026/27": 33795, "2027/28": 33795 },
    writeOffYears: 30,
    writeOffNote: "30 years after the April you were first due to repay (or age 65 if your first loan was paid before 1 August 2007, whichever comes first)",
    interest: { type: "fixed", rate: 0.041, formula: "Lower of RPI or Bank of England base rate + 1%" }
  },
  plan5: {
    label: "Plan 5",
    blurb: "Started Sept 2023 or later (England). Repayments began April 2026",
    rate: 0.09,
    thresholds: { "2026/27": 25000, "2027/28": 25000 },
    writeOffYears: 40,
    writeOffNote: "40 years after the April you were first due to repay",
    // RPI only. The Plan 5 cap is not currently being applied.
    interest: { type: "fixed", rate: 0.041, formula: "RPI only (the Plan 5 interest cap is not currently applied)" }
  },
  postgrad: {
    label: "Postgraduate",
    blurb: "Master's or doctoral loan (England/Wales)",
    rate: 0.06,
    thresholds: { "2026/27": 21000, "2027/28": 21000 },
    writeOffYears: 30,
    writeOffNote: "30 years after the April you were first due to repay",
    // RPI + 3% = 7.1%, capped at 6% from 1 Sep 2026 to 31 Aug 2027.
    interest: { type: "fixed", rate: 0.06, formula: "RPI + 3%, currently capped at 6%" }
  }
};

const PLAN_KEYS = ["plan1", "plan2", "plan4", "plan5", "postgrad"];

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);

const formatCurrencyWhole = (amount) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);

const formatNumberInput = (value) => {
  if (!value) return '';
  const numericValue = value.toString().replace(/[^\d]/g, '');
  return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const parseNumberInput = (value) => {
  if (!value) return 0;
  return parseInt(value.replace(/[^\d]/g, ''), 10) || 0;
};

// Interest rate for a plan at a given salary.
function interestRateFor(planKey, salary) {
  const { interest } = PLANS[planKey];
  if (interest.type === "fixed") return interest.rate;
  // Plan 2: pro-rata uplift between the two thresholds, then capped.
  const { rpi, maxUplift, lowerThreshold, higherThreshold, cap } = interest;
  let uplift;
  if (salary <= lowerThreshold) uplift = 0;
  else if (salary >= higherThreshold) uplift = maxUplift;
  else uplift = maxUplift * ((salary - lowerThreshold) / (higherThreshold - lowerThreshold));
  return Math.min(rpi + uplift, cap);
}

/**
 * Projects a student loan balance forward month by month until it clears or is written off.
 *
 * Assumptions, stated on the page as well:
 *  - Interest is compounded monthly at rate/12. The SLC adds interest daily; monthly
 *    compounding lands within a few pounds a year and keeps the projection readable.
 *  - The repayment threshold is held flat in cash terms for the whole projection. Plan 2
 *    is genuinely frozen to April 2030; the others are not, so a long projection
 *    overstates what you repay if thresholds rise with earnings.
 *  - Salary grows once a year by the growth rate, at the start of each year.
 *  - Repayments are 9% (6% postgraduate) of salary above the threshold, which is how PAYE
 *    deducts them. Real deductions are worked out per pay period, so a variable income
 *    will differ.
 */
function projectLoan({ planKey, taxYear, salary, balance, growthRate, extraMonthly }) {
  const plan = PLANS[planKey];
  const threshold = plan.thresholds[taxYear];
  const months = plan.writeOffYears * 12;

  let currentBalance = balance;
  let currentSalary = salary;
  let totalRepaid = 0;
  let totalInterest = 0;
  let clearedMonth = null;
  const yearly = [];

  for (let m = 0; m < months; m++) {
    if (m > 0 && m % 12 === 0) currentSalary = currentSalary * (1 + growthRate);

    const annualRate = interestRateFor(planKey, currentSalary);
    const interestThisMonth = currentBalance * (annualRate / 12);
    currentBalance += interestThisMonth;
    totalInterest += interestThisMonth;

    const mandatory = Math.max(0, (currentSalary - threshold) * plan.rate) / 12;
    let payment = mandatory + extraMonthly;
    if (payment > currentBalance) payment = currentBalance;

    currentBalance -= payment;
    totalRepaid += payment;

    if ((m + 1) % 12 === 0 || currentBalance <= 0.005) {
      yearly.push({
        year: Math.floor(m / 12) + 1,
        salary: currentSalary,
        rate: annualRate,
        balance: Math.max(0, currentBalance),
        repaidToDate: totalRepaid,
        interestToDate: totalInterest
      });
    }

    if (currentBalance <= 0.005) {
      clearedMonth = m + 1;
      break;
    }
  }

  const firstYearRate = interestRateFor(planKey, salary);
  const monthlyRepayment = Math.max(0, (salary - threshold) * plan.rate) / 12;

  return {
    threshold,
    plan,
    monthlyRepayment,
    annualRepayment: monthlyRepayment * 12,
    firstYearRate,
    firstYearInterest: balance * firstYearRate,
    // Does the mandatory repayment even cover the interest in year one?
    outrunningInterest: monthlyRepayment + extraMonthly > (balance * firstYearRate) / 12,
    cleared: clearedMonth !== null,
    clearedYears: clearedMonth ? clearedMonth / 12 : null,
    totalRepaid,
    totalInterest,
    writtenOff: clearedMonth ? 0 : Math.max(0, currentBalance),
    writeOffYears: plan.writeOffYears,
    yearly
  };
}

function StudentLoanCalculatorContent() {
  const searchParams = useSearchParams();
  const [planKey, setPlanKey] = useState('plan2');
  const [taxYear, setTaxYear] = useState('2026/27');
  const [salaryInput, setSalaryInput] = useState('');
  const [balanceInput, setBalanceInput] = useState('');
  const [growthInput, setGrowthInput] = useState('3');
  const [extraInput, setExtraInput] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const p = searchParams.get('plan');
    const s = searchParams.get('salary');
    const b = searchParams.get('balance');
    const g = searchParams.get('growth');
    const e = searchParams.get('extra');
    const y = searchParams.get('year');
    if (p && PLANS[p]) setPlanKey(p);
    if (s) setSalaryInput(formatNumberInput(s));
    if (b) setBalanceInput(formatNumberInput(b));
    if (g !== null && g !== '' && !Number.isNaN(Number(g))) setGrowthInput(g);
    if (e) setExtraInput(formatNumberInput(e));
    if (y && TAX_YEARS.includes(y)) setTaxYear(y);
  }, [searchParams]);

  const salary = parseNumberInput(salaryInput);
  const balance = parseNumberInput(balanceInput);
  const extraMonthly = parseNumberInput(extraInput);
  const growthRate = Math.min(Math.max(parseFloat(growthInput) || 0, 0), 15) / 100;

  const shareUrl = typeof window !== 'undefined' && salary > 0 && balance > 0
    ? `${window.location.origin}/student-loan-repayment?plan=${planKey}&salary=${salary}&balance=${balance}&growth=${growthInput}${extraMonthly ? `&extra=${extraMonthly}` : ''}&year=${encodeURIComponent(taxYear)}`
    : '';

  const handleShare = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Older browsers without the clipboard API — the URL is still in the address bar.
    }
  };

  const result = useMemo(() => {
    if (salary <= 0 || balance <= 0) return null;
    return projectLoan({ planKey, taxYear, salary, balance, growthRate, extraMonthly });
  }, [planKey, taxYear, salary, balance, growthRate, extraMonthly]);

  const selectedPlan = PLANS[planKey];
  const selectedThreshold = selectedPlan.thresholds[taxYear];

  return (
    <>
      {/* Calculator Card */}
      <div className="bg-white/90 backdrop-blur-light rounded-3xl shadow-medium border border-white/30 p-6 md:p-8 mb-8 max-w-2xl">
        <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Calculator className="w-5 h-5 text-white" />
          </div>
          Your Loan Details
        </h2>

        {/* Plan Selector */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Which plan are you on?</label>
          <div className="flex flex-wrap gap-2">
            {PLAN_KEYS.map(key => (
              <button
                key={key}
                onClick={() => setPlanKey(key)}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  planKey === key
                    ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {PLANS[key].label}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">{selectedPlan.blurb}</p>
        </div>

        {/* Tax Year Selector */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Tax Year</label>
          <div className="flex flex-wrap gap-2">
            {TAX_YEARS.map(year => (
              <button
                key={year}
                onClick={() => setTaxYear(year)}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  taxYear === year
                    ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {selectedPlan.label} threshold: <strong>{formatCurrencyWhole(selectedThreshold)}</strong> a year &middot; you repay {Math.round(selectedPlan.rate * 100)}% of anything above it
          </p>
        </div>

        {/* Salary */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Annual Salary (before tax)</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">£</span>
            <input
              type="text"
              inputMode="numeric"
              value={salaryInput}
              onChange={(e) => setSalaryInput(formatNumberInput(e.target.value))}
              placeholder="e.g. 35,000"
              className="w-full pl-8 pr-4 py-3.5 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-violet-500 focus:border-violet-400 text-lg font-semibold bg-white/80 transition-all duration-200"
            />
          </div>
        </div>

        {/* Balance */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Current Loan Balance</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">£</span>
            <input
              type="text"
              inputMode="numeric"
              value={balanceInput}
              onChange={(e) => setBalanceInput(formatNumberInput(e.target.value))}
              placeholder="e.g. 45,000"
              className="w-full pl-8 pr-4 py-3.5 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-violet-500 focus:border-violet-400 text-lg font-semibold bg-white/80 transition-all duration-200"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Sign in to your{' '}
            <a href="https://www.gov.uk/sign-in-to-manage-your-student-loan-balance" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">student loan account</a>{' '}
            to find this.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 mb-5">
          {/* Growth */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Annual Pay Rise</label>
            <div className="relative">
              <input
                type="text"
                inputMode="decimal"
                value={growthInput}
                onChange={(e) => setGrowthInput(e.target.value.replace(/[^\d.]/g, ''))}
                placeholder="3"
                className="w-full pl-4 pr-8 py-3.5 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-violet-500 focus:border-violet-400 text-lg font-semibold bg-white/80 transition-all duration-200"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">%</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Assumed every year of the projection.</p>
          </div>

          {/* Voluntary extra */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Extra Monthly Payment</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">£</span>
              <input
                type="text"
                inputMode="numeric"
                value={extraInput}
                onChange={(e) => setExtraInput(formatNumberInput(e.target.value))}
                placeholder="0"
                className="w-full pl-8 pr-4 py-3.5 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-violet-500 focus:border-violet-400 text-lg font-semibold bg-white/80 transition-all duration-200"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Optional voluntary overpayment.</p>
          </div>
        </div>

        {/* Quick Presets */}
        <div>
          <p className="text-xs font-semibold text-gray-500 mb-2">Common scenarios:</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Typical graduate", plan: "plan2", salary: "32,000", balance: "48,000" },
              { label: "Plan 5 starter", plan: "plan5", salary: "28,000", balance: "55,000" },
              { label: "High earner, Plan 2", plan: "plan2", salary: "70,000", balance: "50,000" },
              { label: "Plan 1 nearly done", plan: "plan1", salary: "40,000", balance: "8,000" },
            ].map((preset) => (
              <button
                key={preset.label}
                onClick={() => {
                  setPlanKey(preset.plan);
                  setSalaryInput(preset.salary);
                  setBalanceInput(preset.balance);
                }}
                className="px-3 py-1.5 bg-violet-50 text-violet-700 rounded-lg text-xs font-semibold hover:bg-violet-100 transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AdUnit showScrollHint />

      {/* Empty state */}
      {!result && (
        <div className="bg-white/80 rounded-3xl border border-violet-100 p-8 mb-10 text-center max-w-2xl">
          <GraduationCap className="w-10 h-10 text-violet-400 mx-auto mb-3" />
          <p className="text-gray-700 font-semibold mb-1">Enter your salary and balance to see your projection</p>
          <p className="text-gray-500 text-sm">
            You&apos;ll find out what you repay each month, whether you&apos;ll clear the loan before it&apos;s written off, and how much interest you&apos;ll pay on the way.
          </p>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="space-y-6 mb-10">
          {/* Hero */}
          <div className="bg-gradient-to-br from-violet-600 to-purple-700 rounded-3xl shadow-xl p-6 md:p-8 text-white">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-violet-200 text-sm font-medium">You repay each month</p>
                <h2 className="text-3xl md:text-4xl font-bold">{formatCurrency(result.monthlyRepayment + extraMonthly)}</h2>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-violet-200 text-xs mb-1">A year</p>
                <p className="font-bold text-lg">{formatCurrencyWhole(result.annualRepayment + extraMonthly * 12)}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-violet-200 text-xs mb-1">Interest rate</p>
                <p className="font-bold text-lg">{(result.firstYearRate * 100).toFixed(1)}%</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-violet-200 text-xs mb-1">Total you&apos;d repay</p>
                <p className="font-bold text-lg">{formatCurrencyWhole(result.totalRepaid)}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-violet-200 text-xs mb-1">{result.cleared ? "Cleared in" : "Written off after"}</p>
                <p className="font-bold text-lg">
                  {result.cleared ? `${result.clearedYears.toFixed(1)} yrs` : `${result.writeOffYears} yrs`}
                </p>
              </div>
            </div>
          </div>

          {/* The verdict */}
          {result.cleared ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-green-900 mb-2">You&apos;re on track to clear this loan</h3>
                  <p className="text-green-800 text-sm leading-relaxed mb-3">
                    On these assumptions you&apos;d pay the balance off in about{' '}
                    <strong>{result.clearedYears.toFixed(1)} years</strong>, around{' '}
                    {(result.writeOffYears - result.clearedYears).toFixed(1)} years before the{' '}
                    {result.writeOffYears}-year write-off. You&apos;d repay{' '}
                    <strong>{formatCurrencyWhole(result.totalRepaid)}</strong> in total, of which{' '}
                    <strong>{formatCurrencyWhole(result.totalInterest)}</strong> is interest.
                  </p>
                  <p className="text-green-700 text-sm">
                    Because you&apos;re going to clear it, overpaying genuinely saves you money — every pound of interest you avoid is a pound you keep.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-amber-900 mb-2">
                    You wouldn&apos;t clear this loan before it&apos;s written off
                  </h3>
                  <p className="text-amber-800 text-sm leading-relaxed mb-3">
                    On these assumptions you&apos;d repay{' '}
                    <strong>{formatCurrencyWhole(result.totalRepaid)}</strong> over{' '}
                    {result.writeOffYears} years, and{' '}
                    <strong>{formatCurrencyWhole(result.writtenOff)}</strong> would be written off.
                    {!result.outrunningInterest && (
                      <>
                        {' '}Your repayments don&apos;t currently cover the interest, so the balance grows even while you pay.
                      </>
                    )}
                  </p>
                  <p className="text-amber-700 text-sm">
                    This is the normal outcome for most graduates, and it&apos;s why voluntary overpayments
                    usually make no difference — money you put in early just reduces a balance that was
                    going to be cancelled anyway. Your repayment is set by your salary, not your balance.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Interest vs repayment */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-medium p-6">
            <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-violet-600" />
              Interest vs repayments in year one
            </h3>
            <div className="grid lg:grid-cols-3 gap-4 mb-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Interest added</p>
                <p className="text-xl font-bold text-gray-900">{formatCurrencyWhole(result.firstYearInterest)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">You repay</p>
                <p className="text-xl font-bold text-gray-900">{formatCurrencyWhole(result.annualRepayment + extraMonthly * 12)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Balance moves by</p>
                <p className={`text-xl font-bold ${result.outrunningInterest ? 'text-green-600' : 'text-red-600'}`}>
                  {result.outrunningInterest ? '−' : '+'}
                  {formatCurrencyWhole(Math.abs(result.firstYearInterest - (result.annualRepayment + extraMonthly * 12)))}
                </p>
              </div>
            </div>
            <p className="text-gray-600 text-sm">
              {selectedPlan.label} interest is charged at{' '}
              <strong>{(result.firstYearRate * 100).toFixed(1)}%</strong>. The formula is: {selectedPlan.interest.formula}.{' '}
              {selectedPlan.interest.type === 'scaled' && 'On Plan 2 the rate rises with your income, so a pay rise raises your interest rate as well as your repayment.'}
            </p>
          </div>

          {/* Projection table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-medium p-6">
            <h3 className="font-bold text-gray-900 text-lg mb-4">Year-by-year projection</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 pr-4 font-semibold text-gray-700">Year</th>
                    <th className="text-left py-2 pr-4 font-semibold text-gray-700">Salary</th>
                    <th className="text-left py-2 pr-4 font-semibold text-gray-700">Rate</th>
                    <th className="text-right py-2 pr-4 font-semibold text-gray-700">Repaid to date</th>
                    <th className="text-right py-2 font-semibold text-gray-700">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {result.yearly
                    .filter((row, i) => result.yearly.length <= 12 || i % 2 === 0 || i === result.yearly.length - 1)
                    .map(row => (
                      <tr key={row.year} className="border-b border-gray-100">
                        <td className="py-2.5 pr-4 text-gray-900 font-medium">{row.year}</td>
                        <td className="py-2.5 pr-4 text-gray-600">{formatCurrencyWhole(row.salary)}</td>
                        <td className="py-2.5 pr-4 text-gray-600">{(row.rate * 100).toFixed(1)}%</td>
                        <td className="py-2.5 pr-4 text-right text-gray-600">{formatCurrencyWhole(row.repaidToDate)}</td>
                        <td className={`py-2.5 text-right font-semibold ${row.balance === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                          {formatCurrencyWhole(row.balance)}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 mt-4 border border-blue-200">
              <p className="text-blue-800 text-sm leading-relaxed">
                <strong className="flex items-center gap-1.5 mb-1"><Info className="w-4 h-4" /> How this is worked out</strong>
                Repayments are {Math.round(selectedPlan.rate * 100)}% of salary above{' '}
                {formatCurrencyWhole(result.threshold)}, deducted monthly. Interest is compounded monthly at{' '}
                {(result.firstYearRate * 100).toFixed(1)}% &divide; 12 (the SLC adds it daily, which differs by a few pounds a year).
                Your salary grows {growthInput || 0}% a year. The threshold is held flat in cash terms —
                Plan 2&apos;s is frozen to April 2030, but the others are reviewed annually, so a long
                projection overstates what you&apos;d really repay. Write-off is{' '}
                {selectedPlan.writeOffNote}.
              </p>
            </div>
          </div>

          {/* Share */}
          {shareUrl && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-medium p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Share these results</h3>
                <p className="text-gray-600 text-sm">Copy a link that reopens this projection.</p>
              </div>
              <button
                onClick={handleShare}
                className="px-5 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-all duration-200 flex items-center gap-2 flex-shrink-0"
              >
                <Share2 className="w-4 h-4" />
                {copied ? 'Copied!' : 'Copy link'}
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default function StudentLoanClient() {
  return (
    <Suspense fallback={<div className="bg-white/90 rounded-3xl shadow-medium border border-white/30 p-8 mb-8 max-w-2xl h-64" />}>
      <StudentLoanCalculatorContent />
    </Suspense>
  );
}
