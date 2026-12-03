"use client";
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  TrendingUp,
  PoundSterling,
  Users,
  Settings,
  ChevronRight,
  Info,
  Calculator,
  Percent,
  Building,
  Award,
  HelpCircle,
  AlertTriangle,
  Lightbulb,
  GraduationCap,
  Wallet
} from 'lucide-react';
import LayoutWrapper from '../components/LayoutWrapper';
import AdUnit from '../components/AdUnit';

// Tax constants (same as take-home-pay-calculator)
const TAX_YEARS = ["2027/28", "2026/27", "2025/26", "2024/25", "2023/24", "2022/23", "2021/22"];

const TAX_BANDS = {
  "2021/22": {
    personalAllowance: 12570,
    bands: [
      { threshold: 50270, rate: 0.2 },
      { threshold: 150000, rate: 0.4 },
      { threshold: Infinity, rate: 0.45 }
    ],
    scottishBands: [
      { threshold: 2162, rate: 0.19 },
      { threshold: 13118, rate: 0.20 },
      { threshold: 31392, rate: 0.21 },
      { threshold: 150000, rate: 0.41 },
      { threshold: Infinity, rate: 0.46 }
    ]
  },
  "2022/23": {
    personalAllowance: 12570,
    bands: [
      { threshold: 50270, rate: 0.2 },
      { threshold: 150000, rate: 0.4 },
      { threshold: Infinity, rate: 0.45 }
    ],
    scottishBands: [
      { threshold: 2162, rate: 0.19 },
      { threshold: 13118, rate: 0.20 },
      { threshold: 31392, rate: 0.21 },
      { threshold: 150000, rate: 0.41 },
      { threshold: Infinity, rate: 0.46 }
    ]
  },
  "2023/24": {
    personalAllowance: 12570,
    bands: [
      { threshold: 50270, rate: 0.2 },
      { threshold: 125140, rate: 0.4 },
      { threshold: Infinity, rate: 0.45 }
    ],
    scottishBands: [
      { threshold: 2162, rate: 0.19 },
      { threshold: 13118, rate: 0.20 },
      { threshold: 31392, rate: 0.21 },
      { threshold: 125140, rate: 0.42 },
      { threshold: Infinity, rate: 0.47 }
    ]
  },
  "2024/25": {
    personalAllowance: 12570,
    personalAllowanceReductionThreshold: 100000,
    personalAllowanceReductionRate: 0.5,
    bands: [
      { threshold: 50270, rate: 0.2 },
      { threshold: 125140, rate: 0.4 },
      { threshold: Infinity, rate: 0.45 }
    ],
    scottishBands: [
      { threshold: 15397, rate: 0.19 },
      { threshold: 27491, rate: 0.20 },
      { threshold: 43662, rate: 0.21 },
      { threshold: 75000, rate: 0.42 },
      { threshold: 125140, rate: 0.45 },
      { threshold: Infinity, rate: 0.48 }
    ]
  },
  "2025/26": {
    personalAllowance: 12570,
    personalAllowanceReductionThreshold: 100000,
    personalAllowanceReductionRate: 0.5,
    bands: [
      { threshold: 50270, rate: 0.2 },
      { threshold: 125140, rate: 0.4 },
      { threshold: Infinity, rate: 0.45 }
    ],
    scottishBands: [
      { threshold: 15397, rate: 0.19 },
      { threshold: 27491, rate: 0.20 },
      { threshold: 43662, rate: 0.21 },
      { threshold: 75000, rate: 0.42 },
      { threshold: 125140, rate: 0.45 },
      { threshold: Infinity, rate: 0.48 }
    ]
  },
  "2027/28": {
    personalAllowance: 12570,
    personalAllowanceReductionThreshold: 100000,
    personalAllowanceReductionRate: 0.5,
    bands: [
      // Budget 2026 (28 Oct 2026): rUK thresholds and 20/40/45 rates unchanged from
      // 2026/27 and maintained at these levels until 2030/31. Source: HMRC OOTLAR Annex A.
      { threshold: 50270, rate: 0.2 },
      { threshold: 125140, rate: 0.4 },
      { threshold: Infinity, rate: 0.45 }
    ],
    // PROVISIONAL: Scottish rates and bands for 2027/28 are set by the Scottish Parliament
    // and were not announced at the time of writing (Scottish Budget due 3 December 2026).
    // These carry 2026/27 forward so the calculator still returns a figure; update after
    // the Scottish Rate Resolution and remove scottishProvisional.
    scottishBands: [
      { threshold: 16537, rate: 0.19 },
      { threshold: 29526, rate: 0.20 },
      { threshold: 43662, rate: 0.21 },
      { threshold: 75000, rate: 0.42 },
      { threshold: 125140, rate: 0.45 },
      { threshold: Infinity, rate: 0.48 }
    ],
    scottishProvisional: true
  },
  "2026/27": {
    personalAllowance: 12570,
    personalAllowanceReductionThreshold: 100000,
    personalAllowanceReductionRate: 0.5,
    bands: [
      // rUK thresholds frozen until April 2031 (Autumn Budget 2025)
      { threshold: 50270, rate: 0.2 },
      { threshold: 125140, rate: 0.4 },
      { threshold: Infinity, rate: 0.45 }
    ],
    scottishBands: [
      // Scottish Budget 2026/27: Starter and Basic band limits extended
      { threshold: 16537, rate: 0.19 },
      { threshold: 29526, rate: 0.20 },
      { threshold: 43662, rate: 0.21 },
      { threshold: 75000, rate: 0.42 },
      { threshold: 125140, rate: 0.45 },
      { threshold: Infinity, rate: 0.48 }
    ]
  }
};

const NI_BANDS = {
  "2021/22": { primaryThreshold: 9568, upperEarnings: 50270, rate: 0.12, upperRate: 0.02 },
  "2022/23": { primaryThreshold: 9880, upperEarnings: 50270, rate: 0.1325, upperRate: 0.0325 },
  "2023/24": { primaryThreshold: 12570, upperEarnings: 50270, rate: 0.12, upperRate: 0.02 },
  "2024/25": { primaryThreshold: 12570, upperEarnings: 50270, rate: 0.08, upperRate: 0.02 },
  "2025/26": { primaryThreshold: 12570, upperEarnings: 50270, rate: 0.08, upperRate: 0.02 },
  "2027/28": { primaryThreshold: 12570, upperEarnings: 50270, rate: 0.08, upperRate: 0.02 },
  "2026/27": { primaryThreshold: 12570, upperEarnings: 50270, rate: 0.08, upperRate: 0.02 }
};

