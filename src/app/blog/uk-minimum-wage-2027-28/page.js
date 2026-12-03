import React from "react";
import Link from "next/link";
import RelatedArticles from "../../components/RelatedArticles";
import LayoutWrapper from "../../components/LayoutWrapper";
import AdUnit from "../../components/AdUnit";

export const metadata = {
  title: "UK Minimum Wage 2027/28: £13.21 NLW, Rates & Take-Home Pay",
  description: "Every UK minimum wage rate confirmed for 1 April 2027. The National Living Wage rises to £13.21, all bands go up 3.9%, and we show what you actually keep after tax and NI.",
  keywords: "uk minimum wage 2027, national living wage 2027, £13.21, minimum wage rates april 2027, nmw 2027/28, minimum wage take home pay 2027, apprentice rate 2027",
  openGraph: {
    title: "UK Minimum Wage 2027/28: £13.21 NLW, Rates & Take-Home Pay",
    description: "All the confirmed UK minimum wage rates from 1 April 2027, with take-home pay at every age band.",
    type: "article",
    publishedTime: "2026-11-21T00:00:00.000Z",
    authors: ["SalaryTakeHome"],
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "SalaryTakeHome Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "UK Minimum Wage 2027/28: £13.21 NLW",
    description: "Every confirmed UK minimum wage rate from April 2027, and what you keep after tax.",
  },
  alternates: {
    canonical: "https://www.salarytakehome.co.uk/blog/uk-minimum-wage-2027-28",
  },
};

