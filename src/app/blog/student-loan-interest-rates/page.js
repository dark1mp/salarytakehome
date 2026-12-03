import React from "react";
import Link from "next/link";
import RelatedArticles from "../../components/RelatedArticles";
import LayoutWrapper from "../../components/LayoutWrapper";
import AdUnit from "../../components/AdUnit";

export const metadata = {
  title: "UK Student Loan Interest Rates 2026/27: Plan 1, 2, 4, 5 & Postgraduate",
  description: "Plan 1 interest is 4.1% and Plan 2 runs from 4.1% to a capped 6%. Every current UK student loan interest rate, how the RPI formula works, and why the rate matters far less than you think.",
  keywords: "plan 1 student loan interest rate, student loan interest rates plan 1, plan 2 student loan interest rate, uk student loan interest rate 2026, plan 1 interest rate, plan 2 interest rate, student loan interest rate cap, postgraduate loan interest rate",
  openGraph: {
    title: "UK Student Loan Interest Rates 2026/27: Plan 1, 2, 4, 5 & Postgraduate",
    description: "Every current UK student loan interest rate, how the RPI formula sets them, and why the rate matters less than most people assume.",
    type: "article",
    publishedTime: "2026-12-03T00:00:00.000Z",
    authors: ["SalaryTakeHome"],
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "SalaryTakeHome Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "UK Student Loan Interest Rates 2026/27",
    description: "Plan 1 is 4.1%, Plan 2 runs to a capped 6%. Every rate, and why it matters less than you think.",
  },
  alternates: {
    canonical: "https://www.salarytakehome.co.uk/blog/student-loan-interest-rates",
  },
};

