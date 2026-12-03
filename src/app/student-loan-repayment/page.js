import Link from 'next/link';
import {
  GraduationCap,
  BookOpen,
  BarChart3,
  Percent,
  HelpCircle,
  Scale,
  CalendarClock,
  Lightbulb,
  Compass,
} from 'lucide-react';
import LayoutWrapper from '../components/LayoutWrapper';
import AdUnit from '../components/AdUnit';
import StudentLoanClient from './StudentLoanClient';

export default function StudentLoanRepaymentCalculator() {
  return (
    <LayoutWrapper breadcrumbs={[{ name: "Home", href: "/" }, { name: "Student Loan Repayment Calculator" }]} fullWidth>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How much is my student loan repayment each month?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You repay 9% of everything you earn above your plan's threshold (6% on a Postgraduate Loan). For 2026/27 the thresholds are £26,900 on Plan 1, £29,385 on Plan 2, £33,795 on Plan 4, £25,000 on Plan 5 and £21,000 on a Postgraduate Loan. On a £35,000 salary with Plan 2 that is (£35,000 − £29,385) × 9% ÷ 12 = £42.11 a month. Your balance makes no difference to the amount you repay."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How long does it take to pay off a UK student loan?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It depends on your salary and balance, not on a fixed term. Most Plan 2 and Plan 5 borrowers never clear the balance and have it written off instead — 30 years after the April you were first due to repay on Plan 2, and 40 years on Plan 5. Plan 1 borrowers, who have a lower balance and a lower interest rate, are much more likely to repay in full before the 25-year write-off."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Should I pay off my student loan early?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Only if you are going to clear the balance anyway. If your loan will be written off with a balance outstanding, overpaying just hands over money that was about to be cancelled, because your repayment is set by your salary rather than by what you owe. If you are on track to repay in full — typically Plan 1 borrowers, or high earners with a small balance — then overpaying saves real interest. This calculator tells you which of the two you are."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What interest rate am I paying on my student loan?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "From 1 September 2026 to 31 August 2027, Plan 1, Plan 4 and Plan 5 are charged 4.1%, and Postgraduate Loans 6%. Plan 2 is income-scaled: 4.1% if you earn £29,385 or less, rising with income to a maximum that is currently capped at 6% for anyone earning £52,885 or more. Rates are set each 1 September using the previous March's RPI figure."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Does my student loan balance affect how much I repay?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No. Repayments are worked out purely from your income above the threshold, so someone owing £20,000 and someone owing £60,000 on the same salary and plan repay exactly the same amount each month. The balance only determines whether you eventually clear the loan or have it written off."
                  }
                },
                {
                  "@type": "Question",
                  "name": "When is my student loan written off?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Plan 1 is written off 25 years after the April you were first due to repay, or at age 65 if your first loan was paid before 1 September 2006. Plan 2 and Postgraduate Loans are written off after 30 years. Plan 4 is written off after 30 years, or at 65 if your first loan was paid before 1 August 2007, whichever comes first. Plan 5 is written off after 40 years."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Which student loan should I pay off first if I have two?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you have an undergraduate and a Postgraduate Loan, they are collected together but are separate debts. Target the one you will actually clear, and within that the higher interest rate — currently 6% on a Postgraduate Loan against 4.1% on Plan 1, 4 or 5. If neither will be repaid in full before write-off, overpaying either is money wasted and the better use of the cash is a pension or an ISA."
                  }
                }
              ]
            },
            {
              "@type": "WebApplication",
              "name": "UK Student Loan Repayment Calculator",
              "url": "https://www.salarytakehome.co.uk/student-loan-repayment",
              "applicationCategory": "FinanceApplication",
              "operatingSystem": "Any",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "GBP"
              },
              "description": "Free UK student loan repayment calculator. Work out your monthly repayment, how long it takes to clear your balance, and whether you will repay in full before write-off. Covers Plan 1, 2, 4, 5 and Postgraduate Loans."
            },
            {
              "@type": "HowTo",
              "name": "How to calculate your UK student loan repayment",
              "description": "Work out your monthly student loan repayment and how long it will take to clear the balance.",
              "step": [
                {
                  "@type": "HowToStep",
                  "name": "Find your plan",
                  "text": "Choose Plan 1, 2, 4, 5 or Postgraduate based on when and where you started your course."
                },
                {
                  "@type": "HowToStep",
                  "name": "Enter your salary",
                  "text": "Enter your gross annual salary before tax. Repayments are taken on income above your plan's threshold."
                },
                {
                  "@type": "HowToStep",
                  "name": "Enter your balance",
                  "text": "Enter the current balance from your student loan account. This decides whether you clear the loan or have it written off."
                },
                {
                  "@type": "HowToStep",
                  "name": "Read the projection",
                  "text": "The calculator shows your monthly repayment, the interest added each year, and whether the balance clears before the write-off date."
                }
              ]
            }
          ]
        }) }}
      />
      <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="hidden xl:block absolute right-8 inset-y-8 w-[160px]">
          <AdUnit slot="4603525459" hideOnMobile />
          <AdUnit slot="9534353704" hideOnMobile />
          <div className="sticky top-8">
            <AdUnit slot="1315738286" hideOnMobile />
          </div>
        </div>
        <div className="relative mx-auto px-4 md:px-8 py-10">
          <div className="flex-1 xl:pr-[192px]">

            <AdUnit slot="1586479879" hideOnMobile />

            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-medium">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                Student Loan Repayment Calculator
              </h1>
              <p className="text-lg md:text-xl text-gray-600">
                Work out what you repay each month, how long it takes to clear, and whether you&apos;ll
                ever pay it off at all
              </p>
              <p className="text-sm text-gray-400 mt-3 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                Last updated: December 2026 · Covers 2026/27 and 2027/28
              </p>
            </div>

            <StudentLoanClient />

            {/* Educational Cards */}
            <div className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-6">

                {/* How repayments work */}
                <div className="bg-white rounded-2xl border border-violet-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-bold text-gray-900 text-xl">How Student Loan Repayments Work</h2>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    A UK student loan behaves far more like a graduate tax than a normal debt. Four things
                    follow from that, and they surprise most people:
                  </p>
                  <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 text-sm mb-4">
                    <li><strong>Your balance is irrelevant to your monthly payment.</strong> You repay 9% of income above the threshold (6% on a Postgraduate Loan), whether you owe £5,000 or £70,000.</li>
                    <li><strong>Earn under the threshold and you repay nothing</strong> — and you can&apos;t fall behind or be chased for arrears.</li>
                    <li><strong>It&apos;s collected through PAYE</strong>, so it comes out of your pay before you see it, like tax and National Insurance.</li>
                    <li><strong>Whatever is left is written off</strong> after 25, 30 or 40 years depending on your plan.</li>
                  </ol>
                  <p className="text-gray-600 text-sm">
                    See how it lands in your pay with the{' '}
                    <Link href="/take-home-pay-calculator" className="text-blue-600 hover:underline">take-home pay calculator</Link>, or read our{' '}
                    <Link href="/blog/student-loan-repayment-guide" className="text-blue-600 hover:underline">full student loan repayment guide</Link>.
                  </p>
                </div>

                {/* Thresholds table */}
                <div className="bg-white rounded-2xl border border-blue-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-bold text-gray-900 text-xl">Repayment Thresholds 2026/27</h2>
                  </div>
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2 pr-4 font-semibold text-gray-700">Plan</th>
                          <th className="text-left py-2 pr-4 font-semibold text-gray-700">Threshold</th>
                          <th className="text-left py-2 pr-4 font-semibold text-gray-700">Monthly</th>
                          <th className="text-right py-2 font-semibold text-gray-700">Rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 1</td>
                          <td className="py-2.5 pr-4 text-gray-600">£26,900</td>
                          <td className="py-2.5 pr-4 text-gray-600">£2,241</td>
                          <td className="py-2.5 text-right font-semibold text-gray-900">9%</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 2</td>
                          <td className="py-2.5 pr-4 text-gray-600">£29,385</td>
                          <td className="py-2.5 pr-4 text-gray-600">£2,448</td>
                          <td className="py-2.5 text-right font-semibold text-gray-900">9%</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 4 (Scotland)</td>
                          <td className="py-2.5 pr-4 text-gray-600">£33,795</td>
                          <td className="py-2.5 pr-4 text-gray-600">£2,816</td>
                          <td className="py-2.5 text-right font-semibold text-gray-900">9%</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 5</td>
                          <td className="py-2.5 pr-4 text-gray-600">£25,000</td>
                          <td className="py-2.5 pr-4 text-gray-600">£2,083</td>
                          <td className="py-2.5 text-right font-semibold text-gray-900">9%</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Postgraduate</td>
                          <td className="py-2.5 pr-4 text-gray-600">£21,000</td>
                          <td className="py-2.5 pr-4 text-gray-600">£1,750</td>
                          <td className="py-2.5 text-right font-semibold text-gray-900">6%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Plan 1 rises to <strong>£28,005</strong> for 2027/28. Plan 2 is frozen at £29,385 until
                    April 2030. Official figures at{' '}
                    <a href="https://www.gov.uk/repaying-your-student-loan/what-you-pay" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">GOV.UK — What you&apos;ll pay</a>.
                  </p>
                </div>

                {/* Interest rates */}
                <div className="bg-white rounded-2xl border border-amber-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <Percent className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-bold text-gray-900 text-xl">Interest Rates (1 Sep 2026 – 31 Aug 2027)</h2>
                  </div>
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2 pr-4 font-semibold text-gray-700">Plan</th>
                          <th className="text-left py-2 pr-4 font-semibold text-gray-700">Rate</th>
                          <th className="text-right py-2 font-semibold text-gray-700">Formula</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 1</td>
                          <td className="py-2.5 pr-4 font-semibold text-gray-900">4.1%</td>
                          <td className="py-2.5 text-right text-gray-600">Lower of RPI or base + 1%</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 2</td>
                          <td className="py-2.5 pr-4 font-semibold text-gray-900">4.1% – 6%</td>
                          <td className="py-2.5 text-right text-gray-600">RPI to RPI+3%, capped at 6%</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 4</td>
                          <td className="py-2.5 pr-4 font-semibold text-gray-900">4.1%</td>
                          <td className="py-2.5 text-right text-gray-600">Lower of RPI or base + 1%</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 5</td>
                          <td className="py-2.5 pr-4 font-semibold text-gray-900">4.1%</td>
                          <td className="py-2.5 text-right text-gray-600">RPI only</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Postgraduate</td>
                          <td className="py-2.5 pr-4 font-semibold text-gray-900">6%</td>
                          <td className="py-2.5 text-right text-gray-600">RPI+3%, capped at 6%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-gray-700 text-sm mb-3">
                    Rates are reset every 1 September from the previous March&apos;s RPI. Plan 2 is the odd
                    one out: the rate rises with your income between £29,385 and £52,885, so a pay rise
                    increases your interest rate as well as your repayment.
                  </p>
                  <p className="text-gray-600 text-sm">
                    Full detail in our{' '}
                    <Link href="/blog/student-loan-interest-rates" className="text-blue-600 hover:underline">guide to student loan interest rates</Link>.
                  </p>
                </div>

                {/* Should you overpay */}
                <div className="bg-white rounded-2xl border border-emerald-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <Scale className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-bold text-gray-900 text-xl">Should You Overpay?</h2>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    This is the single most common student loan question, and it has a clean answer: it
                    depends entirely on whether you&apos;ll clear the balance anyway.
                  </p>
                  <div className="space-y-3 mb-4">
                    <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                      <p className="text-green-800 font-semibold text-sm mb-1">Overpaying helps if you&apos;ll repay in full</p>
                      <p className="text-green-700 text-sm">Every pound of interest you avoid is a pound you keep. Typically Plan 1 borrowers, or anyone on a high salary with a modest balance.</p>
                    </div>
                    <div className="bg-red-50 rounded-xl p-4 border border-red-200">
                      <p className="text-red-800 font-semibold text-sm mb-1">Overpaying is wasted if you won&apos;t</p>
                      <p className="text-red-700 text-sm">You&apos;d be paying down a balance that was about to be cancelled, and your monthly repayment wouldn&apos;t fall by a penny. Most Plan 2 and Plan 5 borrowers are here.</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">
                    If overpaying isn&apos;t worth it, the same money usually does more in a pension — see{' '}
                    <Link href="/blog/pension-contributions-tax-relief" className="text-blue-600 hover:underline">pension tax relief</Link>{' '}
                    — or against real debt, which the{' '}
                    <Link href="/debts" className="text-blue-600 hover:underline">debt repayment calculator</Link> can show you.
                  </p>
                </div>

                {/* Write-off */}
                <div className="bg-white rounded-2xl border border-indigo-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <CalendarClock className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-bold text-gray-900 text-xl">When Your Loan Is Written Off</h2>
                  </div>
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2 pr-4 font-semibold text-gray-700">Plan</th>
                          <th className="text-right py-2 font-semibold text-gray-700">Written off</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 1</td>
                          <td className="py-2.5 text-right text-gray-600">25 years (or age 65 if first loan pre-Sept 2006)</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 2</td>
                          <td className="py-2.5 text-right text-gray-600">30 years</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 4</td>
                          <td className="py-2.5 text-right text-gray-600">30 years (or 65 if pre-Aug 2007)</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Plan 5</td>
                          <td className="py-2.5 text-right text-gray-600">40 years</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 pr-4 text-gray-900">Postgraduate</td>
                          <td className="py-2.5 text-right text-gray-600">30 years</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-gray-700 text-sm mb-3">
                    The clock starts in the April after you leave your course, not the day you graduate.
                    Plan 5&apos;s 40-year term is the big change for anyone who started from September 2023 —
                    it stretches repayments across most of a working life.
                  </p>
                  <p className="text-gray-600 text-sm">
                    Rules at{' '}
                    <a href="https://www.gov.uk/repaying-your-student-loan/when-your-student-loan-gets-written-off-or-cancelled" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">GOV.UK — when your loan is written off</a>.
                  </p>
                </div>

                {/* Which plan am I on */}
                <div className="bg-white rounded-2xl border border-teal-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <Compass className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-bold text-gray-900 text-xl">Which Plan Am I On?</h2>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    Your plan depends on when you started your course and where you lived when you applied:
                  </p>
                  <div className="space-y-3 mb-4">
                    <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
                      <p className="text-blue-800 font-semibold text-sm">Plan 1</p>
                      <p className="text-blue-700 text-sm">Started before September 2012 in England or Wales, or any year in Northern Ireland.</p>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-3 border border-purple-200">
                      <p className="text-purple-800 font-semibold text-sm">Plan 2</p>
                      <p className="text-purple-700 text-sm">Started between September 2012 and August 2023 in England or Wales.</p>
                    </div>
                    <div className="bg-amber-50 rounded-xl p-3 border border-amber-200">
                      <p className="text-amber-800 font-semibold text-sm">Plan 4</p>
                      <p className="text-amber-700 text-sm">Scottish student loan. Plan 4 replaced Plan 1 for Scottish borrowers on 6 April 2021.</p>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200">
                      <p className="text-emerald-800 font-semibold text-sm">Plan 5</p>
                      <p className="text-emerald-700 text-sm">Started September 2023 or later in England. Repayments began in April 2026.</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Still unsure? Your payslip shows the plan number, or check your{' '}
                    <a href="https://www.gov.uk/sign-in-to-manage-your-student-loan-balance" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">online account</a>. Our{' '}
                    <Link href="/blog/plan-1-vs-plan-2-student-loan" className="text-blue-600 hover:underline">Plan 1 vs Plan 2 comparison</Link>{' '}
                    goes through the differences in detail.
                  </p>
                </div>

                {/* Tips */}
                <div className="bg-white rounded-2xl border border-rose-100 shadow-medium p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                      <Lightbulb className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-bold text-gray-900 text-xl">Five Things Worth Knowing</h2>
                  </div>
                  <ul className="space-y-3 text-gray-700 text-sm">
                    <li>
                      <strong>You may be owed a refund.</strong> If you started repaying before the April you
                      were due to, or earned under the threshold across the year but had deductions taken in
                      a high-earning month, you can claim it back. See our{' '}
                      <Link href="/blog/student-loan-refund" className="text-blue-600 hover:underline">student loan refund guide</Link>.
                    </li>
                    <li>
                      <strong>A pay rise raises your Plan 2 interest rate too</strong>, not just your repayment —
                      the only plan where that happens.
                    </li>
                    <li>
                      <strong>Salary sacrifice cuts your repayment.</strong> Pension contributions made by
                      sacrifice reduce the salary your 9% is calculated on.
                    </li>
                    <li>
                      <strong>Two loans are collected together but are separate debts.</strong> An
                      undergraduate and a Postgraduate Loan each have their own threshold, rate and write-off date.
                    </li>
                    <li>
                      <strong>Going abroad doesn&apos;t cancel it.</strong> You must tell the SLC and repay
                      against the threshold for the country you&apos;re living in.
                    </li>
                  </ul>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-medium p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-medium flex-shrink-0">
                    <HelpCircle className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="font-bold text-gray-900 text-2xl">Frequently Asked Questions</h2>
                </div>
                <div className="space-y-5">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1.5">How much is my student loan repayment each month?</h3>
                    <p className="text-gray-700 text-sm">
                      You repay 9% of everything above your threshold (6% on a Postgraduate Loan). On
                      £35,000 with Plan 2: (£35,000 &minus; £29,385) &times; 9% &divide; 12 = £42.11 a month.
                      Your balance makes no difference to the amount.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1.5">How long does it take to pay off a UK student loan?</h3>
                    <p className="text-gray-700 text-sm">
                      There&apos;s no fixed term — it depends on your salary and balance. Most Plan 2 and Plan 5
                      borrowers never clear it and have the remainder written off after 30 or 40 years. Plan 1
                      borrowers usually do repay in full before the 25-year point.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1.5">Should I pay off my student loan early?</h3>
                    <p className="text-gray-700 text-sm">
                      Only if you&apos;re going to clear it anyway. If your loan will be written off with a
                      balance outstanding, overpaying hands over money that was about to be cancelled — and
                      your monthly repayment won&apos;t fall, because it&apos;s set by your salary. The
                      calculator above tells you which case you&apos;re in.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1.5">What interest rate am I paying?</h3>
                    <p className="text-gray-700 text-sm">
                      From 1 September 2026 to 31 August 2027: 4.1% on Plan 1, Plan 4 and Plan 5, and 6% on a
                      Postgraduate Loan. Plan 2 is income-scaled from 4.1% up to a capped 6% once you earn
                      £52,885 or more.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1.5">Does my balance affect how much I repay?</h3>
                    <p className="text-gray-700 text-sm">
                      No. Two people on the same salary and plan repay the same amount whether they owe
                      £20,000 or £60,000. The balance only decides whether you eventually clear the loan.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1.5">When is my student loan written off?</h3>
                    <p className="text-gray-700 text-sm">
                      25 years after the April you were first due to repay on Plan 1 (or age 65 if your first
                      loan was paid before 1 September 2006), 30 years on Plan 2, Plan 4 and Postgraduate
                      Loans, and 40 years on Plan 5.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1.5">Which student loan should I pay off first?</h3>
                    <p className="text-gray-700 text-sm">
                      Target the one you&apos;ll actually clear, and within that the higher rate — currently 6%
                      on a Postgraduate Loan against 4.1% on Plan 1, 4 or 5. If neither will be repaid in full,
                      a pension or ISA is a better home for the money.
                    </p>
                  </div>
                </div>
              </div>

              {/* Related Reading */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-medium p-6 md:p-8">
                <h2 className="font-bold text-gray-900 text-2xl mb-5">Related Reading</h2>
                <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-4">
                  <Link href="/blog/student-loan-interest-rates" className="block p-4 rounded-xl border border-gray-100 hover:border-violet-200 hover:shadow-md transition-all">
                    <p className="font-semibold text-gray-900 mb-1">UK Student Loan Interest Rates</p>
                    <p className="text-gray-600 text-sm">Current rates for every plan, how they&apos;re set, and why the cap matters.</p>
                  </Link>
                  <Link href="/blog/plan-1-vs-plan-2-student-loan" className="block p-4 rounded-xl border border-gray-100 hover:border-violet-200 hover:shadow-md transition-all">
                    <p className="font-semibold text-gray-900 mb-1">Plan 1 vs Plan 2 Student Loan</p>
                    <p className="text-gray-600 text-sm">Thresholds, interest and write-off dates compared side by side.</p>
                  </Link>
                  <Link href="/blog/student-loan-repayment-guide" className="block p-4 rounded-xl border border-gray-100 hover:border-violet-200 hover:shadow-md transition-all">
                    <p className="font-semibold text-gray-900 mb-1">Student Loan Repayment Guide</p>
                    <p className="text-gray-600 text-sm">How repayments are collected, and what happens if you move abroad.</p>
                  </Link>
                  <Link href="/blog/student-loan-refund" className="block p-4 rounded-xl border border-gray-100 hover:border-violet-200 hover:shadow-md transition-all">
                    <p className="font-semibold text-gray-900 mb-1">Claiming a Student Loan Refund</p>
                    <p className="text-gray-600 text-sm">When the SLC owes you money back, and how to ask for it.</p>
                  </Link>
                  <Link href="/take-home-pay-calculator" className="block p-4 rounded-xl border border-gray-100 hover:border-violet-200 hover:shadow-md transition-all">
                    <p className="font-semibold text-gray-900 mb-1">Take-Home Pay Calculator</p>
                    <p className="text-gray-600 text-sm">See your student loan alongside tax, NI and pension deductions.</p>
                  </Link>
                  <Link href="/debts" className="block p-4 rounded-xl border border-gray-100 hover:border-violet-200 hover:shadow-md transition-all">
                    <p className="font-semibold text-gray-900 mb-1">Debt Repayment Calculator</p>
                    <p className="text-gray-600 text-sm">Compare overpaying real debt against overpaying your student loan.</p>
                  </Link>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6">
                <p className="text-gray-600 text-sm">
                  <strong>How these figures are produced:</strong> repayments are {' '}
                  9% (6% postgraduate) of salary above your plan&apos;s threshold, deducted monthly, with
                  interest compounded monthly. The SLC adds interest daily and works deductions out per pay
                  period, so real figures differ by a few pounds a year. The projection holds thresholds flat
                  in cash terms; Plan 2&apos;s is frozen to April 2030, but the others are reviewed annually,
                  so long projections overstate what you would actually repay. This is an estimate for
                  guidance, not financial advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  );
}