export default function UKMinimumWage202728() {
  return (
    <LayoutWrapper narrow breadcrumbs={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: "UK Minimum Wage 2027/28: £13.21 NLW, Rates & Take-Home Pay" }]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "headline": "UK Minimum Wage 2027/28: £13.21 NLW, Rates & Take-Home Pay",
              "description": "Every UK minimum wage rate confirmed for 1 April 2027. The National Living Wage rises to £13.21, all bands go up 3.9%, and what you actually keep after tax and NI.",
              "datePublished": "2026-11-21T00:00:00.000Z",
              "dateModified": "2026-11-21T00:00:00.000Z",
              "author": { "@type": "Organization", "name": "SalaryTakeHome", "url": "https://www.salarytakehome.co.uk" },
              "publisher": { "@type": "Organization", "name": "SalaryTakeHome", "url": "https://www.salarytakehome.co.uk" },
              "mainEntityOfPage": "https://www.salarytakehome.co.uk/blog/uk-minimum-wage-2027-28",
              "image": "https://www.salarytakehome.co.uk/opengraph-image.png"
            },
            {
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What is the National Living Wage from April 2027?",
                  "acceptedAnswer": { "@type": "Answer", "text": "From 1 April 2027, the National Living Wage for workers aged 21 and over rises to £13.21 per hour, up 50p (3.9%) from £12.71. For a full-time worker on a 37.5-hour week that is about £25,760 a year gross. The rates were announced by the Government on 28 October 2026." }
                },
                {
                  "@type": "Question",
                  "name": "What are the UK minimum wage rates for 2027/28?",
                  "acceptedAnswer": { "@type": "Answer", "text": "From 1 April 2027: £13.21/hour for workers aged 21 and over, £11.27/hour for 18-20 year olds, and £8.31/hour for 16-17 year olds and first-year apprentices. The Accommodation Offset rises to £11.53 per day. Every band rises by 3.9%." }
                },
                {
                  "@type": "Question",
                  "name": "How much of the 2027 minimum wage rise do I actually keep?",
                  "acceptedAnswer": { "@type": "Answer", "text": "About 72p in the pound. The 50p hourly rise is worth £975 a year gross on a 37.5-hour week, but a full-time minimum wage worker pays 20% income tax and 8% National Insurance on that extra pay, so take-home rises by roughly £702 a year — around £58.50 a month." }
                },
                {
                  "@type": "Question",
                  "name": "How much is the 2027 minimum wage per year after tax?",
                  "acceptedAnswer": { "@type": "Answer", "text": "On a 37.5-hour week over 52 weeks, the 2027/28 National Living Wage of £13.21/hour is £25,759.50 gross a year. After income tax of £2,637.90 and National Insurance of £1,055.16 (standard tax code, no pension, no student loan), take-home is about £22,066 a year or £1,839 a month." }
                },
                {
                  "@type": "Question",
                  "name": "Will a full-time minimum wage worker repay a student loan in 2027/28?",
                  "acceptedAnswer": { "@type": "Answer", "text": "On Plan 5 they may, for the first time. Plan 5 repayments start at £25,000 and a full-time National Living Wage salary from April 2027 is about £25,760, so a worker would repay 9% of the excess — roughly £68 a year. Plan 1 (£28,005) and Plan 2 (£29,385) thresholds both sit above a full-time minimum wage salary, so neither would be repaid. The Plan 5 threshold for 2027/28 has not yet been confirmed." }
                },
                {
                  "@type": "Question",
                  "name": "Are the Scottish minimum wage rates different in 2027?",
                  "acceptedAnswer": { "@type": "Answer", "text": "No. The National Minimum Wage and National Living Wage are set by the UK Government and are identical across England, Scotland, Wales and Northern Ireland. Scottish income tax rates do differ, which changes take-home pay rather than the hourly rate, and the Scottish rates for 2027/28 had not been set at the time of writing." }
                },
                {
                  "@type": "Question",
                  "name": "Will the minimum wage age threshold drop from 21 to 18?",
                  "acceptedAnswer": { "@type": "Answer", "text": "Not in April 2027. The Government has stated an ambition to lower the National Living Wage age threshold from 21 to 18, but the Low Pay Commission recommended pausing alignment for 2027 and gave 18-20 year olds the same 3.9% rise as everyone else. The 18-20 rate remains a separate, lower band at £11.27 an hour." }
                }
              ]
            }
          ]
        }) }}
      />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <article className="max-w-4xl mx-auto px-4 py-12">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium rounded-full">
                Salary Guide
              </span>
              <time className="text-gray-500 text-sm" dateTime="2026-11-21">
                November 21, 2026
              </time>
              <span className="text-gray-500 text-sm">10 min read</span>
            </div>
            <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-full px-3 py-1 inline-block mb-4">Last updated: November 2026 &middot; Covers the rates taking effect 1 April 2027</p>
            <AdUnit slot="1586479879" hideOnMobile />
            <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
              UK Minimum Wage 2027/28: £13.21 NLW, Rates &amp; Take-Home Pay
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Every hourly rate confirmed for 1 April 2027, what each one is worth after tax, and the one threshold a full-time minimum wage salary is about to cross for the first time.
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">The headline numbers</h2>
              <p className="text-gray-700 mb-4">
                On 28 October 2026 the Government confirmed the minimum wage rates for the year beginning 1 April 2027, accepting the independent Low Pay Commission&apos;s recommendations in full. The National Living Wage for workers aged 21 and over rises by 50p to <strong>£13.21 an hour</strong>.
              </p>
              <p className="text-gray-700 mb-4">
                The striking thing about this year&apos;s settlement is how uniform it is. Every single band &mdash; the National Living Wage, the 18&ndash;20 rate, the 16&ndash;17 rate, the apprentice rate and the Accommodation Offset &mdash; rises by exactly <strong>3.9%</strong>. That is a deliberate change of direction. In April 2026 the 18&ndash;20 band rose 8.5% while the adult rate rose 4.1%, closing the gap between them. For 2027 the Commission recommended pausing that convergence.
              </p>
              <div className="grid lg:grid-cols-2 gap-4 mt-6">
                <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                  <h3 className="font-semibold text-green-800 mb-2">What it means</h3>
                  <ul className="text-green-700 text-sm space-y-1">
                    <li>• Full-time NLW salary: ~£25,760/year gross</li>
                    <li>• Take-home: ~£22,066/year or £1,839/month</li>
                    <li>• About £975/year more than the 2026/27 NLW</li>
                    <li>• Of which you keep roughly £702 after tax and NI</li>
                  </ul>
                </div>
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                  <h3 className="font-semibold text-blue-800 mb-2">How it was decided</h3>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Low Pay Commission recommended on 23 October 2026</li>
                    <li>• Government accepted in full on 28 October 2026</li>
                    <li>• Agreed unanimously by the Commission</li>
                    <li>• Set above forecast inflation, so intended to hold value in real terms</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Full rates table (from 1 April 2027)</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold">Rate band</th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold">From April 2026</th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold">From April 2027</th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold">Increase</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-semibold">National Living Wage (21+)</td>
                      <td className="border border-gray-200 px-4 py-3">£12.71</td>
                      <td className="border border-gray-200 px-4 py-3 text-green-700 font-semibold">£13.21</td>
                      <td className="border border-gray-200 px-4 py-3">+50p (3.9%)</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-200 px-4 py-3 font-semibold">18&ndash;20 year old rate</td>
                      <td className="border border-gray-200 px-4 py-3">£10.85</td>
                      <td className="border border-gray-200 px-4 py-3 text-green-700 font-semibold">£11.27</td>
                      <td className="border border-gray-200 px-4 py-3">+42p (3.9%)</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-semibold">16&ndash;17 year old rate</td>
                      <td className="border border-gray-200 px-4 py-3">£8.00</td>
                      <td className="border border-gray-200 px-4 py-3 text-green-700 font-semibold">£8.31</td>
                      <td className="border border-gray-200 px-4 py-3">+31p (3.9%)</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-200 px-4 py-3 font-semibold">Apprentice rate</td>
                      <td className="border border-gray-200 px-4 py-3">£8.00</td>
                      <td className="border border-gray-200 px-4 py-3 text-green-700 font-semibold">£8.31</td>
                      <td className="border border-gray-200 px-4 py-3">+31p (3.9%)</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-semibold">Accommodation Offset (per day)</td>
                      <td className="border border-gray-200 px-4 py-3">£11.10</td>
                      <td className="border border-gray-200 px-4 py-3 text-green-700 font-semibold">£11.53</td>
                      <td className="border border-gray-200 px-4 py-3">+43p (3.9%)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-gray-700 mt-4 text-sm">
                The apprentice rate applies to apprentices aged under 19, and to apprentices of any age in the first year of their apprenticeship. After that first year, an apprentice aged 19 or over moves onto the rate for their age band &mdash; a step up that catches a lot of people out. The Accommodation Offset is the maximum an employer can count towards minimum wage pay for accommodation they provide.
              </p>
            </div>

            <AdUnit slot="3520564956" layout="in-article" format="fluid" />

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What each rate is worth over a year</h2>
              <p className="text-gray-700 mb-4">
                Here is what each new rate works out to annually, and what a full-time worker actually takes home. We assume a 37.5-hour week over 52 weeks, a standard 1257L tax code, no pension contributions and no student loan. Income tax and National Insurance thresholds are unchanged for 2027/28, so the arithmetic is straightforward.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold">Rate</th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold">Hourly</th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold">Weekly (37.5h)</th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold">Annual gross</th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold">Annual take-home</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3">NLW (21+)</td>
                      <td className="border border-gray-200 px-4 py-3 font-semibold">£13.21</td>
                      <td className="border border-gray-200 px-4 py-3">£495.38</td>
                      <td className="border border-gray-200 px-4 py-3">£25,759.50</td>
                      <td className="border border-gray-200 px-4 py-3 text-green-700 font-semibold">~£22,066</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-200 px-4 py-3">18&ndash;20</td>
                      <td className="border border-gray-200 px-4 py-3 font-semibold">£11.27</td>
                      <td className="border border-gray-200 px-4 py-3">£422.63</td>
                      <td className="border border-gray-200 px-4 py-3">£21,976.50</td>
                      <td className="border border-gray-200 px-4 py-3 text-green-700 font-semibold">~£19,343</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3">16&ndash;17 / Apprentice</td>
                      <td className="border border-gray-200 px-4 py-3 font-semibold">£8.31</td>
                      <td className="border border-gray-200 px-4 py-3">£311.63</td>
                      <td className="border border-gray-200 px-4 py-3">£16,204.50</td>
                      <td className="border border-gray-200 px-4 py-3 text-green-700 font-semibold">~£15,187</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <p className="text-sm text-blue-800">
                  Most people do not work exactly 37.5 hours. Put your real hours into the <Link href="/hourly-wage" className="text-blue-700 hover:underline font-semibold">hourly wage calculator</Link> to get your own figure, or use the <Link href="/take-home-pay-calculator" className="text-blue-700 hover:underline font-semibold">take-home pay calculator</Link> if you have a pension or student loan to factor in.
                </p>
              </div>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">You keep 72p of every extra pound</h2>
              <p className="text-gray-700 mb-4">
                A 50p rise sounds like 50p. On a 37.5-hour week it is worth £975 a year gross &mdash; but a full-time minimum wage worker is already above the £12,570 Personal Allowance, so every pound of that rise is taxed at 20% and charged National Insurance at 8%. The combined 28% marginal rate means <strong>you keep 72p in the pound</strong>.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold"></th>
                      <th className="border border-gray-200 px-4 py-3 text-right font-semibold">2026/27</th>
                      <th className="border border-gray-200 px-4 py-3 text-right font-semibold">2027/28</th>
                      <th className="border border-gray-200 px-4 py-3 text-right font-semibold">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3">Gross salary</td>
                      <td className="border border-gray-200 px-4 py-3 text-right">£24,784.50</td>
                      <td className="border border-gray-200 px-4 py-3 text-right">£25,759.50</td>
                      <td className="border border-gray-200 px-4 py-3 text-right font-semibold">+£975.00</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-200 px-4 py-3">Income tax (20%)</td>
                      <td className="border border-gray-200 px-4 py-3 text-right">£2,442.90</td>
                      <td className="border border-gray-200 px-4 py-3 text-right">£2,637.90</td>
                      <td className="border border-gray-200 px-4 py-3 text-right">+£195.00</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3">Employee NI (8%)</td>
                      <td className="border border-gray-200 px-4 py-3 text-right">£977.16</td>
                      <td className="border border-gray-200 px-4 py-3 text-right">£1,055.16</td>
                      <td className="border border-gray-200 px-4 py-3 text-right">+£78.00</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-200 px-4 py-3 font-semibold">Take-home</td>
                      <td className="border border-gray-200 px-4 py-3 text-right font-semibold">£21,364.44</td>
                      <td className="border border-gray-200 px-4 py-3 text-right font-semibold text-green-700">£22,066.44</td>
                      <td className="border border-gray-200 px-4 py-3 text-right font-semibold text-green-700">+£702.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-gray-700 mt-4 text-sm">
                That is £58.50 a month more in the bank. The Personal Allowance has been frozen at £12,570 since April 2021 and is now held there until April 2031, so each annual wage rise pushes a slightly larger share of a minimum wage salary into tax &mdash; fiscal drag working at the bottom of the pay scale as well as the top. Our <Link href="/pay-rise" className="text-blue-600 hover:text-blue-800 underline font-semibold">pay rise calculator</Link> does this comparison for any rise, and the <Link href="/blog/autumn-budget-2026-what-it-means-for-your-pay" className="text-blue-600 hover:text-blue-800 underline font-semibold">Autumn Budget 2026 guide</Link> covers what else changes in 2027/28.
              </p>
            </div>

            <AdUnit slot="3520564956" layout="in-article" format="fluid" />

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">The threshold a full-time minimum wage salary is about to cross</h2>
              <p className="text-gray-700 mb-4">
                This is the part that has had almost no coverage. <strong>Plan 5 student loan repayments start at £25,000 a year.</strong> A full-time National Living Wage salary in 2026/27 is £24,784.50 &mdash; just under it. From April 2027 it becomes £25,759.50, which is just over.
              </p>
              <p className="text-gray-700 mb-4">
                If the Plan 5 threshold stays where it is, April 2027 is the first year in which a full-time minimum wage worker starts repaying a student loan. The amount is small &mdash; 9% of the £759.50 above the threshold, or about <strong>£68 a year</strong>, roughly £5.70 a month &mdash; but it is a deduction that was not there before, and it will appear on payslips without warning.
              </p>
              <div className="bg-amber-50 rounded-xl p-5 border border-amber-200 mb-4">
                <p className="text-sm text-amber-900">
                  <strong>Which plans are affected?</strong> Only Plan 5 (English and Welsh students who started from September 2023) and Postgraduate loans, which start repaying at £21,000. Plan 1 (£28,005) and Plan 2 (£29,385) both sit comfortably above a full-time minimum wage salary, so neither is repaid. Plan 4 in Scotland starts at £33,795.
                </p>
              </div>
              <p className="text-gray-700 text-sm">
                One caveat worth stating plainly: the Plan 5 threshold for 2027/28 had not been confirmed when this was written, so it could be uprated before April and the crossing may not happen at all. We have used the current £25,000 figure. If you are not sure which plan you are on, our <Link href="/blog/plan-1-vs-plan-2-student-loan" className="text-blue-600 hover:text-blue-800 underline font-semibold">guide to the student loan plans</Link> explains how to tell, and the <Link href="/blog/student-loan-repayment-guide" className="text-blue-600 hover:text-blue-800 underline font-semibold">student loan repayment guide</Link> covers how deductions are taken through PAYE. To see what £68 a year actually does to a balance over time, run it through the{" "}<Link href="/student-loan-repayment" className="text-blue-600 hover:text-blue-800 underline font-semibold">student loan repayment calculator</Link>.
              </p>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">1 April and 6 April are not the same date</h2>
              <p className="text-gray-700 mb-4">
                Minimum wage rates change on <strong>1 April</strong>. The tax year starts on <strong>6 April</strong>. Those five days matter more than they look.
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Hours worked on or after 1 April 2027 must be paid at the new rate, even though the 2026/27 tax year is still running.</li>
                <li>A pay reference period that straddles 1 April is split: hours before the change at the old rate, hours after at the new one.</li>
                <li>Your first payslip at the new rate may still be taxed on 2026/27 figures. Since the Personal Allowance, basic rate and NI thresholds are all unchanged for 2027/28, this makes no practical difference this year &mdash; but it is the reason the two dates are worth keeping separate in your head.</li>
              </ul>
              <p className="text-gray-700 mt-4 text-sm">
                If your tax code looks wrong on that first payslip after a rise, our <Link href="/tax-code" className="text-blue-600 hover:text-blue-800 underline font-semibold">tax code checker</Link> will decode it, and the <Link href="/blog/understanding-uk-tax-code" className="text-blue-600 hover:text-blue-800 underline font-semibold">guide to UK tax codes</Link> explains what the letters mean.
              </p>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Scotland, Wales and Northern Ireland</h2>
              <p className="text-gray-700 mb-4">
                The minimum wage is reserved to the UK Government, so £13.21 is the rate in Edinburgh, Cardiff and Belfast exactly as it is in London. There is no regional variation and no London weighting &mdash; that only exists in the voluntary Real Living Wage.
              </p>
              <p className="text-gray-700 mb-4">
                What does differ is income tax. Scotland sets its own rates and bands, and a Scottish taxpayer on the National Living Wage pays a slightly different amount of income tax from someone on the identical wage in England. At the time of writing the Scottish rates and bands for 2027/28 had not been set, so the take-home figures above are for England, Wales and Northern Ireland.
              </p>
              <p className="text-gray-700 text-sm">
                Our <Link href="/blog/scottish-tax-vs-english-tax" className="text-blue-600 hover:text-blue-800 underline font-semibold">Scottish vs English tax comparison</Link> explains how the two systems diverge, and the <Link href="/take-home-pay-calculator" className="text-blue-600 hover:text-blue-800 underline font-semibold">take-home pay calculator</Link> has a Scotland toggle.
              </p>
            </div>

            <AdUnit slot="3520564956" layout="in-article" format="fluid" />

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is still undecided: the single adult rate</h2>
              <p className="text-gray-700 mb-4">
                The Government has said it wants to lower the National Living Wage age threshold from 21 to 18, which would abolish the separate 18&ndash;20 band and give every adult worker the same legal minimum. April 2026 looked like a step towards that, with the 18&ndash;20 rate rising more than twice as fast as the adult rate.
              </p>
              <p className="text-gray-700 mb-4">
                For 2027 the Low Pay Commission recommended pausing. It gave 18&ndash;20 year olds the same 3.9% rise as everyone else, pointing to weak youth employment and a labour market where growth has not translated into hiring. The gap between the 18&ndash;20 rate and the adult rate therefore stays roughly where it was, at just under £2 an hour.
              </p>
              <p className="text-gray-700 text-sm">
                No date has been set for aligning the rates. The Commission&apos;s full annual report, which usually sets out the reasoning in detail, is due in the new year.
              </p>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Checking you are actually paid it</h2>
              <p className="text-gray-700 mb-4">
                Underpayment is usually not a wrong hourly rate on the contract. It is unpaid time that legally counts as work. All of the following must be paid at least at minimum wage rates:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Travel between job sites during the working day (though not your commute from home)</li>
                <li>Mandatory training, briefings and handovers</li>
                <li>Opening up and closing down &mdash; cashing up, restocking, locking up</li>
                <li>Time on call at the workplace, even when you are not actively working</li>
                <li>Compulsory uniform changing done on site</li>
              </ul>
              <p className="text-gray-700 mb-4">
                Deductions matter too. An employer cannot take money for tools, uniforms, training or till shortages if doing so drops your pay below the legal minimum. The Accommodation Offset is the only deduction that can count towards minimum wage pay.
              </p>
              <p className="text-gray-700 text-sm">
                To check: divide your gross pay for a period by the hours you actually worked in it, including unpaid overtime and the time listed above, then compare against the rate for your age. If you are short, raise it with your employer in writing first. If that does not resolve it, ACAS gives confidential advice on 0300 123 1100, or you can report the employer to HMRC at <a href="https://www.gov.uk/government/publications/pay-and-work-rights-complaints" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">gov.uk/pay-and-work-rights-complaints</a>. Arrears can be claimed back up to six years, and employers face penalties of up to 200% of the underpayment.
              </p>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8 bg-gradient-to-br from-blue-50 to-indigo-50">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Work out your own figures</h2>
              <p className="text-gray-700 mb-6">
                These tables assume 37.5 hours a week and no deductions beyond tax and NI. Put your real hours, pension and student loan plan in and get the number that will actually land in your account.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/hourly-wage"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Hourly Wage Calculator →
                </Link>
                <Link
                  href="/take-home-pay-calculator"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all duration-200"
                >
                  Take-Home Pay Calculator →
                </Link>
              </div>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">What is the UK minimum wage from April 2027?</h3>
                  <p className="text-gray-600">
                    From 1 April 2027: £13.21 an hour for workers aged 21 and over (the National Living Wage), £11.27 for 18&ndash;20 year olds, and £8.31 for 16&ndash;17 year olds and first-year apprentices. Every band rises 3.9%.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">When were the 2027 rates announced?</h3>
                  <p className="text-gray-600">
                    The Low Pay Commission submitted its recommendations on 23 October 2026 and the Government announced it was accepting them in full on 28 October 2026, the day of the Autumn Budget. The Commission agreed the rates unanimously.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">How much of the rise do I actually keep?</h3>
                  <p className="text-gray-600">
                    About 72%. The 50p rise is £975 a year gross on a 37.5-hour week, but 20% income tax and 8% National Insurance come off the top, leaving roughly £702 &mdash; about £58.50 a month.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">How much tax will I pay on the 2027 minimum wage?</h3>
                  <p className="text-gray-600">
                    A full-time worker on £25,759.50 pays around £2,638 in income tax and £1,055 in National Insurance, taking home about £22,066 a year or £1,839 a month. Anyone earning under £12,570 pays no income tax at all.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Is the minimum wage different in Scotland or London?</h3>
                  <p className="text-gray-600">
                    No. The National Minimum Wage and National Living Wage are UK-wide and identical everywhere. Scottish income tax rates differ, which changes take-home pay rather than the hourly rate. The voluntary Real Living Wage, which is a separate thing entirely, does have a higher London rate.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Will 18 year olds get the full National Living Wage?</h3>
                  <p className="text-gray-600">
                    Not in April 2027. The Government has an ambition to lower the age threshold from 21 to 18, but the Low Pay Commission recommended pausing alignment for this year, citing youth employment conditions. The 18&ndash;20 rate stays a separate band at £11.27 and no date has been set for merging them.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Can my employer deduct money for uniform or accommodation?</h3>
                  <p className="text-gray-600">
                    Not for uniform, tools, training or till shortages if it would take your pay below the legal minimum. Accommodation is the exception: the Accommodation Offset rises to £11.53 a day from April 2027, and that is the most an employer can count towards minimum wage pay for housing they provide.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-light rounded-2xl p-8 bg-gray-50">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Stay informed</h2>
              <p className="text-gray-700 mb-4">
                The rates in force right now are the 2026/27 ones &mdash; see our <Link href="/blog/uk-minimum-wage-2026-27" className="text-blue-600 hover:text-blue-800 underline font-semibold">UK Minimum Wage 2026/27 guide</Link> for those. For the official announcement and rate tables see <a href="https://www.gov.uk/government/publications/minimum-wage-rates-for-2027" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">GOV.UK &mdash; Minimum wage rates for 2027</a> and <a href="https://www.gov.uk/national-minimum-wage-rates" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">GOV.UK &mdash; National Minimum Wage rates</a>.
              </p>
              <p className="text-sm text-gray-500">
                <strong>Disclaimer:</strong> This guide is for general information only and is not employment, tax or legal advice. Take-home figures assume a standard 1257L tax code, no pension and no student loan, on England, Wales and Northern Ireland tax rates. Scottish rates and bands for 2027/28 had not been set at the time of writing. Your exact figures will depend on your circumstances. Information accurate as of November 2026.
              </p>
            </div>
          </div>

          <RelatedArticles articles={[
            { href: "/blog/uk-minimum-wage-2026-27", title: "UK Minimum Wage 2026/27", category: "Salary Guide", description: "The rates in force until April 2027." },
            { href: "/blog/autumn-budget-2026-what-it-means-for-your-pay", title: "Autumn Budget 2026", category: "Tax Updates", description: "What the Budget changed for 2027/28 pay." },
            { href: "/blog/supermarket-pay-rises-2026", title: "Supermarket Pay Rises 2026", category: "Salary Guide", description: "Compare Tesco, Aldi, Lidl, M&S, Sainsbury's and Morrisons." },
            { href: "/blog/student-loan-repayment-guide", title: "Student Loan Repayment Guide", category: "Student Loans", description: "Thresholds, plans and how deductions work." },
          ]} />
        </article>
      </div>
    </LayoutWrapper>
  );
}