const STUDENT_LOAN = {
  plan1: { threshold: 26900, rate: 0.09 }, // 2026/27
  plan2: { threshold: 29385, rate: 0.09 }, // 2026/27
  plan4: { threshold: 33795, rate: 0.09 }, // 2026/27
  plan5: { threshold: 25000, rate: 0.09 }, // 2026/27
  postgrad: { threshold: 21000, rate: 0.06 } // 2026/27 (unchanged)
};

// Year-specific student loan overrides. Anything not listed for a year falls back to the
// base table above, which holds the 2026/27 figures.
// 2027/28: Plan 1 rises to GBP 28,005 (DfE/SLC, announced August 2026). Plan 2 stays frozen
// at GBP 29,385 through 2029/30. Plans 4, 5 and postgraduate had no confirmed 2027/28 figure
// at the time of writing and are carried forward unchanged.
const STUDENT_LOAN_BY_YEAR = {
  "2027/28": {
    plan1: { threshold: 28005, rate: 0.09 },
    plan2: { threshold: 29385, rate: 0.09 }
  }
};

const getStudentLoanPlan = (taxYear, plan) =>
  (STUDENT_LOAN_BY_YEAR[taxYear] && STUDENT_LOAN_BY_YEAR[taxYear][plan]) || STUDENT_LOAN[plan];

// CountUp animation component
const CountUp = React.memo(({ end, duration = 800, prefix = "£" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (end === 0) {
      setCount(0);
      return;
    }

    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration]);

  return <span>{prefix}{count.toLocaleString()}</span>;
});

CountUp.displayName = 'CountUp';

// Validates UK tax codes
const validateTaxCode = (code) => {
  if (!code || code.trim() === '') {
    return { valid: true, normalized: '' };
  }
  const trimmed = code.trim().toUpperCase();
  const taxCodeRegex = /^([SC]?)((\d{1,4}[LMNTY]?)|BR|D0|D1|NT|0T|K\d{1,4}[LMNTY]?)(\s?(W1|M1|X))?$/;
  const isValid = taxCodeRegex.test(trimmed);
  return { valid: isValid, normalized: isValid ? trimmed : code };
};

// Parses UK tax code
const parseTaxCode = (taxCode, taxYear) => {
  if (!taxCode || taxCode.trim() === '') {
    return {
      type: 'default',
      personalAllowance: null,
      applyHighEarnerReduction: true,
      isScottish: false,
      flatRate: null
    };
  }

  const code = taxCode.trim().toUpperCase();
  const cleanCode = code.replace(/\s?(W1|M1|X)$/, '');
  const isScottish = cleanCode.startsWith('S');
  const codeWithoutPrefix = cleanCode.replace(/^[SC]/, '');

  // Handle special flat-rate codes
  if (codeWithoutPrefix === 'BR') {
    return { type: 'flat-rate', personalAllowance: 0, applyHighEarnerReduction: false, isScottish, flatRate: 0.20 };
  }
  if (codeWithoutPrefix === 'D0') {
    return { type: 'flat-rate', personalAllowance: 0, applyHighEarnerReduction: false, isScottish, flatRate: 0.40 };
  }
  if (codeWithoutPrefix === 'D1') {
    return { type: 'flat-rate', personalAllowance: 0, applyHighEarnerReduction: false, isScottish, flatRate: 0.45 };
  }
  if (codeWithoutPrefix === 'NT') {
    return { type: 'no-tax', personalAllowance: Infinity, applyHighEarnerReduction: false, isScottish, flatRate: null };
  }
  if (codeWithoutPrefix === '0T') {
    return { type: 'zero-allowance', personalAllowance: 0, applyHighEarnerReduction: false, isScottish, flatRate: null };
  }

  // Handle K codes
  const kCodeMatch = codeWithoutPrefix.match(/^K(\d{1,4})([LMNTY]?)$/);
  if (kCodeMatch) {
    const kValue = parseInt(kCodeMatch[1], 10);
    return { type: 'k-code', personalAllowance: -(kValue * 10), applyHighEarnerReduction: false, isScottish, flatRate: null };
  }

  // Handle standard numeric codes
  const standardCodeMatch = codeWithoutPrefix.match(/^(\d{1,4})([LMNTY]?)$/);
  if (standardCodeMatch) {
    const digits = parseInt(standardCodeMatch[1], 10);
    return { type: 'standard', personalAllowance: digits * 10, applyHighEarnerReduction: false, isScottish, flatRate: null };
  }

  return { type: 'default', personalAllowance: null, applyHighEarnerReduction: true, isScottish: false, flatRate: null };
};

// Format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount || 0);
};

