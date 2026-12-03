"use client";
import React, { useState, useMemo, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import LayoutWrapper from '../components/LayoutWrapper';
import AdUnit from '../components/AdUnit';
import { blogPosts as posts, blogCategories as categories } from './posts';

// ── Ad configuration ────────────────────────────────────────────────────────
// In-feed units sit between rows of the feed, never inside the card grid: an
// AdUnit self-collapses when unfilled, and a collapsed grid child would leave a
// hole in the layout. Full-width blocks between chunks collapse cleanly instead.
// IN_FEED_SLOT reuses the existing fluid in-article unit. Swap it for a dedicated
// AdSense "In-feed" unit when one exists — same prop shape, nothing else changes.
const IN_FEED_SLOT = "3520564956";
const MIN_POSTS_FOR_FEED_AD = 9;   // never let ads outweigh a thin filtered result set
const AD_BREAKS = [6, 21];         // feed positions the in-feed units sit after

// ── Display config ──────────────────────────────────────────────────────────
const NEW_DAYS = 45;
const DAY = 86400000;
const NOW = Date.now();

const TOPIC_ORDER = [
  "Tax Updates", "Salary Guide", "Tax Planning", "Student Loans",
  "Money Tips", "Savings & ISAs", "Pensions", "Self-Employment",
];

// Full literal class strings — Tailwind cannot see classes built at runtime.
const THEME = {
  "Salary Guide": {
    tag: "bg-blue-50 text-blue-700 border-blue-200", dot: "bg-blue-500", bar: "bg-blue-500",
    grad: "from-blue-600 to-indigo-600", icon: "bg-blue-50 text-blue-600 border-blue-200",
    blurb: "Pay, payslips and what lands in your account",
  },
  "Tax Updates": {
    tag: "bg-amber-50 text-amber-800 border-amber-200", dot: "bg-amber-500", bar: "bg-amber-500",
    grad: "from-amber-500 to-orange-600", icon: "bg-amber-50 text-amber-700 border-amber-200",
    blurb: "Budgets, new rates, what changed this year",
  },
  "Tax Planning": {
    tag: "bg-indigo-50 text-indigo-700 border-indigo-200", dot: "bg-indigo-500", bar: "bg-indigo-500",
    grad: "from-indigo-600 to-violet-600", icon: "bg-indigo-50 text-indigo-600 border-indigo-200",
    blurb: "Legal ways to keep more of what you earn",
  },
  "Money Tips": {
    tag: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500", bar: "bg-emerald-500",
    grad: "from-emerald-600 to-teal-600", icon: "bg-emerald-50 text-emerald-600 border-emerald-200",
    blurb: "Debt, mortgages and everyday money",
  },
  "Student Loans": {
    tag: "bg-cyan-50 text-cyan-700 border-cyan-200", dot: "bg-cyan-500", bar: "bg-cyan-500",
    grad: "from-cyan-600 to-sky-600", icon: "bg-cyan-50 text-cyan-600 border-cyan-200",
    blurb: "Plans 1, 2, 4, 5 and postgraduate",
  },
  "Pensions": {
    tag: "bg-purple-50 text-purple-700 border-purple-200", dot: "bg-purple-500", bar: "bg-purple-500",
    grad: "from-purple-600 to-fuchsia-600", icon: "bg-purple-50 text-purple-600 border-purple-200",
    blurb: "Contributions, relief and salary sacrifice",
  },
  "Savings & ISAs": {
    tag: "bg-rose-50 text-rose-700 border-rose-200", dot: "bg-rose-500", bar: "bg-rose-500",
    grad: "from-rose-600 to-pink-600", icon: "bg-rose-50 text-rose-600 border-rose-200",
    blurb: "ISAs, LISAs and tax on savings interest",
  },
  "Self-Employment": {
    tag: "bg-teal-50 text-teal-700 border-teal-200", dot: "bg-teal-500", bar: "bg-teal-500",
    grad: "from-teal-600 to-emerald-600", icon: "bg-teal-50 text-teal-600 border-teal-200",
    blurb: "Side hustles, Self Assessment and Class 4",
  },
};
const theme = (c) => THEME[c] || THEME["Salary Guide"];

// ── Data prep (module scope — posts.js is static) ───────────────────────────
// The £20k–£100k breakdowns are collapsed into the amount picker rather than
// printed as 17 near-identical cards. They stay in the feed whenever a filter
// or a search is active.
const SALARY_RE = /^£([\d,]+) Salary Take-Home Pay/;
const toNum = (s) => parseInt(s.replace(/,/g, ''), 10);

const allPosts = posts
  .map((p) => {
    const d = new Date(`${p.date}T00:00:00Z`);
    const m = p.title.match(SALARY_RE);
    return {
      ...p,
      _date: d,
      _age: Math.round((NOW - d.getTime()) / DAY),
      _salary: m ? m[1] : null,
      _haystack: `${p.title} ${p.description} ${p.category}`.toLowerCase(),
    };
  })
  .sort((a, b) => b._date - a._date);

const salaryPosts = allPosts
  .filter((p) => p._salary)
  .sort((a, b) => toNum(a._salary) - toNum(b._salary));

const activeCategories = TOPIC_ORDER.filter((c) => allPosts.some((p) => p.category === c))
  .concat(categories.filter((c) => c !== "All" && !TOPIC_ORDER.includes(c)));

const categoryCounts = allPosts.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] || 0) + 1;
  return acc;
}, { All: allPosts.length });

