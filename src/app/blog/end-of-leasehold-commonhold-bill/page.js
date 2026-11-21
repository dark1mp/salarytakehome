import React from "react";
import Link from "next/link";
import RelatedArticles from "../../components/RelatedArticles";
import LayoutWrapper from "../../components/LayoutWrapper";
import AdUnit from "../../components/AdUnit";

export const metadata = {
  title: "The End of Leasehold: What the Commonhold Bill Means for Your Flat",
  description: "The Commonhold and Leasehold Reform Bill was introduced to Parliament on 19 November 2026. It bans new leasehold flats, caps ground rent at £250 and abolishes forfeiture. What changes for the 5 million existing leaseholders in England and Wales — and the dates that actually matter.",
  keywords: "leasehold reform 2026, commonhold and leasehold reform bill, end of leasehold, is leasehold being abolished, ground rent cap £250, commonhold explained, leasehold to commonhold conversion, forfeiture abolished, service charge reform 2027",
  openGraph: {
    title: "The End of Leasehold: What the Commonhold Bill Means for Your Flat",
    description: "New leasehold flats banned, ground rent capped at £250, forfeiture abolished. What the Commonhold and Leasehold Reform Bill actually does, and when.",
    type: "article",
    publishedTime: "2026-11-21T00:00:00.000Z",
    authors: ["SalaryTakeHome"],
    images: [{
      url: "/opengraph-image.png",
      width: 1200,
      height: 630,
      alt: "SalaryTakeHome Calculator",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The End of Leasehold: What the Commonhold Bill Means",
    description: "Introduced to Parliament on 19 November 2026. New leasehold flats banned, ground rent capped at £250, forfeiture abolished.",
  },
  alternates: {
    canonical: "https://www.salarytakehome.co.uk/blog/end-of-leasehold-commonhold-bill",
  },
};

export default function EndOfLeaseholdCommonholdBill() {
  return (
    <LayoutWrapper narrow breadcrumbs={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: "The End of Leasehold" }]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "headline": "The End of Leasehold: What the Commonhold Bill Means for Your Flat",
              "description": "The Commonhold and Leasehold Reform Bill was introduced to Parliament on 19 November 2026. It bans new leasehold flats, caps ground rent at £250 a year and abolishes forfeiture.",
              "datePublished": "2026-11-21T00:00:00.000Z",
              "dateModified": "2026-11-21T00:00:00.000Z",
              "author": { "@type": "Organization", "name": "SalaryTakeHome", "url": "https://www.salarytakehome.co.uk" },
              "publisher": { "@type": "Organization", "name": "SalaryTakeHome", "url": "https://www.salarytakehome.co.uk" },
              "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.salarytakehome.co.uk/blog/end-of-leasehold-commonhold-bill" },
              "image": "https://www.salarytakehome.co.uk/opengraph-image.png"
            },
            {
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "Is leasehold being abolished in England and Wales?",
                  "acceptedAnswer": { "@type": "Answer", "text": "Not for existing flats. The Commonhold and Leasehold Reform Bill, introduced to Parliament on 19 November 2026, bans the grant of most new long residential leases of flats and makes commonhold the default tenure for new flats. Existing leases are not converted automatically and remain leasehold unless the leaseholders in a building choose to convert. The government describes it as ending the feudal leasehold system, but for the roughly 5 million existing leasehold properties in England and Wales the change is to their rights, not to their tenure." }
                },
                {
                  "@type": "Question",
                  "name": "When will new leasehold flats be banned?",
                  "acceptedAnswer": { "@type": "Answer", "text": "No date is set. The government says it intends to bring the ban into force two and a half years after the reformed commonhold regime is fully in place, and that it expects the new commonhold model to be available before the end of this Parliament in 2029. On that sequence the ban would not take effect until the early 2030s. The Bill also has to complete its passage through Parliament first — it had its first reading on 19 November 2026 and awaits second reading." }
                },
                {
                  "@type": "Question",
                  "name": "What is commonhold and how is it different from leasehold?",
                  "acceptedAnswer": { "@type": "Answer", "text": "Commonhold is a form of freehold ownership for flats. You own your flat outright with no expiring term and no lease, and no landlord sits above you. The shared parts of the building — roof, hallways, grounds — are owned and run by a commonhold association, a company limited by guarantee in which every flat owner is a member. Instead of a lease you are governed by a Commonhold Community Statement, the building's rule book. Commonhold has existed since the Commonhold and Leasehold Reform Act 2002 but barely been used: there are fewer than 20 commonholds in England and Wales, covering fewer than 200 units." }
                },
                {
                  "@type": "Question",
                  "name": "How much will ground rent be capped at?",
                  "acceptedAnswer": { "@type": "Answer", "text": "£250 a year for existing long residential leases granted before the Leasehold Reform (Ground Rent) Act 2022 came into force, falling to a peppercorn — a nominal amount with no real value — after 40 years. The government estimates between 770,000 and 900,000 leaseholders currently pay more than £250 a year. It aims to commence the cap six months after the Bill receives Royal Assent. Most leases granted since 30 June 2022 already carry a peppercorn ground rent under the 2022 Act." }
                },
                {
                  "@type": "Question",
                  "name": "Can I convert my existing leasehold flat to commonhold?",
                  "acceptedAnswer": { "@type": "Answer", "text": "You will be able to, with your neighbours, but not on your own — commonhold applies to a whole building. At present conversion needs the agreement of 100% of leaseholders and their lenders, which is why it almost never happens. The Bill reduces that threshold to 50%, meaning qualifying leaseholders holding leases over at least half the flats in the building. Where there are only two flats, both owners must agree. You first need to own the freehold, through collective enfranchisement, and the Bill creates a streamlined route to enfranchise and register the commonhold in one process. Conversion remains a choice, not an automatic outcome." }
                },
                {
                  "@type": "Question",
                  "name": "Is forfeiture of a leasehold flat being abolished?",
                  "acceptedAnswer": { "@type": "Answer", "text": "Yes. The Bill abolishes forfeiture for long residential leases and replaces it with a statutory lease enforcement scheme. Under forfeiture a landlord could in principle take possession of a flat over a relatively small breach, extinguishing the leaseholder's entire equity. Under the replacement, leaseholders must be given notice and a minimum of 28 days to remedy a breach before court action, the landlord then has six months to bring proceedings, the court chooses a proportionate remedy, and where a sale is ordered any surplus goes to the leaseholder rather than the landlord." }
                },
                {
                  "@type": "Question",
                  "name": "Should I wait before extending my lease?",
                  "acceptedAnswer": { "@type": "Answer", "text": "It depends on how short your lease is, and it is a decision worth taking advice on. The Leasehold and Freehold Reform Act 2024 will remove marriage value from the valuation and raise the standard extension to 990 years, which should make extensions cheaper for leases under 80 years — but those provisions are still not in force, the rates used in the new calculation have not been set, and five groups of freeholders have permission to appeal a High Court ruling on them. A lease that is already close to 80 years loses value as it drops below that threshold, so waiting is not free. The Leasehold Advisory Service publishes free guidance on the timing decision." }
                },
                {
                  "@type": "Question",
                  "name": "What is changing about service charges, and when?",
                  "acceptedAnswer": { "@type": "Answer", "text": "This is the nearest-term change and it comes from the Leasehold and Freehold Reform Act 2024 rather than the new Bill. In England, commencement regulations made in 2026 bring the service charge transparency measures in on a staged timetable: enhanced rights to request information from 1 April 2027, then standardised service charge demand forms, an annual report and the buildings insurance and administration charge rules from 1 November 2027. Social landlords follow on 1 November 2028 for some of those duties. Wales is legislating separately through its own subordinate legislation." }
                }
              ]
            }
          ]
        })}}
      />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
        <article className="max-w-4xl mx-auto px-4 py-12">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-gradient-to-r from-emerald-600 to-green-600 text-white text-sm font-medium rounded-full">
                Money Tips
              </span>
              <time className="text-gray-500 text-sm" dateTime="2026-11-21">
                November 21, 2026
              </time>
              <span className="text-gray-500 text-sm">13 min read</span>
            </div>
            <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-full px-3 py-1 inline-block mb-4">Last updated: November 2026 &middot; Reflects the Bill as introduced on 19 November 2026</p>
            <AdUnit slot="1586479879" hideOnMobile />
            <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
              The End of Leasehold: What the Commonhold Bill Means for Your Flat
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              The government has introduced the Bill it says will dismantle leasehold in England and Wales. Here is what it actually does, who it helps first, and why the headline ban is still years away.
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            {/* Quick Summary */}
            <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-8 mb-8 text-white">
              <h2 className="text-2xl font-bold text-white mb-6">The Short Version</h2>
              <div className="grid lg:grid-cols-3 gap-4 mb-6">
                <div className="bg-white/20 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold mb-1">5 million</div>
                  <div className="text-sm opacity-90">Existing leasehold homes in England &amp; Wales</div>
                </div>
                <div className="bg-white/20 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold mb-1">£250</div>
                  <div className="text-sm opacity-90">Proposed annual ground rent cap</div>
                </div>
                <div className="bg-white/20 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold mb-1">100% &rarr; 50%</div>
                  <div className="text-sm opacity-90">Consent needed to convert a block</div>
                </div>
              </div>
              <p className="text-emerald-50 leading-relaxed">
                The Commonhold and Leasehold Reform Bill had its first reading in the House of Commons on <strong className="text-white">19 November 2026</strong>. It bans the sale of most new leasehold flats, makes commonhold the default for new flats, caps ground rent on older leases at £250 a year and abolishes forfeiture. Crucially, it does <strong className="text-white">not</strong> convert existing leases — if you own a leasehold flat today, you still will after this Bill becomes law.
              </p>
            </div>

            {/* What happened */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What Actually Happened on 19 November</h2>
              <p className="text-gray-700 mb-4">
                A government bill was formally introduced to Parliament and given its first reading. The Ministry of Housing, Communities and Local Government published it as Bill 189 of the 2026-27 session, sponsored by Angela Rayner, and described it as delivering the manifesto commitment to end the feudal leasehold system and as &ldquo;the largest change to homeownership in a generation&rdquo;.
              </p>
              <p className="text-gray-700 mb-4">
                That is a genuine milestone — but first reading is the start of the process, not the end of it. The Bill still needs second reading, committee stage, report stage and third reading in the Commons, the same four stages again in the Lords, and then Royal Assent. It has not yet been scheduled for second reading. Nothing in it is law today, and nothing in it changes your position this week.
              </p>
              <p className="text-gray-700 mb-4">
                This is also the second version of the Bill. A draft was published on <strong>27 January 2026</strong> and scrutinised by the Housing, Communities and Local Government Select Committee, whose report on <strong>27 May 2026</strong> concluded that the draft was a significant step but that the government &ldquo;must go further and faster&rdquo;. The introduced Bill is noticeably bigger than the draft, and on one point — how quickly the ground rent cap arrives — the government has moved in the direction the committee pushed.
              </p>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                <p className="text-sm text-blue-900">
                  <strong>Where this sits in a longer sequence.</strong> Leasehold reform has been arriving in instalments for several years: the <strong>Leasehold Reform (Ground Rent) Act 2022</strong> reduced ground rent to a peppercorn on most new leases from 30 June 2022; the <strong>Leasehold and Freehold Reform Act 2024</strong> passed in May 2024 and is still being commenced piece by piece; and this Bill is the third and largest step. Several of the changes leaseholders will notice first are from the 2024 Act, not from the new Bill.
                </p>
              </div>
            </div>

            {/* Timetable */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">The Dates That Actually Matter</h2>
              <p className="text-gray-700 mb-6">
                Most coverage of this Bill leads with the leasehold ban, which is the furthest away of everything in it. This is the realistic running order, with the government&apos;s own framing of how firm each date is.
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Change</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">When</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">How firm</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">Service charge information rights (England)</td>
                      <td className="py-3 px-4 text-gray-700">1 April 2027</td>
                      <td className="py-3 px-4 text-emerald-700 font-semibold">In regulations</td>
                    </tr>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <td className="py-3 px-4 font-medium text-gray-900">Standardised service charge demands, annual report, insurance and admin charge rules (England)</td>
                      <td className="py-3 px-4 text-gray-700">1 November 2027</td>
                      <td className="py-3 px-4 text-emerald-700 font-semibold">In regulations</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">Right to request a gigabit broadband connection</td>
                      <td className="py-3 px-4 text-gray-700">2 months after Royal Assent</td>
                      <td className="py-3 px-4 text-blue-700 font-semibold">In the Bill</td>
                    </tr>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <td className="py-3 px-4 font-medium text-gray-900">£250 ground rent cap</td>
                      <td className="py-3 px-4 text-gray-700">Aim: 6 months after Royal Assent</td>
                      <td className="py-3 px-4 text-amber-700 font-semibold">Government aim</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">Same service charge duties for social landlords (England)</td>
                      <td className="py-3 px-4 text-gray-700">1 November 2028</td>
                      <td className="py-3 px-4 text-emerald-700 font-semibold">In regulations</td>
                    </tr>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <td className="py-3 px-4 font-medium text-gray-900">Reformed commonhold available to use</td>
                      <td className="py-3 px-4 text-gray-700">Expected before the end of this Parliament in 2029</td>
                      <td className="py-3 px-4 text-amber-700 font-semibold">Stated intention</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">Ban on new leasehold flats</td>
                      <td className="py-3 px-4 text-gray-700">2.5 years after the commonhold regime is in force</td>
                      <td className="py-3 px-4 text-amber-700 font-semibold">Stated intention</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <p className="text-sm text-amber-900">
                  <strong>Read the last two rows together.</strong> If the reformed commonhold regime becomes usable in 2029 and the ban follows two and a half years later, the ban on selling new leasehold flats lands in roughly <strong>2031 or 2032</strong>. The government has set out that sequence as an intention rather than a commencement date, and it depends on the Bill passing and on a programme of secondary legislation that has not been written yet. A detailed implementation roadmap is promised closer to Royal Assent. If you are buying a new-build flat in the next few years, assume it will be leasehold.
                </p>
              </div>
            </div>

            <AdUnit slot="3520564956" layout="in-article" format="fluid" />

            {/* What is commonhold */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What Commonhold Actually Is</h2>
              <p className="text-gray-700 mb-4">
                Leasehold is, at bottom, a long tenancy. You buy the right to occupy a flat for a fixed number of years, a freeholder sits above you owning the building, and the term runs down. Commonhold replaces that structure entirely.
              </p>
              <p className="text-gray-700 mb-4">
                Under commonhold you own your flat as freehold, outright, with no expiring term and no lease. The shared parts of the building — structure, roof, hallways, grounds — belong to a <strong>commonhold association</strong>, a company limited by guarantee in which every flat owner is automatically a member. There is no landlord to pay ground rent to and no third party to grant you permission. The building is run by its owners, under a rule book called the <strong>Commonhold Community Statement</strong>, which sets out who maintains what, how costs are shared and how decisions are made.
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900"></th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Leasehold</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Commonhold</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">What you own</td>
                      <td className="py-3 px-4 text-gray-700">A lease for a fixed term</td>
                      <td className="py-3 px-4 text-gray-700">The freehold of your flat, forever</td>
                    </tr>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <td className="py-3 px-4 font-medium text-gray-900">Does it run out?</td>
                      <td className="py-3 px-4 text-gray-700">Yes — and loses value as it shortens</td>
                      <td className="py-3 px-4 text-gray-700">No term to run out</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">Ground rent</td>
                      <td className="py-3 px-4 text-gray-700">Payable on older leases</td>
                      <td className="py-3 px-4 text-gray-700">None — there is no landlord</td>
                    </tr>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <td className="py-3 px-4 font-medium text-gray-900">Who runs the building</td>
                      <td className="py-3 px-4 text-gray-700">Freeholder or their managing agent</td>
                      <td className="py-3 px-4 text-gray-700">The owners, via the commonhold association</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">Lease extensions</td>
                      <td className="py-3 px-4 text-gray-700">Needed, and can be expensive</td>
                      <td className="py-3 px-4 text-gray-700">Not applicable</td>
                    </tr>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <td className="py-3 px-4 font-medium text-gray-900">Shared costs</td>
                      <td className="py-3 px-4 text-gray-700">Service charges set by the freeholder</td>
                      <td className="py-3 px-4 text-gray-700">A budget the owners vote on</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-gray-700 mb-4">
                None of this is new law. Commonhold was created by the <strong>Commonhold and Leasehold Reform Act 2002</strong> and has been available for more than two decades. It simply has not been used: there are <strong>fewer than 20 commonholds</strong> in England and Wales between them covering <strong>fewer than 200 units</strong>. Developers had no reason to choose it, and mortgage lenders were never comfortable with it.
              </p>
              <p className="text-gray-700">
                That failure is the reason the Bill repeals and replaces the 2002 Act framework rather than just switching commonhold on. The reformed version adds the things lenders and buyers were missing: compulsory public liability insurance, mandatory reserve funds, a standard process for providing sale information, minority protections so owners can challenge rule changes at the tribunal, and a &ldquo;micro-commonhold&rdquo; model for buildings of four units or fewer. Leases of up to 21 years can exist within a commonhold, up from seven, which matters for buy-to-let flats.
              </p>
            </div>

            {/* The ban */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">The Ban on New Leasehold Flats</h2>
              <p className="text-gray-700 mb-4">
                This is the headline measure, and the one furthest from taking effect. When it does, it will prohibit granting or assigning most new long residential leases of flats — new blocks, houses converted into flats, commercial buildings redeveloped into flats, and rental blocks later sold off to owner-occupiers. It takes effect on a single date rather than being phased in.
              </p>
              <p className="text-gray-700 mb-4">
                Enforcement sits with local trading standards authorities, with penalties from <strong>£500 to £30,000 per breach</strong> scaled to the harm caused, mirroring the existing ban on new leasehold houses from the 2024 Act. Sellers must state which exemption they are relying on when marketing a flat, give a warning notice before exchange, and include a prescribed statement in the lease, which HM Land Registry checks. If someone is mis-sold a leasehold flat they should not have been sold, the usual remedy is that they can acquire their flat as a commonhold unit at no cost to themselves.
              </p>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">What is exempt</h3>
              <p className="text-gray-700 mb-4">
                The ban is on <em>most</em> new leasehold flats, not all. Some arrangements are permitted within a commonhold, and some types of scheme can stay leasehold outright:
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li><strong>Allowed inside commonhold:</strong> shared ownership leases, home reversion plans and Islamic home purchase plans, non-assignable lifetime leases, and Grenfell Assisted Home Ownership leases.</li>
                <li><strong>Can remain leasehold:</strong> community land trusts, qualifying housing-with-care for older people including Integrated Retirement Communities, certain shared ownership and other housing schemes, and flats on National Trust, Crown or agricultural land.</li>
                <li><strong>Also exempt:</strong> Right to Buy and Right to Acquire leases, and land subject to certain historic arrangements or compulsory purchase.</li>
              </ul>
              <p className="text-gray-700 mb-4">
                Note the shape of the retirement housing exemption: housing-with-care can be either leasehold or commonhold, but age-restricted homes offered for sale must be commonhold.
              </p>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                <p className="text-sm text-blue-900">
                  <strong>A long tail for developments already in the pipeline.</strong> Where a planning application was submitted or consent granted before the ban starts, the developer can carry on selling leasehold flats on that site until the project is finished. Those leases must be granted at 990 years where the developer owns the freehold. Large schemes take years to build out, so leasehold flats will still be coming to market well after the ban date — worth knowing if you are <Link href="/blog/first-time-buyer-mortgage-guide" className="text-blue-600 hover:text-blue-800 underline font-semibold">buying your first flat</Link> at the turn of the decade.
                </p>
              </div>
            </div>

            {/* Ground rent */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">The £250 Ground Rent Cap</h2>
              <p className="text-gray-700 mb-4">
                For existing leaseholders, this is the measure most likely to show up in your bank account, and the soonest. Ground rent on existing long residential leases — those over 21 years, granted before the 2022 Act — would be capped at <strong>£250 a year</strong>, then fall to a peppercorn after <strong>40 years</strong>. A peppercorn is a nominal sum with no real value, so in practice ground rent eventually disappears.
              </p>
              <p className="text-gray-700 mb-4">
                The government estimates <strong>770,000 to 900,000 leaseholders</strong> currently pay more than £250 a year. If you are one of them, this is a direct and permanent cut in a fixed housing cost. Leases granted since 30 June 2022 are mostly already at a peppercorn under the Leasehold Reform (Ground Rent) Act 2022, so they are unaffected — the cap exists to deal with the backlog of older leases, including the doubling ground rents that made some flats hard to sell or mortgage.
              </p>
              <p className="text-gray-700 mb-4">
                On timing, the government <strong>aims to commence the cap six months after Royal Assent</strong>. That is a meaningful acceleration: before the Bill was introduced, the expectation was late 2028, and the select committee had pushed for late 2027. Treat it as an aim rather than a date — it needs the Bill passed and the supporting secondary legislation made.
              </p>
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <p className="text-sm text-amber-900">
                  <strong>Still unsettled.</strong> The government consulted on whether &ldquo;quid pro quo&rdquo; leases — where a leaseholder accepted a higher ground rent in exchange for a lower purchase price — should be exempt from the cap. That consultation closed on 27 August 2026 and the question has not been resolved. Business leases, community-led housing and home finance plans sit outside the cap, as they do under the 2022 Act, and leases granted for no premium are not regulated.
                </p>
              </div>
            </div>

            <AdUnit slot="3520564956" layout="in-article" format="fluid" />

            {/* Forfeiture */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Forfeiture: The Harshest Thing About Leasehold, Abolished</h2>
              <p className="text-gray-700 mb-4">
                Forfeiture is the rule that lets a landlord end a lease and take possession of the flat when the leaseholder breaches it. Completed forfeitures are rare, but the asymmetry is extreme: a dispute over a few thousand pounds of charges could in principle cost someone a property worth hundreds of thousands, with the equity passing to the freeholder. Its real function has been as leverage in disputes.
              </p>
              <p className="text-gray-700 mb-4">
                The Bill abolishes it for long residential leases and puts a statutory lease enforcement scheme in its place, applying to both existing and new leases. The new process requires that:
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li>the leaseholder is given information and formal notice of the breach;</li>
                <li>they get a <strong>minimum of 28 days to put it right</strong> before any court action can start;</li>
                <li>once a breach is admitted or determined, the landlord has <strong>six months</strong> to bring enforcement proceedings;</li>
                <li>the court decides a proportionate remedy, which can include ordering a sale as a last resort;</li>
                <li>and where a sale happens, <strong>any surplus goes to the leaseholder</strong>, not the landlord.</li>
              </ul>
              <p className="text-gray-700">
                Ground rent arrears are excluded from the scheme, as are financial breaches below a threshold that will be set by regulations somewhere between <strong>£500 and £5,000</strong>. Commercial and agricultural leases are unaffected.
              </p>
            </div>

            {/* Conversion */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Converting an Existing Block to Commonhold</h2>
              <p className="text-gray-700 mb-4">
                Existing leases are not swept away, and no one is converted against their will. But the Bill is designed to make conversion realistic for the first time, and the change that does it is a single number.
              </p>
              <p className="text-gray-700 mb-4">
                Conversion currently requires <strong>100% of leaseholders</strong> in a building to agree, along with their lenders. One absent owner, one estate in probate, one holdout, and it fails — which is the main reason conversion essentially never happens. The Bill cuts the threshold to <strong>50%</strong>: qualifying leaseholders holding leases over at least half the flats. Where a building has only two flats, both owners must agree.
              </p>
              <p className="text-gray-700 mb-4">
                The route runs through collective enfranchisement — the leaseholders buy the freehold first, then register the building as a commonhold. The Bill streamlines this so the two steps can run together with consent demonstrated once, rather than as separate exercises. Conversion is <strong>not</strong> automatic on enfranchisement: the select committee asked for that and the government declined, saying conversion should remain a choice for each block.
              </p>
              <p className="text-gray-700 mb-4">
                Leaseholders who do not consent keep their leases and become members of the commonhold association, with a vote on the budget. Their lease no longer extends, but they gain the right to buy the freehold of their own unit. The real cost of conversion is the premium paid for the freehold through enfranchisement; the conversion step itself is expected to be modest.
              </p>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                <p className="text-sm text-blue-900">
                  <strong>The open question is lenders.</strong> Commonhold failed after 2002 in large part because mortgage lenders would not reliably lend on it. The government&apos;s implementation paper sets out its intention that the new framework gives lenders what they need — a protected stake, compulsory insurance, mandatory reserve funds, owner-approved budgets and standardised information — but it does not claim lenders have signed up, and sets no date for lender readiness. Until high-street lenders treat commonhold as routine, converting a block could make flats harder to sell, not easier.
                </p>
              </div>
            </div>

            {/* Service charges */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What Changes First: Service Charges</h2>
              <p className="text-gray-700 mb-4">
                If you own a leasehold flat, the first thing you will actually notice has nothing to do with this Bill. The service charge transparency measures in the <strong>Leasehold and Freehold Reform Act 2024</strong> are being switched on by commencement regulations made in 2026, on a staged timetable for England:
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li><strong>6 November 2026</strong> — powers to make the detailed regulations came into force. Nothing visible to leaseholders.</li>
                <li><strong>1 April 2027</strong> — strengthened rights to request information about service charges and how your building is managed, plus the first of the litigation costs reforms.</li>
                <li><strong>1 November 2027</strong> — standardised service charge demand forms, an annual report, and the new rules on buildings insurance and administration charges. This is the date most leaseholders will feel.</li>
                <li><strong>1 November 2028</strong> — the same service charge duties extend to social landlords.</li>
              </ul>
              <p className="text-gray-700 mb-4">
                Alongside this, the new Bill adds caps on administration charges, to be set after consultation, and tribunal damages of up to £5,000 where a landlord breaches the rules. It also creates a right for flat owners to request improvements such as a gigabit broadband connection, commencing two months after Royal Assent — around 1.13 million flats in England and Wales currently lack a gigabit connection, 633,000 of them leasehold.
              </p>
              <p className="text-gray-700">
                Service charges are the bigger number in most leaseholders&apos; budgets, and unlike ground rent they are not being capped — only made transparent and challengeable. When you are working out what a flat genuinely costs you each month, service charge and ground rent sit alongside the mortgage. Our <Link href="/mortgages" className="text-blue-600 hover:text-blue-800 underline font-semibold">mortgage repayment calculator</Link> covers the loan, and the <Link href="/take-home-pay-calculator" className="text-blue-600 hover:text-blue-800 underline font-semibold">take-home pay calculator</Link> tells you what you have to pay all of it from.
              </p>
            </div>

            {/* Lease extensions */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Lease Extensions and Buying Your Freehold</h2>
              <p className="text-gray-700 mb-4">
                The 2024 Act was supposed to make extending a lease or buying a freehold substantially cheaper. It raises the standard extension to <strong>990 years</strong> at a peppercorn ground rent, removes the requirement to pay <strong>marriage value</strong> — the uplift in value created by combining lease and freehold, which currently applies to leases of 80 years or less — and caps the ground rent used in the calculation at 0.1% of freehold value. The Bill before Parliament now also raises the non-residential limit for collective enfranchisement from 25% to 50%, and makes each side pay its own process costs.
              </p>
              <p className="text-gray-700 mb-4">
                The catch is that none of the valuation reforms are in force. The new calculation needs deferment and capitalisation rates prescribed in secondary legislation, and the consultation on those rates closed on 23 September 2026. The rates consultation was itself delayed by litigation: groups of freeholders challenged the reforms, the High Court dismissed the challenges on 24 October 2025, and the Court of Appeal has since given five groups of freeholders permission to appeal. The government has also conceded that the 2024 Act contains technical flaws that must be fixed before the enfranchisement provisions can work at all — those fixes are in this Bill. It intends to commence the enfranchisement reforms as soon as possible after Royal Assent.
              </p>
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <p className="text-sm text-amber-900">
                  <strong>Should you wait?</strong> There is no general answer, and it is worth paid advice rather than a guess. Waiting may well make an extension cheaper — but a lease sliding towards and below 80 years loses value while you wait, and the timetable has already slipped repeatedly and is now partly in the hands of the Court of Appeal. The Leasehold Advisory Service publishes free guidance written for exactly this decision, linked in the sources below.
                </p>
              </div>
            </div>

            <AdUnit slot="3520564956" layout="in-article" format="fluid" />

            {/* What to do */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What This Means For You Now</h2>
              <ul className="space-y-3 text-gray-700">
                <li><strong>If you own a leasehold flat:</strong> nothing changes yet. Your lease is untouched. Diarise 1 November 2027, when service charge demands become standardised and you get an annual report — that is your first real gain. If you pay more than £250 a year in ground rent, the cap is the change to watch.</li>
                <li><strong>If you are buying a flat:</strong> it will almost certainly be leasehold, including new-builds, for years yet. Keep asking the questions that already matter — lease length, ground rent and whether it escalates, service charge history, and who the freeholder and managing agent are. None of that becomes less important because a Bill has been introduced.</li>
                <li><strong>If you have a short lease:</strong> get advice specific to your lease rather than waiting on the reform timetable. The 80-year marriage value threshold is a cliff edge that keeps moving closer regardless of what Parliament does.</li>
                <li><strong>If you are in a block that wants control:</strong> the right to manage is already available and was widened in March 2025, so you do not have to wait for commonhold to take over day-to-day management of your building.</li>
                <li><strong>If you are weighing a leasehold flat against a freehold house:</strong> price in the ground rent and service charge as permanent monthly costs, not incidentals. Run the numbers with the <Link href="/mortgages" className="text-blue-600 hover:text-blue-800 underline font-semibold">mortgage calculator</Link> and check them against your actual take-home pay.</li>
                <li><strong>If you are a leaseholder facing enforcement action:</strong> forfeiture is still law until this Bill passes and is commenced. The 28-day remedy period and the protection on surplus proceeds are not available yet.</li>
              </ul>
            </div>

            {/* Wales */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">England, Wales, and the Rest of the UK</h2>
              <p className="text-gray-700 mb-4">
                The Bill applies to <strong>England and Wales</strong>, as do the 2022 and 2024 Acts. The practical differences are procedural rather than substantive: disputes in Wales go to the Leasehold Valuation Tribunal rather than the First-tier Tribunal (Property Chamber) in England, and some of the regulation-making powers — process costs, administration charges, permission fee caps — sit with Welsh Ministers for Wales. The Welsh Government is bringing forward its own subordinate legislation to commence the 2024 Act measures, so the service charge dates above are the English timetable and Wales may not match them exactly.
              </p>
              <p className="text-gray-700">
                Scotland abolished residential leasehold in substance long ago and does not have the same system. Northern Ireland has its own legislation. Neither is affected by this Bill.
              </p>
            </div>

            {/* FAQ */}
            <div className="glass-light rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Is leasehold being abolished in England and Wales?</h3>
                  <p className="text-gray-600">
                    Not for existing flats. The Bill bans the grant of most new long residential leases of flats and makes commonhold the default for new flats. Existing leases are not converted automatically — the roughly 5 million existing leasehold properties stay leasehold unless the leaseholders in a building choose to convert. What changes for them is their rights, not their tenure.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">When will new leasehold flats be banned?</h3>
                  <p className="text-gray-600">
                    No date is set. The government intends to bring the ban in two and a half years after the reformed commonhold regime is fully in force, and expects commonhold to become available before the end of this Parliament in 2029 — which points to the early 2030s. The Bill has to pass first; it had first reading on 19 November 2026 and awaits second reading.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">What is commonhold?</h3>
                  <p className="text-gray-600">
                    Freehold ownership of a flat. You own it outright with no lease and no expiring term, and the shared parts are owned and run by a commonhold association made up of all the flat owners. It has existed since 2002 but has barely been used — fewer than 20 commonholds exist, covering fewer than 200 units — which is why the Bill replaces the old framework rather than just promoting it.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">How much will ground rent be capped at, and when?</h3>
                  <p className="text-gray-600">
                    £250 a year on existing leases granted before the 2022 Act, falling to a peppercorn after 40 years. Between 770,000 and 900,000 leaseholders pay more than that today. The government aims to commence the cap six months after Royal Assent, which is sooner than the late-2028 expectation that preceded the Bill.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Can I convert my flat to commonhold on my own?</h3>
                  <p className="text-gray-600">
                    No — commonhold applies to a whole building, so it takes your neighbours. The consent threshold falls from 100% of leaseholders to 50%, and you need to own the freehold first through collective enfranchisement, which the Bill lets you combine with registering the commonhold in one process.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Will my service charge go down?</h3>
                  <p className="text-gray-600">
                    Nothing caps service charges. What is coming is transparency and easier challenge: standardised demands, an annual report, stronger information rights, limits on insurance commissions and administration charges, and a fairer costs regime at tribunal. If your charges are inflated, you will be better placed to contest them — but the reforms do not set a ceiling.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">I am buying a new-build flat next year. Will it be commonhold?</h3>
                  <p className="text-gray-600">
                    Almost certainly not. The reformed commonhold framework is not expected to be usable until 2029 at the earliest, and even after the ban starts, sites with planning permission granted beforehand can keep selling leasehold flats until they are built out.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Could the Bill be watered down or dropped?</h3>
                  <p className="text-gray-600">
                    It can change. It is a government bill with a manifesto commitment behind it, which makes passage likely, but the detail will move through committee and report stage in both Houses, much of the timetable sits in secondary legislation that has not been written, and the related enfranchisement reforms are subject to a live Court of Appeal challenge by freeholder groups. The dates in this article are the current plan, not guarantees.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="glass-light rounded-2xl p-8 mb-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
              <h2 className="text-2xl font-bold mb-4 text-white">What Can You Actually Afford?</h2>
              <p className="mb-6 text-blue-50">
                Ground rent and service charges are part of the cost of a flat, not an afterthought. Work out the mortgage, then check it against what really lands in your account each month.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/mortgages" className="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors duration-200">
                  Mortgage Calculator
                </Link>
                <Link href="/take-home-pay-calculator" className="inline-block bg-blue-500/30 border border-white/40 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-500/50 transition-colors duration-200">
                  Calculate Take-Home Pay
                </Link>
              </div>
            </div>

            {/* Sources */}
            <div className="glass-light rounded-2xl p-8 bg-gray-50">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Sources</h2>
              <p className="text-gray-700 mb-4">
                Bill contents, dates and figures are taken from the government&apos;s own publications: the <a href="https://www.gov.uk/government/publications/guide-to-the-commonhold-and-leasehold-reform-bill" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">Guide to the Commonhold and Leasehold Reform Bill</a>, the <a href="https://www.gov.uk/government/collections/commonhold-and-leasehold-reform-bill" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">Bill collection page</a> and <a href="https://www.gov.uk/government/publications/commonhold-implementation-direction-of-travel" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">Commonhold implementation: Direction of Travel</a>, all published on 19 November 2026.
              </p>
              <p className="text-gray-700 mb-4">
                Parliamentary status is from the <a href="https://bills.parliament.uk/bills/4331" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">Commonhold and Leasehold Reform Bill page</a> on the Parliament website (Bill 189 of 2026-27, first reading 19 November 2026). Background and the wider reform timetable are from the House of Commons Library briefing <a href="https://commonslibrary.parliament.uk/research-briefings/cbp-10653/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">Leasehold reform in England and Wales: What&apos;s happening and when?</a> and the Housing, Communities and Local Government Committee&apos;s <a href="https://publications.parliament.uk/pa/cm5902/cmselect/cmcomloc/40/report.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">pre-legislative scrutiny report</a> of 27 May 2026.
              </p>
              <p className="text-gray-700 mb-4">
                The service charge commencement dates are from <a href="https://www.legislation.gov.uk/uksi/2026/1128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">SI 2026/1128</a>, the Leasehold and Freehold Reform Act 2024 (Commencement No. 4 and Saving Provision) (England) Regulations 2026. For free, independent guidance on your own lease — including whether to extend now or wait — see the government-funded <a href="https://www.lease-advice.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline font-semibold">Leasehold Advisory Service</a>.
              </p>
              <p className="text-sm text-gray-500">
                <strong>Disclaimer:</strong> This guide is for general information only and is not legal, financial or tax advice. The Commonhold and Leasehold Reform Bill had its first reading on 19 November 2026 and is not law — its contents can change during its passage through Parliament, and most of its measures depend on further secondary legislation. Dates described as intentions or aims are the government&apos;s stated plans, not commitments. Decisions about extending a lease, buying a freehold or converting to commonhold should be taken with qualified professional advice. Information accurate as of 21 November 2026.
              </p>
            </div>
          </div>

          <RelatedArticles articles={[
            { href: "/blog/first-time-buyer-mortgage-guide", title: "First-Time Buyer Mortgage Guide", category: "Money Tips", description: "Deposits, schemes and what lenders actually check." },
            { href: "/blog/autumn-budget-2026-what-it-means-for-your-pay", title: "Autumn Budget 2026", category: "Tax Updates", description: "What the 28 October Budget changed, and when." },
            { href: "/blog/cash-isa-limit-2027", title: "The £12,000 Cash ISA Limit Was Scrapped", category: "Savings & ISAs", description: "Why the £20,000 allowance survived — and what did change." },
            { href: "/blog/how-to-pay-off-debt-faster", title: "How to Pay Off Debt Faster", category: "Money Tips", description: "Getting the balance sheet ready before you buy." },
          ]} />
        </article>
      </div>
    </LayoutWrapper>
  );
}