export default function StudentLoanInterestRates() {
  return (
    <LayoutWrapper narrow breadcrumbs={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: "UK Student Loan Interest Rates 2026/27" }]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "headline": "UK Student Loan Interest Rates 2026/27: Plan 1, 2, 4, 5 & Postgraduate",
              "description": "Every current UK student loan interest rate, how the RPI formula sets them, what the interest rate cap does, and why the rate matters far less than most borrowers assume.",
              "datePublished": "2026-12-03T00:00:00.000Z",
              "dateModified": "2026-12-03T00:00:00.000Z",
              "author": { "@type": "Organization", "name": "SalaryTakeHome", "url": "https://www.salarytakehome.co.uk" },
              "publisher": { "@type": "Organization", "name": "SalaryTakeHome", "url": "https://www.salarytakehome.co.uk" },
              "mainEntityOfPage": "https://www.salarytakehome.co.uk/blog/student-loan-interest-rates",
              "image": "https://www.salarytakehome.co.uk/opengraph-image.png"
            },
            {
              "@type": "DefinedTerm",
              "name": "Student loan interest rate",
              "description": "The annual rate at which interest is added to a UK student loan balance. It is reset each 1 September using the Retail Price Index figure from the previous March, and the formula differs by repayment plan. Interest affects the size of the balance but not the amount repaid each month, which is set by income alone.",
              "inDefinedTermSet": "https://www.salarytakehome.co.uk/blog/student-loan-interest-rates"
            },
            {
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What is the Plan 1 student loan interest rate?",
                  "acceptedAnswer": { "@type": "Answer", "text": "Plan 1 interest is 4.1% for the year running 1 September 2026 to 31 August 2027. The rate is the lower of RPI or the Bank of England base rate plus 1%. RPI from March 2026 is the lower leg this year, so 4.1% applies. The same 4.1% rate applies to Plan 4 Scottish loans, which use an identical formula." }
                },
                {
                  "@type": "Question",
                  "name": "What is the Plan 2 student loan interest rate?",
                  "acceptedAnswer": { "@type": "Answer", "text": "Plan 2 is the only income-scaled rate. You pay 4.1% if you earn £29,385 or less, rising pro-rata to RPI plus 3% once you earn £52,885 or more. That upper figure would be 7.1%, but an interest rate cap is being applied at 6% from 1 September 2026 to 31 August 2027, so 6% is the most anyone currently pays. While you are still studying the rate is RPI plus 3%, also capped at 6%." }
                },
                {
                  "@type": "Question",
                  "name": "What is the Plan 5 student loan interest rate?",
                  "acceptedAnswer": { "@type": "Answer", "text": "Plan 5 interest is 4.1%, charged at RPI only with no income scaling and no uplift. It is the simplest and, for higher earners, the cheapest of the interest formulas. The Plan 5 interest rate cap exists but is not currently being applied, because the RPI-only rate is already below comparable market rates." }
                },
                {
                  "@type": "Question",
                  "name": "What is the Postgraduate Loan interest rate?",
                  "acceptedAnswer": { "@type": "Answer", "text": "Postgraduate Loans are charged RPI plus 3%, which would be 7.1% this year, but the interest rate cap is being applied at 6%. So the current Postgraduate Loan interest rate is 6% — the highest of any UK student loan plan. Unlike Plan 2 it does not scale with income: everyone pays the same rate regardless of earnings." }
                },
                {
                  "@type": "Question",
                  "name": "How is the student loan interest rate calculated?",
                  "acceptedAnswer": { "@type": "Answer", "text": "Rates are reset on 1 September each year using the Retail Price Index figure published for the previous March. Plan 1 and Plan 4 take the lower of RPI or the Bank of England base rate plus 1%. Plan 5 takes RPI alone. Plan 2 takes RPI at the lower repayment threshold rising to RPI plus 3% at the higher threshold. Postgraduate Loans take RPI plus 3%. The rate can also change mid-year if the base rate moves or the cap is adjusted." }
                },
                {
                  "@type": "Question",
                  "name": "What is the student loan interest rate cap?",
                  "acceptedAnswer": { "@type": "Answer", "text": "The Department for Education compares student loan interest against average rates in the commercial market, reviewed monthly using Bank of England data. If the student loan rate is higher, a temporary cap is applied to bring it down. The cap is currently set at 6%, which means Plan 2 borrowers earning £52,885 or more and all Postgraduate Loan borrowers pay 6% instead of 7.1%." }
                },
                {
                  "@type": "Question",
                  "name": "Does the interest rate change how much I repay each month?",
                  "acceptedAnswer": { "@type": "Answer", "text": "No. Your monthly repayment is 9% of income above your plan's threshold (6% for a Postgraduate Loan) and takes no account of the interest rate or the balance. Interest changes how fast the balance grows, and therefore whether you ever clear the loan before it is written off. For the majority of Plan 2 and Plan 5 borrowers who will never repay in full, the interest rate makes no difference to what they actually pay." }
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
                Student Loans
              </span>
              <time className="text-gray-500 text-sm" dateTime="2026-12-03">
                December 3, 2026
              </time>
              <span className="text-gray-500 text-sm">10 min read</span>
            </div>
            <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-full px-3 py-1 inline-block mb-4">Last updated: December 2026 &middot; Rates in force 1 September 2026 to 31 August 2027</p>
            <AdUnit slot="1586479879" hideOnMobile />
            <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
              UK Student Loan Interest Rates 2026/27
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Plan 1 is 4.1%. Plan 2 runs from 4.1% to a capped 6%. Postgraduate Loans are the most
              expensive at 6%. Here is every current rate, the formula behind it, and the reason the
              number matters far less than it looks.
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Every rate at a glance</h2>
              <p className="text-gray-700 mb-6">
                These are the rates in force for the interest year running <strong>1 September 2026 to
                31 August 2027</strong>. Student loan interest is reset each September using the Retail
                Price Index figure from the previous March, so these hold until next autumn unless the
                Bank of England base rate moves or the cap is adjusted.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border-b border-gray-200">Plan</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border-b border-gray-200">Rate now</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border-b border-gray-200">Formula</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3 border-b border-gray-100 font-medium text-gray-900">Plan 1</td>
                      <td className="px-4 py-3 border-b border-gray-100 font-bold text-gray-900">4.1%</td>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-600">Lower of RPI or base rate + 1%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 border-b border-gray-100 font-medium text-gray-900">Plan 2</td>
                      <td className="px-4 py-3 border-b border-gray-100 font-bold text-gray-900">4.1% &ndash; 6%</td>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-600">RPI, scaling to RPI + 3%, capped at 6%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 border-b border-gray-100 font-medium text-gray-900">Plan 4 (Scotland)</td>
                      <td className="px-4 py-3 border-b border-gray-100 font-bold text-gray-900">4.1%</td>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-600">Lower of RPI or base rate + 1%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 border-b border-gray-100 font-medium text-gray-900">Plan 5</td>
                      <td className="px-4 py-3 border-b border-gray-100 font-bold text-gray-900">4.1%</td>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-600">RPI only</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Postgraduate</td>
                      <td className="px-4 py-3 font-bold text-gray-900">6%</td>
                      <td className="px-4 py-3 text-gray-600">RPI + 3%, capped at 6%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 mt-6 border border-blue-200">
                <p className="text-blue-800 text-sm">
                  <strong>If you read one thing:</strong> these rates change the size of your balance, not
                  the size of your monthly payment. That is fixed at 9% of income above your threshold
                  (6% on a Postgraduate Loan) no matter what the interest rate is.{' '}
                  <Link href="/student-loan-repayment" className="text-blue-600 hover:underline font-semibold">Our repayment calculator</Link>{' '}
                  shows whether the interest will ever cost you anything.
                </p>
              </div>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Where the 4.1% comes from</h2>
              <p className="text-gray-700 mb-4">
                Nearly every student loan interest rate starts from one number: the <strong>Retail Price
                Index for March</strong> of that year. The rate set on 1 September 2026 uses March 2026
                RPI, and Plan 5 is charged RPI and nothing else &mdash; which is how you can tell the
                figure being used this year is <strong>4.1%</strong>.
              </p>
              <p className="text-gray-700 mb-4">
                From there each plan applies its own rule:
              </p>
              <ul className="text-gray-700 space-y-3 mb-4">
                <li>
                  <strong>Plan 1 and Plan 4</strong> take the <em>lower</em> of RPI or the Bank of England
                  base rate plus 1%. This is a genuine borrower protection: when the base rate spiked,
                  Plan 1 interest stayed tied to the cheaper of the two. This year RPI at 4.1% is below
                  base rate plus 1%, so 4.1% wins.
                </li>
                <li>
                  <strong>Plan 5</strong> takes RPI flat. No uplift at all, which makes it the cheapest
                  formula for anyone earning well.
                </li>
                <li>
                  <strong>Postgraduate Loans</strong> take RPI plus 3% &mdash; 7.1% this year, before the cap.
                </li>
                <li>
                  <strong>Plan 2</strong> slides between the two depending on what you earn. More on that below.
                </li>
              </ul>
              <p className="text-gray-700">
                Rates are <em>usually</em> set on 1 September and held for twelve months, but they can move
                mid-year if the base rate changes or the cap is recalculated.
              </p>
            </div>

            <AdUnit slot="3520564956" layout="in-article" format="fluid" />

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Plan 2: the only rate that rises with your salary</h2>
              <p className="text-gray-700 mb-4">
                Plan 2 is the plan most graduates are on, and it works differently from all the others.
                Your interest rate depends on your income, sliding between two fixed points:
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border-b border-gray-200">Your income</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border-b border-gray-200">Interest rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-900">£29,385 or less</td>
                      <td className="px-4 py-3 border-b border-gray-100 font-semibold text-gray-900">4.1% (RPI only)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-900">£35,000</td>
                      <td className="px-4 py-3 border-b border-gray-100 font-semibold text-gray-900">4.82%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-900">£40,000</td>
                      <td className="px-4 py-3 border-b border-gray-100 font-semibold text-gray-900">5.46%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-900">£45,000</td>
                      <td className="px-4 py-3 border-b border-gray-100 font-semibold text-gray-900">6% (capped from 6.09%)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-gray-900">£52,885 or more</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">6% (capped from 7.1%)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-gray-700 mb-4">
                The uplift is applied pro-rata between the lower repayment threshold (£29,385) and an upper
                threshold of <strong>£52,885</strong>. At the bottom you pay RPI; at the top you pay RPI plus
                the full 3 percentage points; in between you pay a proportionate slice of it.
              </p>
              <p className="text-gray-700 mb-4">
                This is the quirk worth knowing about Plan 2: <strong>a pay rise increases your interest rate
                as well as your repayment.</strong> Go from £35,000 to £45,000 and your monthly deduction
                rises by £75, and the rate charged on your whole balance rises from 4.82% to 6%. No other
                plan does this.
              </p>
              <p className="text-gray-700">
                Worth a note of proportion, though: because almost no Plan 2 borrower clears the balance, that
                higher rate usually costs nothing in the end. It inflates a number on a statement that gets
                cancelled after 30 years.
              </p>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">The interest rate cap, and why it is doing a lot of work</h2>
              <p className="text-gray-700 mb-4">
                Both the top Plan 2 rate and the Postgraduate rate would be <strong>7.1%</strong> on the raw
                formula. They are 6% instead, because of a mechanism most borrowers have never heard of.
              </p>
              <p className="text-gray-700 mb-4">
                By law, student loan interest is not allowed to run above average rates available in the
                commercial market. The Department for Education compares the two using Bank of England data,
                reviewed monthly, and when student loan interest is the higher of the two it applies a
                temporary cap. That cap is <strong>currently set at 6%</strong>, and it applies from
                1 September 2026 to 31 August 2027.
              </p>
              <div className="grid lg:grid-cols-2 gap-4 mb-4">
                <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                  <h3 className="font-semibold text-green-800 mb-2">Cap currently applied</h3>
                  <ul className="text-green-700 text-sm space-y-1">
                    <li>• Plan 2 &mdash; brings 7.1% down to 6%</li>
                    <li>• Postgraduate Loans &mdash; brings 7.1% down to 6%</li>
                  </ul>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h3 className="font-semibold text-gray-800 mb-2">Cap not needed</h3>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Plan 1 and Plan 4 &mdash; already limited by the base rate + 1% test</li>
                    <li>• Plan 5 &mdash; RPI-only rate is already below market rates</li>
                  </ul>
                </div>
              </div>
              <p className="text-gray-700">
                Because the cap is reviewed monthly, it can appear and disappear during a year. If you are
                checking your own statement against this page and see a different figure, the cap moving is
                the most likely explanation.
              </p>
            </div>

            <AdUnit slot="3520564956" layout="in-article" format="fluid" />

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Why the rate matters less than you think</h2>
              <p className="text-gray-700 mb-4">
                People search for their student loan interest rate because, with any other debt, the rate is
                the most important number there is. On a credit card or a mortgage it determines what you pay.
                On a student loan it mostly does not, and this is the single most useful thing to understand
                about the whole system.
              </p>
              <p className="text-gray-700 mb-4">
                Your repayment is <strong>9% of income above your threshold</strong> (6% on a Postgraduate
                Loan). That is it. The interest rate is not in the calculation. Nor is your balance. Two
                people earning £40,000 on Plan 2 repay exactly the same amount whether one owes £20,000 and
                the other £70,000.
              </p>
              <p className="text-gray-700 mb-4">
                What the interest rate actually decides is whether your balance ever reaches zero. And for
                most borrowers it never will:
              </p>
              <div className="bg-amber-50 rounded-xl p-5 border border-amber-200 mb-4">
                <p className="text-amber-900 text-sm leading-relaxed">
                  Take a Plan 2 graduate on £32,000 with a £48,000 balance. The 9% repayment comes to about
                  £19.61 a month, while interest at 4.43% adds roughly £177 a month. The balance grows by
                  nearly £158 every month despite the repayments &mdash; and will be written off after 30
                  years with a large amount outstanding. In that situation the interest rate changes the size
                  of a number that gets cancelled. It costs the borrower nothing.
                </p>
              </div>
              <p className="text-gray-700 mb-4">
                This also settles the question people ask next. <strong>Overpaying only makes sense if you
                are going to clear the loan anyway.</strong> If the balance is heading for write-off, a
                voluntary payment is money handed over for a debt that was about to disappear, and your
                monthly deduction does not fall by a penny in return.
              </p>
              <p className="text-gray-700">
                Plug your own numbers into the{' '}
                <Link href="/student-loan-repayment" className="text-blue-600 hover:underline font-semibold">student loan repayment calculator</Link>{' '}
                to see which side of that line you are on &mdash; it is the only thing that determines
                whether your interest rate is worth worrying about.
              </p>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Who the rate does matter for</h2>
              <p className="text-gray-700 mb-4">
                For a minority of borrowers the interest rate is a real cost, and these are the cases:
              </p>
              <ul className="text-gray-700 space-y-3 mb-4">
                <li>
                  <strong>Plan 1 borrowers.</strong> Balances are far smaller (tuition fees were £3,000&ndash;£3,290
                  a year), the write-off is 25 years, and the rate is capped by the base rate test. Most
                  Plan 1 borrowers do repay in full, so every month of 4.1% is money they genuinely pay.
                </li>
                <li>
                  <strong>High earners on any plan.</strong> At £70,000 a Plan 2 borrower repays over £300 a
                  month, comfortably outrunning the interest on a typical balance. For them the 6% capped
                  rate is a direct cost.
                </li>
                <li>
                  <strong>Postgraduate Loan holders who will clear it.</strong> At 6% this is the most
                  expensive student loan rate in the system, and postgraduate balances are often modest
                  enough to be repaid in full.
                </li>
                <li>
                  <strong>Anyone close to the finish line.</strong> If your balance is small relative to your
                  repayments, you are in the normal-debt world where the rate behaves like a rate.
                </li>
              </ul>
              <p className="text-gray-700">
                If you are in one of those groups, see our{' '}
                <Link href="/blog/plan-1-vs-plan-2-student-loan" className="text-blue-600 hover:underline">Plan 1 vs Plan 2 comparison</Link>{' '}
                for how the two systems diverge, and the{' '}
                <Link href="/blog/how-to-pay-off-debt-faster" className="text-blue-600 hover:underline">guide to paying off debt faster</Link>{' '}
                for whether the student loan should be your first target at all. Usually it should not be.
              </p>
            </div>

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How the rate has moved</h2>
              <p className="text-gray-700 mb-4">
                For context on how much these figures swing, here is where Plan 1 and Plan 2 have been over
                the last two interest years:
              </p>
              {/* tax-check-ignore-start: historical interest rate comparison, superseded figures are the point */}
              <div className="overflow-x-auto mb-4">
                <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border-b border-gray-200">Interest year</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border-b border-gray-200">Plan 1 / 4 / 5</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border-b border-gray-200">Postgraduate</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-900">1 Sep 2025 &ndash; 31 Aug 2026</td>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-600">3.2%</td>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-600">6.2%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-gray-900">1 Sep 2026 &ndash; 31 Aug 2027</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">4.1%</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">6%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {/* tax-check-ignore-end */}
              <p className="text-gray-700">
                Plan 1 rose nearly a full percentage point on the back of higher March RPI, while the
                Postgraduate rate edged down because the cap bites harder than last year&apos;s. The two
                moving in opposite directions in the same year is a good illustration of why there is no
                single &ldquo;student loan interest rate&rdquo; to quote.
              </p>
            </div>

            <AdUnit slot="3520564956" layout="in-article" format="fluid" />

            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Checking your own rate</h2>
              <p className="text-gray-700 mb-4">
                Your actual rate is on your annual statement and in your online account. Three things are
                worth knowing when you look:
              </p>
              <ul className="text-gray-700 space-y-2 mb-4">
                <li>
                  <strong>Interest is added daily, not monthly or annually.</strong> The headline rate is an
                  annual figure, but it accrues day by day on the balance outstanding.
                </li>
                <li>
                  <strong>Interest starts from the day of your first payment</strong>, while you are still
                  studying &mdash; not from graduation.
                </li>
                <li>
                  <strong>Two loans have two rates.</strong> If you have an undergraduate loan and a
                  Postgraduate Loan they are collected together through PAYE but are separate debts, with
                  separate rates, thresholds and write-off dates.
                </li>
              </ul>
              <p className="text-gray-700">
                Sign in at{' '}
                <a href="https://www.gov.uk/sign-in-to-manage-your-student-loan-balance" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold">GOV.UK &mdash; manage your student loan balance</a>, and see the current official rates on{' '}
                <a href="https://www.gov.uk/repaying-your-student-loan/what-you-pay" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold">GOV.UK &mdash; what you&apos;ll pay</a>.{' '}
                A note of caution if you go digging: the per-plan guidance pages on GOV.UK were last
                refreshed in September 2025 and still show the 3.2% and 6.2% figures from that year. The
                &ldquo;what you&apos;ll pay&rdquo; page carries the current ones.
              </p>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-violet-600 to-purple-700 rounded-2xl p-8 mb-8 text-white">
              <h2 className="text-2xl font-bold mb-3">See what your loan actually costs you</h2>
              <p className="text-violet-100 mb-5">
                Enter your plan, salary and balance to find out whether you will clear the loan or have it
                written off &mdash; the one thing that decides whether your interest rate matters at all.
              </p>
              <Link href="/student-loan-repayment" className="inline-block px-6 py-3 bg-white text-violet-700 rounded-xl font-semibold hover:shadow-lg transition-all">
                Open the repayment calculator
              </Link>
            </div>

            {/* Disclaimer */}
            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 mb-8">
              <p className="text-gray-600 text-sm">
                <strong>Sources and method:</strong> rates and thresholds are taken from GOV.UK&apos;s
                &ldquo;What you&apos;ll pay&rdquo; page and the Student Loans Company guidance on how Plan 2
                interest is calculated, both read on 3 December 2026. The Plan 2 income-band figures are
                the SLC&apos;s own worked examples. The £19.61 and £183 figures in the example above are
                9% of (£32,000 &minus; £29,385) &divide; 12 and £48,000 &times; 4.43% &divide; 12
                respectively, where 4.43% is the pro-rata Plan 2 rate at £32,000. This is general
                information, not financial advice.
              </p>
            </div>

            <RelatedArticles articles={[
              { href: "/blog/plan-1-vs-plan-2-student-loan", category: "Student Loans", title: "Plan 1 vs Plan 2 Student Loan", description: "Thresholds, interest and write-off dates compared side by side." },
              { href: "/blog/student-loan-repayment-guide", category: "Student Loans", title: "Student Loan Repayment Guide", description: "How repayments are collected, and what happens if you move abroad." },
              { href: "/blog/student-loan-refund", category: "Student Loans", title: "Claiming a Student Loan Refund", description: "When the SLC owes you money back, and how to ask for it." },
              { href: "/blog/how-to-pay-off-debt-faster", category: "Money Tips", title: "How to Pay Off Debt Faster", description: "Whether your student loan should be the first debt you target." },
            ]} />
          </div>
        </article>
      </div>
    </LayoutWrapper>
  );
}