const lastUpdated = allPosts.reduce((latest, p) => {
  const d = new Date(`${p.lastModified || p.date}T00:00:00Z`);
  return d > latest ? d : latest;
}, new Date(0));

// ── Helpers ─────────────────────────────────────────────────────────────────
const fmtDate = (d, long = false) => d.toLocaleDateString('en-GB', {
  day: 'numeric', month: long ? 'long' : 'short', year: 'numeric', timeZone: 'UTC',
});

const relDate = (p) => {
  const a = p._age;
  if (a <= 1) return 'Today';
  if (a < 7) return `${a} days ago`;
  if (a < 14) return 'Last week';
  if (a < 60) return `${Math.round(a / 7)} weeks ago`;
  if (a < 365) return `${Math.round(a / 30)} months ago`;
  return fmtDate(p._date);
};

const shortRead = (r) => (r || '').replace(' read', '');

// ── Small presentational pieces ─────────────────────────────────────────────
function Tag({ category }) {
  const t = theme(category);
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold rounded-full px-2.5 py-1 border ${t.tag}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${t.dot}`} />
      {category}
    </span>
  );
}

function Badges({ post }) {
  if (post._age <= NEW_DAYS) {
    return <span className="text-[10px] font-extrabold uppercase tracking-wider rounded-full px-2 py-1 bg-emerald-600 text-white">New</span>;
  }
  if (post.lastModified) {
    return <span className="text-[10px] font-extrabold uppercase tracking-wider rounded-full px-2 py-1 bg-amber-50 text-amber-800 border border-amber-200">Updated</span>;
  }
  return null;
}

function Dot() {
  return <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />;
}

function PostCard({ post, showRelative }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group">
      <article className="h-full bg-white border border-gray-200 rounded-xl p-4 flex flex-col shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-blue-200 transition-all duration-200">
        <div className="flex items-center gap-2 flex-wrap">
          <Tag category={post.category} />
          <Badges post={post} />
        </div>
        <h3 className="mt-3 mb-2 text-[15.5px] leading-snug font-semibold text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-[13px] text-gray-500 leading-relaxed mb-4 line-clamp-2">{post.description}</p>
        <div className="mt-auto flex items-center gap-2 text-xs text-gray-500">
          <time dateTime={post.date}>{showRelative ? relDate(post) : fmtDate(post._date)}</time>
          <Dot />
          <span>{shortRead(post.readTime)}</span>
        </div>
      </article>
    </Link>
  );
}

function PostRow({ post }) {
  const t = theme(post.category);
  return (
    <Link href={`/blog/${post.slug}`} className="group flex gap-3 items-center px-4 py-3 border-b border-gray-100 last:border-b-0 hover:bg-blue-50/40 transition-colors">
      <span className={`w-[3px] self-stretch rounded-sm ${t.bar} opacity-80 flex-none`} />
      <span className="min-w-0 flex-1">
        <span className="block text-[14.5px] font-semibold text-gray-900 group-hover:text-blue-700 truncate">{post.title}</span>
        <span className="block text-xs text-gray-500 truncate">{post.category} · {post.description}</span>
      </span>
      <span className="flex-none flex items-center gap-2.5 text-xs text-gray-500">
        <Badges post={post} />
        <span className="hidden sm:inline">{shortRead(post.readTime)}</span>
        <time dateTime={post.date}>{fmtDate(post._date)}</time>
      </span>
    </Link>
  );
}

function LeadCard({ post }) {
  const t = theme(post.category);
  return (
    <Link href={`/blog/${post.slug}`} className="group">
      <article className="relative h-full bg-white border border-gray-200 rounded-2xl p-6 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
        <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.grad}`} />
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <Tag category={post.category} />
          <Badges post={post} />
          <span className="ml-auto text-xs text-gray-500">{relDate(post)}</span>
        </div>
        <h3 className="text-[22px] leading-tight font-bold text-gray-900 mb-2.5 group-hover:text-blue-700 transition-colors">
          {post.title}
        </h3>
        <p className="text-[14.5px] text-gray-600 leading-relaxed mb-5 line-clamp-4">{post.description}</p>
        <div className="mt-auto flex items-center gap-2 text-xs text-gray-500">
          <time dateTime={post.date}>{fmtDate(post._date, true)}</time>
          <Dot />
          <span>{post.readTime}</span>
          <Dot />
          <span className="font-semibold text-blue-700">Read guide →</span>
        </div>
      </article>
    </Link>
  );
}

