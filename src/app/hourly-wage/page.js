"use client";
import React, { useState, useMemo } from 'react';
import { Clock, TrendingUp, Info, HelpCircle, Lightbulb } from 'lucide-react';
import LayoutWrapper from '../components/LayoutWrapper';
import AdUnit from '../components/AdUnit';

export default function HourlyWage() {
  const [formData, setFormData] = useState({
    annualSalary: '',
    hoursPerWeek: '40',
    weeksPerYear: '52',
    unpaidLeave: '0',
  });

  const formatNumber = (value) => {
    const num = value.replace(/[^\d]/g, '');
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const results = useMemo(() => {
    const salary = parseFloat(formData.annualSalary.replace(/,/g, '')) || 0;
    const hoursPerWeek = parseFloat(formData.hoursPerWeek) || 40;
    const weeksPerYear = parseFloat(formData.weeksPerYear) || 52;
    const unpaidWeeks = parseFloat(formData.unpaidLeave) || 0;

    if (salary <= 0 || hoursPerWeek <= 0 || weeksPerYear <= 0) return null;

    const paidWeeks = weeksPerYear - unpaidWeeks;
    const totalHours = hoursPerWeek * paidWeeks;
    const hourlyRate = salary / totalHours;
    const monthlyRate = salary / 12;
    const weeklyRate = salary / paidWeeks;
    const dailyRate = hourlyRate * 8;

    return { hourlyRate, monthlyRate, weeklyRate, dailyRate, totalHours, paidWeeks };
  }, [formData]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount || 0);
  };

  return (
    <LayoutWrapper breadcrumbs={[{ name: "Home", href: "/" }, { name: "Hourly Wage Calculator" }]} fullWidth>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [{
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How do I convert my hourly wage to an annual salary?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Multiply hourly rate by hours per week, then by 52 weeks. E.g. £15/hour × 37.5 hours × 52 weeks = £29,250 per year. Standard full-time is 37.5 hours per week in the UK."
                }
              },
              {
                "@type": "Question",
                "name": "What is the National Living Wage in 2026/27?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "From 1 April 2026, the National Living Wage for workers aged 21 and over rose by 4.1% to £12.71 per hour (up from £12.21). This equates to approximately £24,784.50 per year for a full-time worker on a 37.5-hour week. 18-20 year olds get £10.85/hour, and 16-17 year olds and apprentices get £8.00/hour."
                }
              },
              {
                "@type": "Question",
                "name": "How many working hours are there in a year?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "A standard full-time working year in the UK is 1,950 hours (37.5 hours per week × 52 weeks). Some employers use 40 hours per week (2,080 hours per year). After deducting 28 days of statutory holiday, the actual working hours are around 1,740-1,850."
                }
              },
              {
                "@type": "Question",
                "name": "How much tax will I pay on my hourly wage?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Tax depends on your total annual earnings. If your hourly wage equates to less than £12,570 per year, you pay no income tax. Between £12,570 and £50,270 you pay 20%, between £50,270 and £125,140 you pay 40%, and above £125,140 you pay 45%."
                }
              },
              {
                "@type": "Question",
                "name": "What is the difference between gross and net hourly pay?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Gross hourly pay is your rate before any deductions. Net hourly pay is what you actually receive after income tax, National Insurance, student loan repayments, and pension contributions are deducted. A £20 gross hourly wage typically works out to around £15-16 net for a basic rate taxpayer."
                }
              },
              {
                "@type": "Question",
                "name": "What is the Real Living Wage vs the National Living Wage?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The National Living Wage (£12.71/hour from April 2026 for ages 21+) is the legal minimum set by the UK government. The Real Living Wage is a voluntary higher rate set by the Living Wage Foundation based on actual living costs. Over 14,000 UK employers choose to pay the Real Living Wage."
                }
              },
              {
                "@type": "Question",
                "name": "How do I check if my employer is paying me the correct hourly rate?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Divide your gross pay on your payslip by the total hours worked that pay period. Compare this to the National Minimum Wage for your age group. If you believe you're being underpaid, contact HMRC's National Minimum Wage helpline on 0800 917 2368 or use the ACAS helpline. Employers can be fined for paying below the minimum wage."
                }
              }
            ]
          },
          {
            "@type": "WebApplication",
            "name": "Hourly Wage Calculator UK",
            "url": "https://www.salarytakehome.co.uk/hourly-wage",
            "applicationCategory": "FinanceApplication",
            "operatingSystem": "Any",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "GBP"
            },
            "description": "Free UK hourly wage calculator. Convert your annual salary to an hourly rate based on your working hours."
          }]
        }) }}
      />
      <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="hidden xl:block absolute right-8 inset-y-8 w-[160px]">
          <AdUnit slot="4603525459" hideOnMobile />
          <div className="sticky top-8">
            <AdUnit slot="9534353704" hideOnMobile />
          </div>
        </div>
        <div className="relative mx-auto px-8 py-10">
          <div className="flex-1 xl:pr-[192px]">
            <AdUnit slot="1586479879" hideOnMobile />
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1566a0] to-[#1e90c6] rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                Hourly Wage Calculator
              </h1>
              <p className="text-base text-gray-700">
                Use this hourly wage calculator to quickly work out your hourly rate from an annual salary, weekly pay, or monthly income.
              </p>
              <p className="text-base text-gray-700 mt-3">
                Whether you're comparing job offers, checking your pay against the UK minimum wage, or budgeting your earnings, this tool helps you calculate your hourly pay accurately based on your working hours.
              </p>
              <p className="text-sm text-gray-400 mt-3 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                Last updated: November 2026 · Reflects 2026/27 tax year
              </p>
            </div>

            <div className="grid xl:grid-cols-2 gap-4 lg:gap-3 lg:scale-[0.92] lg:origin-top 2xl:scale-100">
            {/* Form */}
            <div className="space-y-5">
              <div className="bg-white/90 backdrop-blur-light rounded-3xl shadow-medium border border-white/30 p-6 lg:p-4 xl:p-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Annual Salary</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold text-lg">£</span>
                  <input
                    type="text"
                    value={formData.annualSalary}
                    onChange={(e) => setFormData({ ...formData, annualSalary: formatNumber(e.target.value) })}
                    placeholder="50,000"
                    className="w-full pl-10 pr-4 py-4 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-400 text-lg font-semibold bg-white/80 transition-all duration-200"
                  />
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-light rounded-3xl shadow-medium border border-white/30 p-6 lg:p-4 xl:p-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Hours Per Week</label>
                <input
                  type="number"
                  value={formData.hoursPerWeek}
                  onChange={(e) => setFormData({ ...formData, hoursPerWeek: e.target.value })}
                  min="1"
                  max="168"
                  className="w-full px-4 py-4 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-400 text-lg font-semibold bg-white/80 transition-all duration-200"
                />
              </div>

              <div className="bg-white/90 backdrop-blur-light rounded-3xl shadow-medium border border-white/30 p-6 lg:p-4 xl:p-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Weeks Worked Per Year</label>
                <select
                  value={formData.weeksPerYear}
                  onChange={(e) => setFormData({ ...formData, weeksPerYear: e.target.value })}
                  className="w-full px-4 py-4 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-400 font-semibold bg-white/80 transition-all duration-200"
                >
                  <option value="52">52 weeks (full year)</option>
                  <option value="48">48 weeks (4 weeks holiday)</option>
                  <option value="46">46 weeks (6 weeks holiday)</option>
                  <option value="39">39 weeks (term time only)</option>
                </select>
              </div>

              <div className="bg-white/90 backdrop-blur-light rounded-3xl shadow-medium border border-white/30 p-6 lg:p-4 xl:p-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Unpaid Leave (weeks)</label>
                <input
                  type="number"
                  value={formData.unpaidLeave}
                  onChange={(e) => setFormData({ ...formData, unpaidLeave: e.target.value })}
                  min="0"
                  className="w-full px-4 py-4 border-2 border-gray-200/50 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-400 text-lg font-semibold bg-white/80 transition-all duration-200"
                />
                <p className="text-xs text-gray-500 mt-2">Enter weeks of unpaid leave if applicable</p>
              </div>
            </div>

            {/* Results */}
            <div className="xl:col-span-1">
              <div className="sticky top-8">
                {results ? (
                  <div className="bg-white/90 backdrop-blur-medium rounded-3xl shadow-large border border-white/20 p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Hourly Rates</h3>
                    
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white mb-5 shadow-medium">
                      <div className="text-sm opacity-90 mb-2">Hourly Rate</div>
                      <div className="text-4xl font-bold">{formatCurrency(results.hourlyRate)}</div>
                      <div className="text-sm opacity-90 mt-2">per hour</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                        <div className="text-xs text-gray-600 mb-1">Daily (8h)</div>
                        <div className="text-xl font-bold text-gray-900">{formatCurrency(results.dailyRate)}</div>
                      </div>
                      <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                        <div className="text-xs text-gray-600 mb-1">Weekly</div>
                        <div className="text-xl font-bold text-gray-900">{formatCurrency(results.weeklyRate)}</div>
                      </div>
                      <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                        <div className="text-xs text-gray-600 mb-1">Monthly</div>
                        <div className="text-xl font-bold text-gray-900">{formatCurrency(results.monthlyRate)}</div>
                      </div>
                      <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                        <div className="text-xs text-gray-600 mb-1">Annual</div>
                        <div className="text-xl font-bold text-gray-900">£{formData.annualSalary || '0'}</div>
                      </div>
                    </div>

                    <div className="space-y-3 pt-6 border-t border-gray-100">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total Hours Per Year</span>
                        <span className="font-semibold text-gray-900">{results.totalHours.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Paid Weeks</span>
                        <span className="font-semibold text-gray-900">{results.paidWeeks}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white/90 backdrop-blur-medium rounded-3xl shadow-large border border-white/30 p-6 text-center">
                    <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Enter Your Details</h3>
                    <p className="text-gray-600">Fill in your salary and hours to see your hourly rate</p>
                  </div>
                )}
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* UK Minimum Wage Information Card */}
        <div className="flex gap-6 mx-auto px-8 mt-6">
          <div className="flex-1 xl:pr-[192px]">
            <div className="relative group overflow-hidden bg-white rounded-2xl border border-blue-100 shadow-medium p-8 hover:shadow-lg transition-all duration-200">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                    <Info className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-bold text-gray-900 text-2xl">UK Minimum Wage Information</h2>
                </div>

                <p className="text-gray-700 text-base leading-relaxed mb-6">
                  In the United Kingdom, the National Minimum Wage (NMW) and National Living Wage (NLW) rates that employers must pay (set by the UK government and usually updated every April) are as follows:
                </p>

                <h4 className="font-bold text-gray-900 text-lg mb-4">Current statutory minimum hourly rates (effective from 1 April 2026):</h4>

                <div className="overflow-x-auto mb-6">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-3 px-4 font-bold text-gray-900 text-base">Age / Status</th>
                        <th className="text-left py-3 px-4 font-bold text-gray-900 text-base">Hourly rate (from 1 Apr 2026)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 text-base">21 and over (National Living Wage)</td>
                        <td className="py-3 px-4 text-gray-900 font-semibold text-base">£12.71</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 text-base">18-20</td>
                        <td className="py-3 px-4 text-gray-900 font-semibold text-base">£10.85</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 text-base">16-17</td>
                        <td className="py-3 px-4 text-gray-900 font-semibold text-base">£8.00</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 text-base">Apprentice†</td>
                        <td className="py-3 px-4 text-gray-900 font-semibold text-base">£8.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">
                  †Apprentice rate applies if under 19 or in the first year of their apprenticeship. Older apprentices after first year get the age-based rate.
                </p>

                <p className="text-gray-700 text-base leading-relaxed mb-6">
                  These are legal minimum pay rates; most workers must be paid at least these amounts per hour.
                </p>

                <h4 className="font-bold text-gray-900 text-lg mb-4">What this means in practice</h4>

                <ul className="list-disc list-outside ml-6 space-y-2 mb-6 text-gray-700 text-base leading-relaxed">
                  <li className="pl-2">If you're 21 or older, the legal minimum hourly wage you must be paid is £12.71.</li>
                  <li className="pl-2">For younger workers and apprentices, the rates are lower to reflect different labour market considerations.</li>
                  <li className="pl-2">From 1 April 2027 every band rises by 3.9% and the National Living Wage becomes £13.21 — see our <a href="/blog/uk-minimum-wage-2027-28" className="text-blue-600 hover:text-blue-800 underline font-semibold">UK Minimum Wage 2027/28 guide</a> for the full table and what it is worth after tax.</li>
                </ul>

                <h4 className="font-bold text-gray-900 text-lg mb-4">Note</h4>

                <p className="text-gray-700 text-base leading-relaxed">
                  There's also something called the "Real Living Wage" (set independently by the <a href="https://www.livingwage.org.uk/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">Living Wage Foundation</a>) which is higher than the statutory rates — for example, around £13.45 nationwide and £14.80 in London — but this is voluntary for employers to pay.
                </p>

                <p className="text-gray-700 text-base leading-relaxed mt-4">
                  For official minimum wage rates, visit <a href="https://www.gov.uk/national-minimum-wage-rates" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">GOV.UK National Minimum Wage Rates</a>. To understand how your hourly wage translates to take-home pay after tax, see our <a href="/blog/maximize-take-home-pay-2024" className="text-blue-600 hover:text-blue-800 underline font-semibold">guide to maximising your take-home pay</a>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why knowing your hourly wage matters Card */}
        <div className="flex gap-6 mx-auto px-8 mt-4">
          <div className="flex-1 xl:pr-[192px]">
            <div className="relative group overflow-hidden bg-white rounded-2xl border border-blue-100 shadow-medium p-8 hover:shadow-lg transition-all duration-200">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                    <Lightbulb className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-bold text-gray-900 text-2xl">Why knowing your hourly wage matters</h2>
                </div>

                <p className="text-gray-700 text-base leading-relaxed mb-4">Knowing your hourly pay can help you:</p>

                <ul className="list-disc list-outside ml-6 space-y-2 mb-6 text-gray-700 text-base leading-relaxed">
                  <li className="pl-2">Compare job offers fairly</li>
                  <li className="pl-2">Check if you are paid minimum wage</li>
                  <li className="pl-2">Understand the value of overtime</li>
                  <li className="pl-2">Budget more accurately</li>
                  <li className="pl-2">Negotiate pay or freelance rates</li>
                  <li className="pl-2">Decide whether extra hours are worth it</li>
                </ul>

                <p className="text-gray-700 text-base leading-relaxed">
                  Even salaried workers benefit from knowing their real hourly rate. If you're considering a pay rise, our <a href="/blog/pay-rise-negotiation-guide" className="text-blue-600 hover:text-blue-800 underline font-semibold">pay rise negotiation guide</a> can help you make a stronger case using your hourly rate as evidence.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Understanding Your Tax on Hourly Pay Card */}
        <div className="flex gap-6 mx-auto px-8 mt-4">
          <div className="flex-1 xl:pr-[192px]">
            <div className="relative group overflow-hidden bg-white rounded-2xl border border-purple-100 shadow-medium p-8 hover:shadow-lg transition-all duration-200">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                    <TrendingUp className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-bold text-gray-900 text-2xl">Understanding Your Tax on Hourly Pay</h2>
                </div>

                <p className="text-gray-700 text-base leading-relaxed mb-6">
                  Your hourly rate determines your annual salary, which determines your tax band. Here&apos;s how common hourly rates translate to take-home pay for a standard 37.5-hour working week:
                </p>

                <div className="overflow-x-auto mb-6">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-3 px-4 font-bold text-gray-900 text-base">Hourly Rate</th>
                        <th className="text-left py-3 px-4 font-bold text-gray-900 text-base">Annual Salary</th>
                        <th className="text-left py-3 px-4 font-bold text-gray-900 text-base">Tax Band</th>
                        <th className="text-left py-3 px-4 font-bold text-gray-900 text-base">Take-Home/Hour</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 text-base">£12.71</td>
                        <td className="py-3 px-4 text-gray-700 text-base">£24,785</td>
                        <td className="py-3 px-4 text-green-600 font-semibold text-base">Basic (20%)</td>
                        <td className="py-3 px-4 text-gray-900 font-semibold text-base">~£10.96</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 text-base">£15.00</td>
                        <td className="py-3 px-4 text-gray-700 text-base">£29,250</td>
                        <td className="py-3 px-4 text-green-600 font-semibold text-base">Basic (20%)</td>
                        <td className="py-3 px-4 text-gray-900 font-semibold text-base">~£12.60</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 text-base">£20.00</td>
                        <td className="py-3 px-4 text-gray-700 text-base">£39,000</td>
                        <td className="py-3 px-4 text-green-600 font-semibold text-base">Basic (20%)</td>
                        <td className="py-3 px-4 text-gray-900 font-semibold text-base">~£16.20</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 text-base">£26.00</td>
                        <td className="py-3 px-4 text-gray-700 text-base">£50,700</td>
                        <td className="py-3 px-4 text-amber-600 font-semibold text-base">Higher (40%)</td>
                        <td className="py-3 px-4 text-gray-900 font-semibold text-base">~£20.49</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-700 text-base">£35.00</td>
                        <td className="py-3 px-4 text-gray-700 text-base">£68,250</td>
                        <td className="py-3 px-4 text-orange-600 font-semibold text-base">Higher (40%)</td>
                        <td className="py-3 px-4 text-gray-900 font-semibold text-base">~£25.71</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-gray-700 text-sm leading-relaxed">
                  Take-home per hour is annual take-home pay divided by 1,950 hours (37.5 hours × 52 weeks), on 2026/27 rUK rates with a standard 1257L tax code, no pension and no student loan. Only the slice above £50,270 is taxed at 40%, which is why £26/hour still keeps most of the basic-rate profile. Scottish rates differ. For a detailed breakdown, read our <a href="/blog/uk-minimum-wage-2026-27" className="text-blue-600 hover:text-blue-800 underline font-semibold">guide to UK minimum wage rates</a> or use the <a href="/take-home-pay-calculator" className="text-blue-600 hover:text-blue-800 underline font-semibold">take-home pay calculator</a> for your exact figures.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Overtime & Your Effective Hourly Rate Card */}
        <div className="flex gap-6 mx-auto px-8 mt-4">
          <div className="flex-1 xl:pr-[192px]">
            <div className="relative group overflow-hidden bg-white rounded-2xl border border-orange-100 shadow-medium p-8 hover:shadow-lg transition-all duration-200">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                    <Clock className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-bold text-gray-900 text-2xl">Overtime &amp; Your Effective Hourly Rate</h2>
                </div>

                <p className="text-gray-700 text-base leading-relaxed mb-4">
                  If you regularly work unpaid overtime, your effective hourly rate could be significantly lower than your contract states. This matters because:
                </p>

                <ul className="list-disc list-outside ml-6 space-y-2 mb-6 text-gray-700 text-base leading-relaxed">
                  <li className="pl-2"><strong>Unpaid overtime reduces your true rate</strong> — working 45 hours on a 37.5-hour contract at £30,000 means your real hourly rate is £12.82, not £15.38</li>
                  <li className="pl-2"><strong>It could push you below minimum wage</strong> — if unpaid overtime drops your effective rate below £12.71/hour, your employer may be breaking the law</li>
                  <li className="pl-2"><strong>Overtime at flat rate is taxed the same</strong> — extra hours at your normal rate are added to your annual salary and taxed accordingly</li>
                  <li className="pl-2"><strong>Time-and-a-half isn&apos;t always better</strong> — if overtime pushes you into the higher tax band (above £50,270), you keep only 58p per extra £1 earned</li>
                </ul>

                <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                  <p className="text-gray-700 text-sm leading-relaxed">
                    <strong>Tip:</strong> Calculate your true hourly rate by dividing your actual annual pay by total hours worked (including unpaid overtime). Compare this to the <a href="https://www.gov.uk/national-minimum-wage-rates" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">current minimum wage rates</a> to check you&apos;re being paid fairly. Read more in our <a href="/blog/uk-minimum-wage-2026-27" className="text-blue-600 hover:text-blue-800 underline font-semibold">UK minimum wage guide</a>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hourly wage FAQs Card */}
        <div className="flex gap-6 mx-auto px-8 mt-4">
          <div className="flex-1 xl:pr-[192px]">
            <div className="relative group overflow-hidden bg-white rounded-2xl border border-blue-100 shadow-medium p-8 hover:shadow-lg transition-all duration-200">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                    <HelpCircle className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-bold text-gray-900 text-2xl">Hourly wage FAQs</h2>
                </div>

                <div className="space-y-6">
                  <div className="pb-6 border-b border-gray-200 last:border-b-0 last:pb-0">
                    <h4 className="font-bold text-gray-900 text-lg mb-2">How do I calculate my hourly wage in the UK?</h4>
                    <p className="text-gray-700 text-base leading-relaxed">
                      Divide your annual salary by 52 weeks, then divide by your weekly working hours. Alternatively, use this hourly wage calculator to get an instant result.
                    </p>
                  </div>

                  <div className="pb-6 border-b border-gray-200 last:border-b-0 last:pb-0">
                    <h4 className="font-bold text-gray-900 text-lg mb-2">Does this hourly wage calculator include tax?</h4>
                    <p className="text-gray-700 text-base leading-relaxed">
                      No. This calculator shows gross hourly pay before tax and National Insurance. For net pay, use our <a href="/take-home-pay-calculator" className="text-blue-600 hover:text-blue-800 underline font-semibold">take-home pay calculator</a>. You can also read our <a href="/blog/uk-tax-changes-2026-27" className="text-blue-600 hover:text-blue-800 underline font-semibold">UK tax changes guide for 2026/27</a> to understand the latest rates.
                    </p>
                  </div>

                  <div className="pb-6 border-b border-gray-200 last:border-b-0 last:pb-0">
                    <h4 className="font-bold text-gray-900 text-lg mb-2">How many hours is full-time work in the UK?</h4>
                    <p className="text-gray-700 text-base leading-relaxed">
                      Full-time work in the UK is typically 35 to 40 hours per week, with 37.5 hours being very common.
                    </p>
                  </div>

                  <div className="pb-6 border-b border-gray-200 last:border-b-0 last:pb-0">
                    <h4 className="font-bold text-gray-900 text-lg mb-2">Is holiday pay included in hourly wages?</h4>
                    <p className="text-gray-700 text-base leading-relaxed">
                      For hourly workers, holiday pay is usually calculated based on average earnings. It may be paid when you take leave or added to your hourly rate, depending on your contract.
                    </p>
                  </div>

                  <div className="pb-6 border-b border-gray-200 last:border-b-0 last:pb-0">
                    <h4 className="font-bold text-gray-900 text-lg mb-2">Can unpaid overtime reduce my hourly wage?</h4>
                    <p className="text-gray-700 text-base leading-relaxed">
                      Yes. If you regularly work unpaid overtime, your effective hourly rate may fall below what you expect — and in some cases below minimum wage.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Reading */}
        <div className="mx-auto px-8 mt-6 mb-8 xl:pr-[192px]">
          <div className="max-w-6xl">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Related Reading</h3>
            <div className="grid md:grid-cols-3 gap-3">
              <a href="/blog/pay-rise-negotiation-guide" className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                <span className="text-xs font-semibold text-blue-600">Money Tips</span>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mt-1">How to Negotiate a Pay Rise in 2026</p>
              </a>
              <a href="/blog/maximize-take-home-pay-2024" className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                <span className="text-xs font-semibold text-blue-600">Money Tips</span>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mt-1">How to Maximise Your Take Home Pay</p>
              </a>
              <a href="/blog/uk-minimum-wage-2026-27" className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                <span className="text-xs font-semibold text-blue-600">Salary Guide</span>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mt-1">UK Minimum Wage 2026/27: Rates & Take-Home Pay</p>
              </a>
            </div>
          </div>
        </div>
      </div>

    </LayoutWrapper>
  );
}