// Format number input with commas
const formatNumberInput = (value) => {
  if (!value) return '';
  const numericValue = value.toString().replace(/[^\d]/g, '');
  return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export default function PayRiseCalculator() {
  const [formData, setFormData] = useState({
    currentSalary: '',
    raiseType: 'percentage',
    raisePercentage: '',
    raiseAmount: '',
    taxYear: '2026/27',
    scottish: false,
    taxCode: '1257L',
    studentLoan: '',
    pension: { type: 'percentage', value: '' }
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [taxCodeError, setTaxCodeError] = useState('');

  // Update form data helper
  const updateFormData = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  // Handle number input
  const handleNumberInput = useCallback((field, value) => {
    const formatted = formatNumberInput(value);
    setFormData(prev => ({ ...prev, [field]: formatted }));
  }, []);

  // Validate tax code on change
  const handleTaxCodeChange = useCallback((value) => {
    const validation = validateTaxCode(value);
    setTaxCodeError(validation.valid ? '' : 'Invalid tax code format');
    updateFormData('taxCode', value.toUpperCase());
  }, [updateFormData]);

  // Calculate take-home pay for a given salary
  const calculateTakeHome = useCallback((grossSalary, options) => {
    const { taxYear, scottish, taxCode, studentLoan, pension } = options;
    const taxYearData = TAX_BANDS[taxYear];
    const niBands = NI_BANDS[taxYear];

    // Parse tax code
    const taxCodeInfo = parseTaxCode(taxCode, taxYear);

    // Calculate pension deduction
    let pensionDeduct = 0;
    if (pension.value) {
      if (pension.type === 'percentage') {
        pensionDeduct = grossSalary * (parseFloat(pension.value) / 100);
      } else {
        pensionDeduct = parseFloat(pension.value.replace(/,/g, '')) || 0;
      }
    }

    // Calculate personal allowance
    let personalAllowance = taxCodeInfo.personalAllowance ?? taxYearData.personalAllowance;
    const adjustedNetIncome = grossSalary - pensionDeduct;

    // Apply high-earner reduction if applicable
    if (taxCodeInfo.applyHighEarnerReduction &&
        taxYearData.personalAllowanceReductionThreshold &&
        adjustedNetIncome > taxYearData.personalAllowanceReductionThreshold) {
      const excess = adjustedNetIncome - taxYearData.personalAllowanceReductionThreshold;
      const reduction = excess * taxYearData.personalAllowanceReductionRate;
      personalAllowance = Math.max(0, personalAllowance - reduction);
    }

    // Calculate income tax
    let tax = 0;
    const taxableIncome = Math.max(0, adjustedNetIncome - personalAllowance);

    if (taxCodeInfo.flatRate) {
      // Flat rate tax (BR, D0, D1)
      tax = adjustedNetIncome * taxCodeInfo.flatRate;
    } else if (taxCodeInfo.type !== 'no-tax') {
      // Progressive tax calculation
      const bands = (scottish || taxCodeInfo.isScottish) ? taxYearData.scottishBands : taxYearData.bands;
      let remainingIncome = taxableIncome;
      let previousThreshold = personalAllowance;

      for (const band of bands) {
        const bandTop = band.threshold;
        const bandSize = bandTop - previousThreshold;
        const incomeInBand = Math.min(remainingIncome, bandSize);

        if (incomeInBand > 0) {
          tax += incomeInBand * band.rate;
          remainingIncome -= incomeInBand;
        }

        if (remainingIncome <= 0) break;
        previousThreshold = bandTop;
      }
    }

    // Calculate National Insurance
    let ni = 0;
    if (grossSalary > niBands.primaryThreshold) {
      const basicNI = Math.min(grossSalary, niBands.upperEarnings) - niBands.primaryThreshold;
      ni += Math.max(0, basicNI) * niBands.rate;

      if (grossSalary > niBands.upperEarnings) {
        ni += (grossSalary - niBands.upperEarnings) * niBands.upperRate;
      }
    }

    // Calculate student loan repayments
    let sl = 0;
    const slPlan = studentLoan ? getStudentLoanPlan(taxYear, studentLoan) : null;
    if (slPlan) {
      sl = Math.max(0, grossSalary - slPlan.threshold) * slPlan.rate;
    }

    // Calculate take-home
    const takeHome = grossSalary - tax - ni - sl - pensionDeduct;

    return {
      gross: grossSalary,
      tax: Math.max(0, tax),
      ni: Math.max(0, ni),
      studentLoan: Math.max(0, sl),
      pension: pensionDeduct,
      takeHome: Math.max(0, takeHome),
      personalAllowance
    };
  }, []);

  // Main results calculation
  const results = useMemo(() => {
    const currentSalary = parseFloat(formData.currentSalary.replace(/,/g, '')) || 0;
    if (currentSalary <= 0) return null;

    // Calculate new salary based on raise type
    let newSalary;
    if (formData.raiseType === 'percentage') {
      const percentage = parseFloat(formData.raisePercentage) || 0;
      if (percentage <= 0) return null;
      newSalary = currentSalary * (1 + percentage / 100);
    } else {
      const raiseAmount = parseFloat(formData.raiseAmount.replace(/,/g, '')) || 0;
      if (raiseAmount <= 0) return null;
      newSalary = currentSalary + raiseAmount;
    }

    const options = {
      taxYear: formData.taxYear,
      scottish: formData.scottish,
      taxCode: formData.taxCode,
      studentLoan: formData.studentLoan,
      pension: formData.pension
    };

    const beforeResults = calculateTakeHome(currentSalary, options);
    const afterResults = calculateTakeHome(newSalary, options);

    // Calculate deltas
    const grossDelta = afterResults.gross - beforeResults.gross;
    const takeHomeDelta = afterResults.takeHome - beforeResults.takeHome;
    const taxDelta = afterResults.tax - beforeResults.tax;
    const niDelta = afterResults.ni - beforeResults.ni;
    const studentLoanDelta = afterResults.studentLoan - beforeResults.studentLoan;
    const pensionDelta = afterResults.pension - beforeResults.pension;

    // Calculate effective tax rate on raise
    const effectiveTaxRate = grossDelta > 0 ? ((grossDelta - takeHomeDelta) / grossDelta) * 100 : 0;
    const raisePercentage = ((newSalary - currentSalary) / currentSalary) * 100;

    return {
      before: beforeResults,
      after: afterResults,
      delta: {
        gross: grossDelta,
        takeHome: takeHomeDelta,
        tax: taxDelta,
        ni: niDelta,
        studentLoan: studentLoanDelta,
        pension: pensionDelta
      },
      effectiveTaxRate,
      raisePercentage
    };
  }, [formData, calculateTakeHome]);

  // Structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How much of my pay rise will I take home?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The amount you take home depends on your marginal tax rate. Basic rate taxpayers (20% tax + 8% NI) keep around 68% of their raise. Higher rate taxpayers (40% tax + 2% NI) keep around 58%. Additional rate taxpayers (45% tax + 2% NI) keep around 53%. Those earning over £100,000 may face an effective 60% rate due to personal allowance reduction."
            }
          },
          {
            "@type": "Question",
            "name": "Does a pay rise push me into a higher tax bracket?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Only the portion of your income above each threshold is taxed at the higher rate. For example, if you move into the higher rate band (£50,271+), only the income above £50,270 is taxed at 40% - your income below that threshold remains taxed at 20%."
            }
          },
          {
            "@type": "Question",
            "name": "How is tax calculated on a salary increase?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Your pay rise is taxed at your marginal rate - the highest tax band your income falls into. The UK uses progressive tax bands: 20% basic rate (£12,571-£50,270), 40% higher rate (£50,271-£125,140), and 45% additional rate (over £125,140). National Insurance is also deducted at 8% up to £50,270 and 2% above."
            }
          },
          {
            "@type": "Question",
            "name": "What is the effective tax rate on a pay rise?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The effective tax rate on your pay rise combines income tax, National Insurance, and any other deductions like student loans or pension contributions. Use our calculator to see your exact effective rate - it shows what percentage of your raise goes to taxes versus what you actually keep."
            }
          },
          {
            "@type": "Question",
            "name": "Should I put my pay rise into a pension?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It can be tax-efficient, especially for higher earners. Pension contributions get tax relief at your marginal rate (20%, 40%, or 45%). If you use salary sacrifice, you also save National Insurance. This is particularly valuable for those earning £100k+ to avoid the 60% tax trap where you lose your Personal Allowance."
            }
          },
          {
            "@type": "Question",
            "name": "What is the £100k tax trap?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "When you earn between £100,000 and £125,140, you lose £1 of Personal Allowance for every £2 earned over £100k. This creates an effective 60% tax rate on income in this band (40% income tax + 20% from losing allowance). A £5,000 pay rise from £100k to £105k could leave you with only £2,000 extra take-home pay."
            }
          },
          {
            "@type": "Question",
            "name": "Is it better to negotiate gross or net salary?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Always negotiate in gross (before tax) figures. This is the standard in the UK and makes comparisons easier. Use a pay rise calculator to understand what the gross figure means for your actual take-home pay after tax, National Insurance, and other deductions."
            }
          }
        ]
      },
      {
        "@type": "WebApplication",
        "name": "Pay Rise Calculator UK",
        "url": "https://www.salarytakehome.co.uk/pay-rise",
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "Any",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "GBP"
        },
        "description": "Free UK pay rise calculator. Calculate how much extra money you'll take home after a salary increase."
      }
    ]
  };

  return (
    <LayoutWrapper breadcrumbs={[{ name: "Home", href: "/" }, { name: "Pay Rise Calculator" }]} fullWidth>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        {/* Main Content */}
        <div className="relative mx-auto px-4 md:px-8 py-10">
          <div className="hidden xl:block absolute right-8 inset-y-8 w-[160px] 2xl:w-[300px]">
            <AdUnit slot="4603525459" hideOnMobile />
            <AdUnit slot="9534353704" hideOnMobile />
            <div className="sticky top-8">
              <AdUnit slot="1315738286" hideOnMobile />
            </div>
          </div>
          <div className="flex-1 xl:pr-[192px] 2xl:pr-[332px]">

            <AdUnit slot="1586479879" hideOnMobile />
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-medium">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                Pay Rise Calculator
              </h1>
              <p className="text-lg md:text-xl text-gray-600">
                See exactly how much extra money hits your bank account after a pay rise
              </p>
              <p className="text-sm text-gray-400 mt-3 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                Last updated: November 2026 · Covers 2026/27 and 2027/28
              </p>
            </div>

            {/* Input Cards */}
            <div className="grid lg:grid-cols-2 gap-4 lg:gap-3 mb-8 lg:scale-[0.92] lg:origin-top 2xl:scale-100">

              {/* Current Salary Card */}
              <div className="bg-white/90 backdrop-blur-light rounded-3xl shadow-medium border border-white/30 p-6 lg:p-4 xl:p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <PoundSterling className="w-5 h-5 text-white" />
                  </div>
                  Your Current Salary
                </h2>

                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Annual salary before the raise
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold text-lg">£</span>
                  <input
                    type="text"
                    value={formData.currentSalary}
                    onChange={(e) => handleNumberInput('currentSalary', e.target.value)}
                    placeholder="50,000"
                    className="w-full pl-10 pr-4 py-4 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-400 text-lg font-semibold bg-white/80 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Pay Rise Card */}
              <div className="bg-white/90 backdrop-blur-light rounded-3xl shadow-medium border border-white/30 p-6 lg:p-4 xl:p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  Your Pay Rise
                </h2>

                {/* Toggle Buttons */}
                <div className="flex gap-3 mb-4">
                  <button
                    onClick={() => updateFormData('raiseType', 'percentage')}
                    className={`flex-1 px-4 py-3 rounded-2xl border-2 transition-all duration-200 font-semibold flex items-center justify-center gap-2 ${
                      formData.raiseType === 'percentage'
                        ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white border-emerald-500 shadow-medium'
                        : 'bg-white/80 text-gray-700 border-gray-200/50 hover:border-emerald-200 hover:bg-white/95'
                    }`}
                  >
                    <Percent className="w-4 h-4" />
                    Percentage
                  </button>
                  <button
                    onClick={() => updateFormData('raiseType', 'amount')}
                    className={`flex-1 px-4 py-3 rounded-2xl border-2 transition-all duration-200 font-semibold flex items-center justify-center gap-2 ${
                      formData.raiseType === 'amount'
                        ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white border-emerald-500 shadow-medium'
                        : 'bg-white/80 text-gray-700 border-gray-200/50 hover:border-emerald-200 hover:bg-white/95'
                    }`}
                  >
                    <PoundSterling className="w-4 h-4" />
                    Fixed Amount
                  </button>
                </div>

                {/* Conditional Input */}
                {formData.raiseType === 'percentage' ? (
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.raisePercentage}
                      onChange={(e) => updateFormData('raisePercentage', e.target.value.replace(/[^\d.]/g, ''))}
                      placeholder="5"
                      className="w-full pr-10 pl-4 py-4 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-400 text-lg font-semibold bg-white/80 transition-all duration-200"
                    />
                    <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold text-lg">%</span>
                  </div>
                ) : (
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold text-lg">£</span>
                    <input
                      type="text"
                      value={formData.raiseAmount}
                      onChange={(e) => handleNumberInput('raiseAmount', e.target.value)}
                      placeholder="5,000"
                      className="w-full pl-10 pr-4 py-4 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-400 text-lg font-semibold bg-white/80 transition-all duration-200"
                    />
                  </div>
                )}

                <p className="text-xs text-gray-500 mt-2">
                  {formData.raiseType === 'percentage'
                    ? 'Enter the percentage increase (e.g., 5 for a 5% raise)'
                    : 'Enter the annual increase amount (e.g., 5,000 for £5,000 more per year)'}
                </p>
              </div>

              {/* Tax Settings Card */}
              <div className="bg-white/90 backdrop-blur-light rounded-3xl shadow-medium border border-white/30 p-6 lg:p-4 xl:p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-white" />
                  </div>
                  Tax Settings
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Tax Year</label>
                    <select
                      value={formData.taxYear}
                      onChange={(e) => updateFormData('taxYear', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-400 font-semibold bg-white/80 transition-all duration-200"
                    >
                      {TAX_YEARS.map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Tax Code (optional)</label>
                    <input
                      type="text"
                      value={formData.taxCode}
                      onChange={(e) => handleTaxCodeChange(e.target.value)}
                      placeholder="1257L"
                      className={`w-full px-4 py-3 border-2 rounded-2xl focus:ring-2 font-semibold bg-white/80 transition-all duration-200 ${
                        taxCodeError ? 'border-red-300 focus:ring-red-500 focus:border-red-400' : 'border-gray-200/50 focus:ring-purple-500 focus:border-purple-400'
                      }`}
                    />
                    {taxCodeError && (
                      <p className="text-xs text-red-500 mt-1">{taxCodeError}</p>
                    )}
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={formData.scottish}
                      onChange={(e) => updateFormData('scottish', e.target.checked)}
                      className="w-5 h-5 text-purple-600 border-gray-300 rounded-lg focus:ring-purple-500 focus:ring-2 transition-all duration-200"
                    />
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-purple-700 transition-colors duration-200">
                      I&apos;m a Scottish taxpayer
                    </span>
                  </label>
                  {formData.scottish && formData.taxYear === "2027/28" && (
<div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3">
                      <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-900">
                        <strong className="font-bold">Provisional:</strong> Scottish rates and bands for
                        2027/28 are set by the Scottish Parliament and had not been announced when this
                        page was last updated. The Scottish Budget is due on 3 December 2026 — until then
                        these figures carry 2026/27 rates forward. Figures for the rest of the UK are confirmed.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Advanced Options Card */}
              <div className="bg-white/90 backdrop-blur-light rounded-3xl shadow-medium border border-white/30 p-6 lg:p-4 xl:p-6">
                {/* Mobile: Collapsible header */}
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="w-full flex items-center justify-between text-left group md:hidden"
                >
                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3 group-hover:text-purple-700 transition-colors duration-200">
                    <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Settings className="w-5 h-5 text-white" />
                    </div>
                    Advanced Options
                  </h2>
                  <ChevronRight className={`w-6 h-6 text-gray-400 transition-all duration-200 group-hover:text-purple-500 ${showAdvanced ? 'rotate-90' : ''}`} />
                </button>

                {/* Desktop: Static header */}
                <h2 className="hidden md:flex text-xl font-bold text-gray-900 items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <Settings className="w-5 h-5 text-white" />
                  </div>
                  Advanced Options
                </h2>

                {/* Mobile: Collapsible content / Desktop: Always visible */}
                <div className={`space-y-4 ${showAdvanced ? 'mt-6 animate-fade-in-slide' : 'hidden'} md:block md:mt-0`}>
                    {/* Student Loan */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Student Loan Plan</label>
                      <select
                        value={formData.studentLoan}
                        onChange={(e) => updateFormData('studentLoan', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-400 font-semibold bg-white/80 transition-all duration-200"
                      >
                        <option value="">No student loan</option>
                        <option value="plan1">Plan 1 (Pre-2012)</option>
                        <option value="plan2">Plan 2 (Post-2012)</option>
                        <option value="plan4">Plan 4 (Scotland)</option>
                        <option value="plan5">Plan 5 (Post-2023)</option>
                        <option value="postgrad">Postgraduate Loan</option>
                      </select>
                    </div>

                    {/* Pension Contributions */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Pension Contributions</label>
                      <div className="flex gap-2 mb-2">
                        <button
                          onClick={() => setFormData(prev => ({ ...prev, pension: { ...prev.pension, type: 'percentage' } }))}
                          className={`flex-1 px-3 py-2 rounded-xl border-2 text-sm font-semibold transition-all duration-200 ${
                            formData.pension.type === 'percentage'
                              ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white border-purple-500'
                              : 'bg-white/80 text-gray-700 border-gray-200/50 hover:border-purple-200'
                          }`}
                        >
                          %
                        </button>
                        <button
                          onClick={() => setFormData(prev => ({ ...prev, pension: { ...prev.pension, type: 'amount' } }))}
                          className={`flex-1 px-3 py-2 rounded-xl border-2 text-sm font-semibold transition-all duration-200 ${
                            formData.pension.type === 'amount'
                              ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white border-purple-500'
                              : 'bg-white/80 text-gray-700 border-gray-200/50 hover:border-purple-200'
                          }`}
                        >
                          £
                        </button>
                      </div>
                      <div className="relative">
                        {formData.pension.type === 'amount' && (
                          <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">£</span>
                        )}
                        <input
                          type="text"
                          value={formData.pension.value}
                          onChange={(e) => {
                            const value = formData.pension.type === 'amount'
                              ? formatNumberInput(e.target.value)
                              : e.target.value.replace(/[^\d.]/g, '');
                            setFormData(prev => ({ ...prev, pension: { ...prev.pension, value } }));
                          }}
                          placeholder={formData.pension.type === 'percentage' ? '5' : '200'}
                          className={`w-full py-3 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-400 font-semibold bg-white/80 transition-all duration-200 ${
                            formData.pension.type === 'amount' ? 'pl-10 pr-4' : 'px-4'
                          }`}
                        />
                        {formData.pension.type === 'percentage' && (
                          <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">%</span>
                        )}
                      </div>
                    </div>
                  </div>
              </div>
            </div>

            {/* In-Content Ad */}
            <AdUnit showScrollHint />

            {/* Results Section */}
            {results ? (
              <div className="relative">
              <div className="bg-white/90 backdrop-blur-medium rounded-3xl shadow-large border border-white/20 p-6 md:p-8 mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Pay Rise Breakdown</h3>

                {/* Hero Delta Card */}
                <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-6 text-white mb-6 shadow-medium relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
                  <div className="relative z-10 text-center">
                    <div className="text-sm opacity-90 mb-2 font-medium">Extra Take-Home Pay Per Year</div>
                    <div className="text-4xl md:text-5xl font-bold mb-3">
                      +<CountUp end={Math.round(results.delta.takeHome)} />
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      <span className="text-lg opacity-90">
                        +£{Math.round(results.delta.takeHome / 12).toLocaleString()} per month
                      </span>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 w-2 h-2 bg-white/30 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-6 right-8 w-1 h-1 bg-white/40 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                </div>

                {/* Effective Tax Rate Info Box */}
                <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 mb-6">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-gray-900">Effective tax rate on your raise:</span>
                      <span className="ml-2 text-gray-700 font-semibold">{results.effectiveTaxRate.toFixed(1)}%</span>
                      <p className="text-sm text-gray-600 mt-1">
                        Of your {formatCurrency(results.delta.gross)} raise, {formatCurrency(results.delta.gross - results.delta.takeHome)} goes to taxes and deductions
                      </p>
                    </div>
                  </div>
                </div>

                {/* Side-by-Side Comparison Table */}
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  {/* Before Column */}
                  <div className="bg-blue-50 rounded-2xl p-4 md:p-5 border-2 border-blue-200">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">Before</h4>
                    <div className="bg-white rounded-xl p-4 mb-4">
                      <div className="text-center">
                        <div className="text-sm text-gray-600 mb-1">Annual Take-Home</div>
                        <div className="text-xl md:text-2xl font-bold text-gray-900">
                          {formatCurrency(results.before.takeHome)}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between py-2">
                        <span className="text-gray-600">Gross Salary</span>
                        <span className="font-semibold">{formatCurrency(results.before.gross)}</span>
                      </div>
                      <div className="flex justify-between py-2 border-t border-blue-200">
                        <span className="text-gray-600">Income Tax</span>
                        <span className="text-red-600">-{formatCurrency(results.before.tax)}</span>
                      </div>
                      <div className="flex justify-between py-2 border-t border-blue-200">
                        <span className="text-gray-600">National Insurance</span>
                        <span className="text-red-600">-{formatCurrency(results.before.ni)}</span>
                      </div>
                      {results.before.studentLoan > 0 && (
                        <div className="flex justify-between py-2 border-t border-blue-200">
                          <span className="text-gray-600">Student Loan</span>
                          <span className="text-red-600">-{formatCurrency(results.before.studentLoan)}</span>
                        </div>
                      )}
                      {results.before.pension > 0 && (
                        <div className="flex justify-between py-2 border-t border-blue-200">
                          <span className="text-gray-600">Pension</span>
                          <span className="text-red-600">-{formatCurrency(results.before.pension)}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Delta Column */}
                  <div className="bg-emerald-50 rounded-2xl p-4 md:p-5 border-2 border-emerald-300">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">Difference</h4>
                    <div className="bg-white rounded-xl p-4 mb-4">
                      <div className="text-center">
                        <div className="text-sm text-gray-600 mb-1">Extra Take-Home</div>
                        <div className="text-xl md:text-2xl font-bold text-emerald-600">
                          +{formatCurrency(results.delta.takeHome)}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between py-2">
                        <span className="text-gray-600">Gross Increase</span>
                        <span className="font-semibold text-emerald-600">+{formatCurrency(results.delta.gross)}</span>
                      </div>
                      <div className="flex justify-between py-2 border-t border-emerald-200">
                        <span className="text-gray-600">Extra Tax</span>
                        <span className="text-red-600">-{formatCurrency(results.delta.tax)}</span>
                      </div>
                      <div className="flex justify-between py-2 border-t border-emerald-200">
                        <span className="text-gray-600">Extra NI</span>
                        <span className="text-red-600">-{formatCurrency(results.delta.ni)}</span>
                      </div>
                      {results.delta.studentLoan > 0 && (
                        <div className="flex justify-between py-2 border-t border-emerald-200">
                          <span className="text-gray-600">Extra Student Loan</span>
                          <span className="text-red-600">-{formatCurrency(results.delta.studentLoan)}</span>
                        </div>
                      )}
                      {results.delta.pension > 0 && (
                        <div className="flex justify-between py-2 border-t border-emerald-200">
                          <span className="text-gray-600">Extra Pension</span>
                          <span className="text-red-600">-{formatCurrency(results.delta.pension)}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* After Column */}
                  <div className="bg-green-50 rounded-2xl p-4 md:p-5 border-2 border-green-200">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">After</h4>
                    <div className="bg-white rounded-xl p-4 mb-4">
                      <div className="text-center">
                        <div className="text-sm text-gray-600 mb-1">Annual Take-Home</div>
                        <div className="text-xl md:text-2xl font-bold text-green-600">
                          {formatCurrency(results.after.takeHome)}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between py-2">
                        <span className="text-gray-600">Gross Salary</span>
                        <span className="font-semibold">{formatCurrency(results.after.gross)}</span>
                      </div>
                      <div className="flex justify-between py-2 border-t border-green-200">
                        <span className="text-gray-600">Income Tax</span>
                        <span className="text-red-600">-{formatCurrency(results.after.tax)}</span>
                      </div>
                      <div className="flex justify-between py-2 border-t border-green-200">
                        <span className="text-gray-600">National Insurance</span>
                        <span className="text-red-600">-{formatCurrency(results.after.ni)}</span>
                      </div>
                      {results.after.studentLoan > 0 && (
                        <div className="flex justify-between py-2 border-t border-green-200">
                          <span className="text-gray-600">Student Loan</span>
                          <span className="text-red-600">-{formatCurrency(results.after.studentLoan)}</span>
                        </div>
                      )}
                      {results.after.pension > 0 && (
                        <div className="flex justify-between py-2 border-t border-green-200">
                          <span className="text-gray-600">Pension</span>
                          <span className="text-red-600">-{formatCurrency(results.after.pension)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Monthly Breakdown Card */}
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <h4 className="font-bold text-gray-900 mb-3">Monthly Breakdown</h4>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-sm text-gray-600">Before</div>
                      <div className="font-bold text-gray-900">{formatCurrency(results.before.takeHome / 12)}/mo</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Increase</div>
                      <div className="font-bold text-emerald-600">+{formatCurrency(results.delta.takeHome / 12)}/mo</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">After</div>
                      <div className="font-bold text-green-600">{formatCurrency(results.after.takeHome / 12)}/mo</div>
                    </div>
                  </div>
                </div>
              </div>
              </div>
            ) : (
              /* Empty State */
              <div className="bg-white/90 backdrop-blur-medium rounded-3xl shadow-large border border-white/30 p-12 text-center mb-8">
                <TrendingUp className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Enter Your Details</h3>
                <p className="text-gray-600 text-lg">See how much of your pay rise you&apos;ll actually keep</p>
              </div>
            )}

            {/* Information Cards */}
            <div className="space-y-6">

              {/* Section Header */}
              <h2 className="text-2xl font-bold text-gray-900">Understanding Your Pay Rise</h2>

              {/* Grid of Topic Cards */}
              <div className="grid lg:grid-cols-2 gap-6">

                {/* UK Tax Brackets Card */}
                <div className="bg-white rounded-2xl border border-red-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <PoundSterling className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-xl">UK Tax Brackets 2026/27</h3>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    Your pay rise is taxed at your <strong>marginal rate</strong> - the highest band your income reaches:
                  </p>
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-gray-500">
                          <th className="pb-2">Band</th>
                          <th className="pb-2">Income</th>
                          <th className="pb-2">Rate</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-700">
                        <tr className="border-t border-gray-200">
                          <td className="py-2 font-medium">Personal Allowance</td>
                          <td>Up to £12,570</td>
                          <td className="text-green-600 font-semibold">0%</td>
                        </tr>
                        <tr className="border-t border-gray-200">
                          <td className="py-2 font-medium">Basic Rate</td>
                          <td>£12,571 - £50,270</td>
                          <td className="text-amber-600 font-semibold">20%</td>
                        </tr>
                        <tr className="border-t border-gray-200">
                          <td className="py-2 font-medium">Higher Rate</td>
                          <td>£50,271 - £125,140</td>
                          <td className="text-orange-600 font-semibold">40%</td>
                        </tr>
                        <tr className="border-t border-gray-200">
                          <td className="py-2 font-medium">Additional Rate</td>
                          <td>Over £125,140</td>
                          <td className="text-red-600 font-semibold">45%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="pt-2 border-t border-gray-100">
                    <a href="https://www.gov.uk/income-tax-rates" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
                      <ChevronRight className="w-3 h-3" />
                      GOV.UK - Income Tax Rates
                    </a>
                  </div>
                </div>

                {/* National Insurance Card */}
                <div className="bg-white rounded-2xl border border-orange-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-xl">National Insurance on Your Raise</h3>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    NI is deducted <strong>on top of income tax</strong>, increasing your effective tax rate on a pay rise:
                  </p>
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-gray-500">
                          <th className="pb-2">Earnings</th>
                          <th className="pb-2">NI Rate</th>
                          <th className="pb-2">Combined*</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-700">
                        <tr className="border-t border-gray-200">
                          <td className="py-2">£12,570 - £50,270</td>
                          <td className="font-semibold">8%</td>
                          <td className="text-amber-600 font-semibold">28%</td>
                        </tr>
                        <tr className="border-t border-gray-200">
                          <td className="py-2">£50,271 - £125,140</td>
                          <td className="font-semibold">2%</td>
                          <td className="text-orange-600 font-semibold">42%</td>
                        </tr>
                        <tr className="border-t border-gray-200">
                          <td className="py-2">Over £125,140</td>
                          <td className="font-semibold">2%</td>
                          <td className="text-red-600 font-semibold">47%</td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="text-xs text-gray-500 mt-2">*Tax + NI combined rate</p>
                  </div>
                  <div className="pt-2 border-t border-gray-100">
                    <a href="https://www.gov.uk/national-insurance" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
                      <ChevronRight className="w-3 h-3" />
                      GOV.UK - National Insurance
                    </a>
                  </div>
                </div>

                {/* £100k Tax Trap Card */}
                <div className="bg-white rounded-2xl border border-red-200 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-rose-700 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <AlertTriangle className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-xl">The £100k Tax Trap</h3>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
                    <p className="text-red-800 text-sm font-medium mb-2">
                      Earning between £100,000 and £125,140? Your effective tax rate is <strong>60%</strong>!
                    </p>
                    <p className="text-red-700 text-sm">
                      For every £2 you earn over £100k, you lose £1 of your Personal Allowance - creating a hidden 60% tax rate on pay rises in this band.
                    </p>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    <strong>Example:</strong> A £5,000 pay rise from £100k to £105k could leave you with only £2,000 extra take-home pay.
                  </p>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Learn More</p>
                    <div className="flex flex-wrap gap-2">
                      <a href="/blog/100k-tax-trap" className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-700 font-medium">
                        <ChevronRight className="w-4 h-4" />How to Avoid the £100k Tax Trap
                      </a>
                      <a href="/blog/100k-salary-take-home" className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-700 font-medium">
                        <ChevronRight className="w-4 h-4" />£100k Salary Take-Home
                      </a>
                      <a href="/blog/90k-salary-take-home" className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-700 font-medium">
                        <ChevronRight className="w-4 h-4" />£90k Salary Take-Home
                      </a>
                    </div>
                  </div>
                </div>

                {/* Pension & Salary Sacrifice Card */}
                <div className="bg-white rounded-2xl border border-blue-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <Wallet className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-xl">Pension & Salary Sacrifice Tips</h3>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    Smart pension contributions can help you <strong>keep more of your pay rise</strong>:
                  </p>
                  <ul className="space-y-2 text-sm text-gray-700 mb-4">
                    <li className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span><strong>Tax relief:</strong> Pension contributions reduce your taxable income, giving relief at your marginal rate</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span><strong>Salary sacrifice:</strong> Also saves National Insurance (8% or 2%)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span><strong>£100k earners:</strong> Contribute enough to stay below £100k and keep your full Personal Allowance</span>
                    </li>
                  </ul>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Learn More</p>
                    <div className="flex flex-wrap gap-2">
                      <a href="/blog/pension-contributions-tax-relief" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium">
                        <ChevronRight className="w-4 h-4" />Pension Tax Relief
                      </a>
                      <a href="/blog/salary-sacrifice-complete-guide" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium">
                        <ChevronRight className="w-4 h-4" />Salary Sacrifice Guide
                      </a>
                    </div>
                  </div>
                </div>

                {/* Student Loan Impact Card */}
                <div className="bg-white rounded-2xl border border-purple-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-xl">Student Loan & Your Pay Rise</h3>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    Student loans add <strong>another 9%</strong> deduction on income above your threshold:
                  </p>
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-gray-500">
                          <th className="pb-2">Plan</th>
                          <th className="pb-2">Threshold</th>
                          <th className="pb-2">Rate</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-700">
                        <tr className="border-t border-gray-200">
                          <td className="py-2 font-medium">Plan 1</td>
                          <td>£26,900</td>
                          <td className="font-semibold">9%</td>
                        </tr>
                        <tr className="border-t border-gray-200">
                          <td className="py-2 font-medium">Plan 2</td>
                          <td>£29,385</td>
                          <td className="font-semibold">9%</td>
                        </tr>
                        <tr className="border-t border-gray-200">
                          <td className="py-2 font-medium">Plan 5</td>
                          <td>£25,000</td>
                          <td className="font-semibold">9%</td>
                        </tr>
                        <tr className="border-t border-gray-200">
                          <td className="py-2 font-medium">Postgrad</td>
                          <td>£21,000</td>
                          <td className="font-semibold">6%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">
                    <strong>Total deduction example:</strong> A higher-rate taxpayer with Plan 2 loan pays 40% tax + 2% NI + 9% student loan = <span className="text-red-600 font-bold">51%</span> on their pay rise above £50,270. A bigger deduction does not always mean a bigger cost — the <a href="/student-loan-repayment" className="text-purple-600 hover:underline font-medium">student loan repayment calculator</a> shows whether you will clear the loan or have it written off, and if the extra pay is better aimed at real debt, the <a href="/debts" className="text-purple-600 hover:underline font-medium">debt repayment calculator</a> will compare the options.
                  </p>
                  <div className="space-y-2">
                    <a href="/blog/student-loan-repayment-guide" className="inline-flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 font-medium">
                      <ChevronRight className="w-4 h-4" />Student Loan Repayment Guide
                    </a>
                  </div>
                </div>

                {/* How This Calculator Works Card */}
                <div className="bg-white rounded-2xl border border-emerald-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <Calculator className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-xl">How This Calculator Works</h3>
                  </div>
                  <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 text-sm">
                    <li>Calculates your current take-home pay after all deductions</li>
                    <li>Applies your pay rise (percentage or fixed amount)</li>
                    <li>Recalculates take-home pay with the new salary</li>
                    <li>Shows exactly how much extra money you&apos;ll receive</li>
                    <li>Displays the effective tax rate on your raise</li>
                  </ol>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="bg-white rounded-2xl border border-teal-100 shadow-medium p-6 md:p-8 hover:shadow-lg transition-all duration-200">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                    <HelpCircle className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="font-bold text-gray-900 text-xl md:text-2xl">Pay Rise FAQs</h2>
                </div>
                <div className="space-y-5">
                  <div className="pb-5 border-b border-gray-200">
                    <h4 className="font-bold text-gray-900 text-base mb-2">How much of my pay rise will I actually take home?</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      It depends on your marginal tax rate. Basic rate taxpayers keep around 68% (after 20% tax + 8% NI). Higher rate taxpayers keep around 58% (40% + 2%). Those earning £100k-£125k may only keep 40% due to Personal Allowance reduction.
                    </p>
                  </div>
                  <div className="pb-5 border-b border-gray-200">
                    <h4 className="font-bold text-gray-900 text-base mb-2">Will a pay rise push me into a higher tax bracket?</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Only the portion above each threshold is taxed at the higher rate. If your salary goes from £48k to £52k, only the £1,730 above £50,270 is taxed at 40% - the rest stays at 20%. You&apos;ll always take home more with a pay rise.
                    </p>
                  </div>
                  <div className="pb-5 border-b border-gray-200">
                    <h4 className="font-bold text-gray-900 text-base mb-2">Should I put my pay rise into a pension?</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      It can be tax-efficient, especially for higher earners. Pension contributions get tax relief at your marginal rate (20%, 40%, or 45%). If you use salary sacrifice, you also save National Insurance. This is particularly valuable for those earning £100k+ to avoid the 60% tax trap.
                    </p>
                  </div>
                  <div className="pb-5 border-b border-gray-200">
                    <h4 className="font-bold text-gray-900 text-base mb-2">When will I see my pay rise in my payslip?</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      This depends on your employer&apos;s payroll schedule. Most employers process pay rises from the start of the next pay period after it&apos;s approved. Your tax code usually adjusts automatically through PAYE &mdash; see our <a href="/blog/understanding-uk-tax-code" className="text-blue-600 hover:text-blue-800 underline font-semibold">guide to UK tax codes</a> if yours looks wrong after a rise.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-base mb-2">Is it better to negotiate gross or net salary?</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Always negotiate in gross (before tax) figures. This is the standard in the UK and makes comparisons easier. Use this calculator to understand what the gross figure means for your actual take-home pay.
                    </p>
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-medium p-6 md:p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                    <Building className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="font-bold text-gray-900 text-xl md:text-2xl">Disclaimer</h2>
                </div>
                <p className="text-gray-600 text-sm">
                  This calculator provides estimates based on standard UK tax rules for the selected tax year.
                  Individual circumstances may vary. For complex tax situations, please consult a qualified
                  accountant or tax advisor. This tool is for informational purposes only and should not be
                  considered financial advice.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Related Reading */}
        <div className="mx-auto px-8 mt-6 mb-8 xl:pr-[192px] 2xl:pr-[332px]">
          <div className="max-w-6xl">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Related Reading</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              <a href="/blog/autumn-budget-2026-what-it-means-for-your-pay" className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                <span className="text-xs font-semibold text-blue-600">Tax Updates</span>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mt-1">Autumn Budget 2026: What It Means for Your Pay</p>
              </a>
              <a href="/blog/pay-rise-negotiation-guide" className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                <span className="text-xs font-semibold text-blue-600">Money Tips</span>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mt-1">How to Negotiate a Pay Rise in 2026</p>
              </a>
              <a href="/blog/maximize-take-home-pay-2024" className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                <span className="text-xs font-semibold text-blue-600">Money Tips</span>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mt-1">How to Maximise Your Take Home Pay</p>
              </a>
              <a href="/blog/50k-salary-take-home" className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                <span className="text-xs font-semibold text-blue-600">Salary Guide</span>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mt-1">£50k Salary Take Home Pay Breakdown</p>
              </a>
              <a href="/blog/80k-salary-take-home" className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                <span className="text-xs font-semibold text-blue-600">Salary Guide</span>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mt-1">£80k Salary Take Home Pay Breakdown</p>
              </a>
              <a href="/mortgages" className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                <span className="text-xs font-semibold text-emerald-600">Calculator</span>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mt-1">Mortgage Affordability Calculator</p>
              </a>
              <a href="/tax-code" className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                <span className="text-xs font-semibold text-emerald-600">Tool</span>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mt-1">Check Your Tax Code After a Pay Rise</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  );
}