function SideItem({ post, index }) {
  const t = theme(post.category);
  return (
    <Link href={`/blog/${post.slug}`} className="group">
      <article className="bg-white border border-gray-200 rounded-xl px-4 py-3.5 flex gap-3 items-start shadow-sm hover:border-blue-200 hover:translate-x-0.5 transition-all duration-200">
        <span className={`flex-none w-[22px] h-[22px] mt-0.5 rounded-md grid place-items-center text-[11px] font-bold text-white ${t.bar}`}>
          {index}
        </span>
        <span className="min-w-0">
          <span className="block text-[14.5px] font-semibold leading-snug text-gray-900 group-hover:text-blue-700 transition-colors">
            {post.title}
          </span>
          <span className="mt-1.5 flex items-center gap-2 flex-wrap text-[11.5px] text-gray-500">
            <span>{post.category}</span><Dot />
            <span>{relDate(post)}</span><Dot />
            <span>{shortRead(post.readTime)}</span>
            {post._age <= NEW_DAYS && <Badges post={post} />}
          </span>
        </span>
      </article>
    </Link>
  );
}

function SalaryBand() {
  return (
    <section className="rounded-2xl p-6 text-white shadow-lg bg-gradient-to-br from-[#0f3f63] via-[#1566a0] to-indigo-700">
      <div className="flex flex-wrap items-start gap-4 mb-4">
        <div>
          <h2 className="text-lg font-bold mb-1">Take-home pay by salary</h2>
          <p className="text-[13.5px] text-blue-100 max-w-xl">
            {salaryPosts.length} full breakdowns, £20k to £100k — tax, National Insurance, student loan
            and what actually lands in your account.
          </p>
        </div>
        <Link
          href="/salary-breakdown"
          className="ml-auto rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors"
        >
          All salary breakdowns →
        </Link>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9 gap-2">
        {salaryPosts.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="rounded-lg border border-white/20 bg-white/10 hover:bg-white hover:text-[#115580] hover:-translate-y-0.5 px-1.5 py-2.5 text-center font-bold text-sm transition-all duration-200 group"
          >
            £{Math.round(toNum(p._salary) / 1000)}k
            <span className="block text-[10px] font-semibold text-blue-200 group-hover:text-slate-500 mt-0.5">after tax</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function TopicHeading({ category, count, extraNote }) {
  const t = theme(category);
  return (
    <div className="flex items-center gap-3 mb-3 pb-2.5 border-b border-gray-200">
      <span className={`flex-none w-[30px] h-[30px] rounded-lg border grid place-items-center ${t.icon}`}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M4 19V5m0 14h16" /><path d="M8 15l4-6 3 4 4-7" />
        </svg>
      </span>
      <h2 className="text-base font-bold text-gray-900">{category}</h2>
      <span className="text-xs font-semibold text-gray-500 bg-gray-100 rounded-full px-2.5 py-0.5">{count}</span>
      <span className="ml-auto text-right text-xs text-gray-500 hidden md:block">
        {t.blurb}{extraNote}
      </span>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
function BlogInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoryParam = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [view, setView] = useState("latest");
  const searchRef = useRef(null);

  useEffect(() => {
    if (categoryParam && categories.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  // "/" focuses search, Esc clears it.
  useEffect(() => {
    const onKey = (e) => {
      const el = searchRef.current;
      if (e.key === '/' && document.activeElement !== el) {
        e.preventDefault();
        el?.focus();
      } else if (e.key === 'Escape' && document.activeElement === el) {
        setQuery("");
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      router.replace('/blog', { scroll: false });
    } else {
      router.replace(`/blog?category=${encodeURIComponent(category)}`, { scroll: false });
    }
  };

  const resetFilters = () => {
    setQuery("");
    handleCategoryChange("All");
  };

  const q = query.trim().toLowerCase();
  const isFiltering = !!q || selectedCategory !== "All";
  const showBand = !isFiltering;

  const feed = useMemo(() => {
    let pool = allPosts;
    if (selectedCategory !== "All") pool = pool.filter((p) => p.category === selectedCategory);
    if (q) pool = pool.filter((p) => p._haystack.includes(q));
    // The amount picker is doing the salary posts' job in the unfiltered view.
    return showBand ? pool.filter((p) => !p._salary) : pool;
  }, [q, selectedCategory, showBand]);

  const spotlight = useMemo(() => allPosts.filter((p) => !p._salary).slice(0, 4), []);

  const canAd = feed.length >= MIN_POSTS_FOR_FEED_AD;
  const adBreaks = canAd ? AD_BREAKS : [];

  // Split the feed at the ad positions. Ads live *between* chunks, never inside a
  // grid, so an unfilled (collapsed) unit leaves no hole. Stable keys matter: a
  // remounted AdUnit re-pushes to adsbygoogle on every keystroke.
  const chunks = useMemo(() => {
    const out = [];
    let start = 0;
    adBreaks.forEach((i) => {
      if (i > start && i < feed.length) { out.push(feed.slice(start, i)); start = i; }
    });
    out.push(feed.slice(start));
    return out;
  }, [feed, canAd]); // eslint-disable-line react-hooks/exhaustive-deps

  const feedAd = (i) => (
    <AdUnit
      key={`feed-ad-${i}`}
      slot={IN_FEED_SLOT}
      layout="in-article"
      format="fluid"
      label="Sponsored"
      className="my-2"
    />
  );

  const renderChunks = (renderChunk) =>
    chunks.map((chunk, i) => (
      <React.Fragment key={`chunk-${i}`}>
        {renderChunk(chunk, i)}
        {i < chunks.length - 1 && feedAd(i)}
      </React.Fragment>
    ));

  let results;
  if (feed.length === 0) {
    results = (
      <div className="text-center bg-white border border-dashed border-gray-300 rounded-xl py-16 px-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-1.5">
          Nothing matches {query ? `“${query}”` : 'that filter'}
        </h3>
        <p className="text-gray-500 text-sm mb-4">
          Try a shorter phrase — “ISA”, “pension”, “£50,000” — or browse all {allPosts.length} guides.
        </p>
        <button onClick={resetFilters} className="bg-[#1566a0] hover:bg-[#115580] text-white font-semibold rounded-lg px-4 py-2.5 text-sm transition-colors">
          Show all guides
        </button>
      </div>
    );
  } else if (view === "list") {
    results = (
      <div className="space-y-3">
        {renderChunks((chunk) => (
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            {chunk.map((p) => <PostRow key={p.slug} post={p} />)}
          </div>
        ))}
      </div>
    );
  } else if (view === "topic" && !q) {
    const groupCats = selectedCategory === "All" ? activeCategories : [selectedCategory];
    const groups = groupCats
      .map((c) => ({ category: c, items: feed.filter((p) => p.category === c) }))
      .filter((g) => g.items.length > 0);
    results = (
      <div>
        {groups.map((g, i) => (
          <React.Fragment key={g.category}>
            <section className="mb-7">
              <TopicHeading
                category={g.category}
                count={g.items.length}
                extraNote={showBand && g.category === "Salary Guide" ? ` · + ${salaryPosts.length} salary breakdowns above` : ''}
              />
              <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {g.items.map((p) => <PostCard key={p.slug} post={p} />)}
              </div>
            </section>
            {canAd && i === 0 && groups.length > 2 && (
              <div className="mb-7">{feedAd(0)}</div>
            )}
          </React.Fragment>
        ))}
      </div>
    );
  } else {
    let seen = 0;
    results = (
      <div className="space-y-3.5">
        {renderChunks((chunk) => {
          const offset = seen;
          seen += chunk.length;
          return (
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {chunk.map((p, i) => <PostCard key={p.slug} post={p} showRelative={offset + i < 6} />)}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <LayoutWrapper narrow breadcrumbs={[{ name: "Home", href: "/" }, { name: "Blog" }]}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 -mx-4 px-4">
        {/* Header */}
        <header className="pt-8 pb-5">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 mb-2.5">
            UK tax &amp; salary guides
          </h1>
          <p className="text-base text-gray-600 max-w-2xl mb-4">
            Plain-English answers on tax, pay and take-home, kept current with every Budget and tax year.
            Written alongside the calculators, so the numbers always match.
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-800 rounded-full px-2.5 py-1 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 ring-4 ring-green-500/15" />
              Updated {fmtDate(lastUpdated, true)}
            </span>
            <Dot />
            <span><strong className="text-gray-700 font-semibold">{allPosts.length}</strong> guides</span>
            <Dot />
            <span>{activeCategories.length} topics</span>
            <Dot />
            <span>Covers 2026/27 &amp; 2027/28</span>
          </div>
        </header>

        <AdUnit slot="1586479879" hideOnMobile label="Advertisement" />

        {/* Sticky toolbar: search, views, category chips */}
        <div className="sticky top-0 z-30 -mx-4 px-4 bg-white/90 backdrop-blur-sm border-b border-gray-200">
          <div className="flex flex-wrap gap-2.5 items-center pt-3">
            <div className="relative flex-1 min-w-[220px]">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides — try “student loan”, “£50,000”, “SSP”…"
                aria-label="Search guides"
                className="w-full h-[42px] rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-500/10 outline-none pl-9 pr-10 text-[14.5px] text-gray-900 transition-colors"
              />
              {query ? (
                <button
                  onClick={() => { setQuery(""); searchRef.current?.focus(); }}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-[22px] h-[22px] rounded-full bg-gray-200 hover:bg-gray-300 text-gray-600 text-sm leading-none"
                >
                  ×
                </button>
              ) : (
                <span className="hidden sm:block absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-gray-400 bg-white border border-gray-200 border-b-2 rounded px-1.5 pointer-events-none">
                  /
                </span>
              )}
            </div>
            <div className="flex bg-gray-100 border border-gray-200 rounded-xl p-[3px] gap-0.5 w-full sm:w-auto" role="group" aria-label="View">
              {[["latest", "Newest"], ["topic", "By topic"], ["list", "Compact"]].map(([key, labelText]) => (
                <button
                  key={key}
                  onClick={() => setView(key)}
                  aria-pressed={view === key}
                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[13px] font-semibold transition-colors ${
                    view === key ? 'bg-white text-[#1566a0] shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {labelText}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-1.5 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {["All", ...activeCategories].map((category) => {
              const active = selectedCategory === category;
              const t = theme(category);
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={active}
                  aria-label={`Filter by ${category}`}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                    active
                      ? 'bg-gray-900 border-gray-900 text-white'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-blue-200 hover:text-blue-700'
                  }`}
                >
                  {category !== "All" && (
                    <span className={`w-[7px] h-[7px] rounded-full ${active ? 'bg-white' : t.dot}`} />
                  )}
                  {category}
                  <span className={`text-[11.5px] font-semibold rounded-full px-1.5 ${active ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {categoryCounts[category] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <main className="pt-6 pb-14">
          {/* Spotlight — driven by publish date, not the featured flag */}
          {!isFiltering && spotlight.length >= 4 && (
            <section className="mb-8">
              <div className="flex items-baseline gap-2.5 mb-3.5">
                <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500">Start here · latest</h2>
                <span className="text-[13px] text-gray-400">New this month</span>
              </div>
              <div className="grid xl:grid-cols-[1.25fr_1fr] gap-4">
                <LeadCard post={spotlight[0]} />
                <div className="flex flex-col gap-2.5">
                  {spotlight.slice(1).map((p, i) => <SideItem key={p.slug} post={p} index={i + 2} />)}
                </div>
              </div>
            </section>
          )}

          {showBand && (
            <section className="mb-8">
              <SalaryBand />
            </section>
          )}

          <section className="mb-8">
            <div className="flex items-baseline gap-2.5 mb-3.5 flex-wrap">
              <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                {q ? 'Search results' : selectedCategory !== "All" ? selectedCategory : 'All guides'}
              </h2>
              {feed.length > 0 && (
                <span className="text-[13px] text-gray-400">
                  {isFiltering
                    ? `${feed.length} of ${allPosts.length} guides`
                    : `${feed.length} guides, newest first`}
                </span>
              )}
              {isFiltering && (
                <button onClick={resetFilters} className="ml-auto text-[13px] font-semibold text-blue-700 hover:underline">
                  Clear filters
                </button>
              )}
            </div>
            {results}
          </section>

          {/* Call to Action */}
          <section className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-wrap gap-5 items-center shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1.5">Put it into practice</h2>
              <p className="text-sm text-gray-500">Every guide links straight to the calculator it explains.</p>
            </div>
            <div className="flex flex-wrap gap-2 sm:ml-auto">
              <Link href="/take-home-pay-calculator" className="rounded-lg bg-[#1566a0] hover:bg-[#115580] text-white px-3.5 py-2.5 text-[13.5px] font-semibold transition-colors">
                Take-home pay calculator
              </Link>
              {[["/pay-rise", "Pay rise"], ["/student-loan-repayment", "Student loan"], ["/dividend-tax", "Dividend tax"]].map(([href, labelText]) => (
                <Link key={href} href={href} className="rounded-lg border border-gray-200 bg-blue-50/40 hover:border-blue-300 hover:text-blue-700 text-gray-600 px-3.5 py-2.5 text-[13.5px] font-semibold transition-colors">
                  {labelText}
                </Link>
              ))}
            </div>
          </section>
        </main>
      </div>
    </LayoutWrapper>
  );
}

export default function Blog() {
  return (
    <Suspense fallback={null}>
      <BlogInner />
    </Suspense>
  );
}
