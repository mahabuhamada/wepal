"use client";

// Motivation layer for members: daily goal, weekly challenge, "almost there", streak protection,
// group goals, monthly recap, encouragement lines and the badge-unlocked celebration.
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BellRing, Check, Feather, Flame, Globe2, Send, HandHeart, Share2, Shield, Sparkles, Target, Users, X, Zap } from "lucide-react";
import { L, type T } from "../content";
import { Avatar, useMember } from "./shell";
import { GROUPS, ME } from "./data";
import { now, toast, uid, update, useStore, type Achievement } from "./store";
import { BADGE_DEFS, badgeArt, type BadgeDef } from "./badges";

export const GOALS: { v: number; name: T; icon: typeof Feather; tone: string }[] = [
  { v: 10, name: L("خفيف", "Light"), icon: Feather, tone: "is-teal" },
  { v: 20, name: L("متوسط", "Steady"), icon: Flame, tone: "is-yellow" },
  { v: 40, name: L("نشيط", "Intense"), icon: Zap, tone: "is-blue" },
];

const ENCOURAGE: T[] = [
  L("كل مساهمة صغيرة تصنع فرقًا كبيرًا. استمر!", "Every small contribution makes a big difference. Keep going!"),
  L("صوتك مهمّ هنا، والمجتمع يسمعك.", "Your voice matters here, and the community hears you."),
  L("الأثر الحقيقي يُبنى خطوة بخطوة، وأنت على الطريق.", "Real impact is built step by step, and you're on your way."),
  L("ما تكتبه اليوم قد يلهم أحدًا غدًا.", "What you write today may inspire someone tomorrow."),
  L("أنت جزء من شيء أكبر. شكرًا لحضورك.", "You're part of something bigger. Thanks for showing up."),
  L("الاستمرار أهم من السرعة. خطوة اليوم تكفي.", "Consistency beats speed. Today's step is enough."),
  L("حوار واحد صادق قد يبني جسرًا جديدًا.", "One honest conversation can build a new bridge."),
];

/** Shared numbers for the motivation widgets, derived from the demo store. */
export function useMotiv() {
  const s = useStore();
  const myComments = Object.values(s.comments).flat().filter((c) => c.author === "me").length;
  const thanks = Object.values(s.thanks ?? {}).filter(Boolean).length;
  const voted = Object.keys(s.pollVotes ?? {}).length + Object.keys(s.answered).length;
  const goal = s.dailyGoal ?? 20;
  const today = Math.min(120, 15 + s.posts.length * 10 + myComments * 5 + thanks * 2 + (voted ? 15 : 0));
  const progress = (b: BadgeDef) => (b.key === "grateful" ? b.progress + thanks : b.key === "challenge" && challengeDone(myComments, voted, thanks) ? b.progress + 1 : b.progress);
  return { s, goal, today, done: today >= goal, myComments, thanks, voted, progress, rest: s.restDays ?? 1, reminder: s.streakReminder ?? true };
}

const challengeSteps = (myComments: number, voted: number, thanks: number) => [
  { label: L("علّق على 3 نقاشات", "Comment on 3 discussions"), n: Math.min(3, 1 + myComments), of: 3 },
  { label: L("شارك برأيك في استطلاع", "Vote in a poll"), n: voted ? 1 : 0, of: 1 },
  { label: L("اشكر عضوًا على مساهمة مفيدة", "Thank a member for a useful post"), n: thanks ? 1 : 0, of: 1 },
];
const challengeDone = (c: number, v: number, t: number) => challengeSteps(c, v, t).every((x) => x.n >= x.of);

/** The badge closest to its next tier, for the "almost there" nudge. */
export function useNearest() {
  const m = useMotiv();
  let best: { b: BadgeDef; goal: number; tier: number; left: number; ratio: number } | null = null;
  for (const b of BADGE_DEFS) {
    if (b.manual || !b.tiers) continue;
    const p = m.progress(b), i = b.tiers.findIndex((t) => p < t);
    if (i < 0) continue;
    const ratio = p / b.tiers[i];
    if (!best || ratio > best.ratio) best = { b, goal: b.tiers[i], tier: i + 1, left: b.tiers[i] - p, ratio };
  }
  return best;
}

/** A warm line that changes daily; picked after mount so server and client agree. */
export function useEncourage() {
  const [i, setI] = useState(0);
  useEffect(() => { const r = requestAnimationFrame(() => setI(new Date().getDate() % ENCOURAGE.length)); return () => cancelAnimationFrame(r); }, []);
  return ENCOURAGE[i];
}

export function GoalRing({ size = 92 }: { size?: number }) {
  const { rtl } = useMember();
  const { goal, today, done } = useMotiv();
  const pct = Math.min(100, (today / goal) * 100);
  const R = 40, C = 2 * Math.PI * R;
  const a = (pct / 100) * 2 * Math.PI - Math.PI / 2;
  const compact = size < 90;
  return (
    <div className={`mo-ring${done ? " is-done" : ""}${compact ? " is-compact" : ""}`} style={{ width: size, height: size, "--sz": size / 128 } as React.CSSProperties} role="img" aria-label={rtl ? `${today} من ${goal} نقطة اليوم` : `${today} of ${goal} points today`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><linearGradient id="moGoalGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0B79CD" /><stop offset="1" stopColor="#4DC7B1" /></linearGradient></defs>
        <circle cx="50" cy="50" r="48" className="mo-ring-bg" />
        <circle cx="50" cy="50" r={R} className="mo-ring-track" />
        {Array.from({ length: 12 }, (_, k) => { const t = (k / 12) * 2 * Math.PI; return <circle key={k} cx={50 + Math.sin(t) * 31} cy={50 - Math.cos(t) * 31} r={k % 3 ? 0.8 : 1.3} className="mo-ring-tick" />; })}
        <circle cx="50" cy="50" r={R} className="mo-ring-arc" transform="rotate(-90 50 50)" strokeDasharray={`${(pct / 100) * C} ${C}`} />
        {pct > 0 && pct < 100 && <circle cx={50 + Math.cos(a) * R} cy={50 + Math.sin(a) * R} r="5.2" className="mo-ring-knob" />}
      </svg>
      {!compact && <span className="mo-ring-pin"><Target aria-hidden="true" /></span>}
      <span className="mo-ring-core">
        {done ? <><Check aria-hidden="true" className="mo-ring-ok" />{!compact && <small>{rtl ? "اكتمل" : "Done"}</small>}</>
          : <><b>{today}</b>{!compact && <small>{rtl ? `من ${goal} نقطة` : `of ${goal} pts`}</small>}</>}
      </span>
    </div>
  );
}

/** Compact strip for «لوحتي»: daily goal, almost-there badge, weekly challenge. */
export function MotivationStrip() {
  const { rtl, tx } = useMember();
  const m = useMotiv();
  const near = useNearest();
  const line = useEncourage();
  const steps = challengeSteps(m.myComments, m.voted, m.thanks);
  const doneSteps = steps.filter((x) => x.n >= x.of).length;
  return (
    <section className="mo-strip" aria-label={rtl ? "تحفيزك اليوم" : "Your motivation today"}>
      <p className="mo-cheer"><Sparkles aria-hidden="true" />{tx(line)}</p>
      <div className="mo-strip-row">
        <a href="/badges#goal" className="mo-tile">
          <GoalRing size={64} />
          <span><small>{rtl ? "هدف اليوم" : "Daily goal"}</small><strong>{m.done ? (rtl ? "اكتمل هدفك! 🎉" : "Goal reached! 🎉") : (rtl ? `بقي ${m.goal - m.today} نقطة` : `${m.goal - m.today} points to go`)}</strong></span>
        </a>
        {near && (
          <a href="/badges" className="mo-tile">
            <img src={badgeArt(near.b.key)} alt="" width={64} height={64} className="mo-near-img" />
            <span><small>{rtl ? "قريب جدًا!" : "Almost there!"}</small><strong>{rtl ? `بقي ${near.left} ${tx(near.b.unit!)} لتفتح «${tx(near.b.name)}»` : `${near.left} ${tx(near.b.unit!)} to unlock “${tx(near.b.name)}”`}</strong>
              <span className="bd-bar"><i style={{ width: `${Math.round(near.ratio * 100)}%` }} /></span></span>
          </a>
        )}
        <a href="/badges#challenge" className="mo-tile is-challenge">
          <span className="mo-tile-ic"><Zap aria-hidden="true" /></span>
          <span><small>{rtl ? "تحدّي الأسبوع · ×2 نقاط" : "Weekly challenge · 2× points"}</small><strong>{rtl ? "أسبوع الحوار" : "Dialogue week"}</strong>
            <span className="mo-dots">{steps.map((x, i) => <i key={i} className={x.n >= x.of ? "is-on" : ""} />)}<em>{doneSteps}/{steps.length}</em></span></span>
        </a>
      </div>
    </section>
  );
}

/** Full motivation section for the badges page. */
export function MotivationHub() {
  const { rtl, tx } = useMember();
  const m = useMotiv();
  const near = useNearest();
  const steps = challengeSteps(m.myComments, m.voted, m.thanks);
  const chDone = steps.every((x) => x.n >= x.of);
  const myGroups = GROUPS.filter((g) => m.s.joined[g.id] ?? g.joined).slice(0, 2);
  const groupGoals = [
    { goal: L("20 جلسة حوار هذا الشهر", "20 dialogue sessions this month"), n: 14, of: 20 },
    { goal: L("30 مادة محتوى هذا الشهر", "30 content pieces this month"), n: 22, of: 30 },
  ];
  const [sharing, setSharing] = useState(false);
  return (
    <div className="mo-hub">
      <section id="goal" className={`mo-card mo-goal${m.done ? " is-done" : ""}`}>
        <GoalRing size={128} />
        <div>
          <h2><Target aria-hidden="true" />{rtl ? "هدف اليوم" : "Daily goal"}</h2>
          <p>{m.done ? (rtl ? `أحسنت! جمعت ${m.today} نقطة اليوم، ومشاركتك صنعت فرقًا 🎉` : `Well done! ${m.today} points today, your voice made a difference 🎉`) : (rtl ? `بقي ${m.goal - m.today} نقاط ليكتمل هدفك. تعليق أو تفاعل واحد يكفي!` : `${m.goal - m.today} points to go. One comment or reaction will do!`)}</p>
          <div className="mo-seg" role="radiogroup" aria-label={rtl ? "اختر هدفك اليومي" : "Pick your daily goal"}>
            {GOALS.map((g) => (
              <button key={g.v} type="button" role="radio" aria-checked={m.goal === g.v} className={`${g.tone}${m.goal === g.v ? " is-on" : ""}`} onClick={() => { update((x) => ({ ...x, dailyGoal: g.v })); toast(rtl ? `هدفك اليومي: ${g.v} نقطة` : `Daily goal: ${g.v} points`); }}>
                <i className={g.tone}><g.icon aria-hidden="true" /></i><strong>{tx(g.name)}</strong><small>{g.v} {rtl ? "نقطة" : "pts"}</small>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="challenge" className={`mo-card mo-challenge${chDone ? " is-done" : ""}`}>
        <header>
          <span className="mo-tile-ic"><Zap aria-hidden="true" /></span>
          <div><small>{rtl ? "تحدّي الأسبوع · ينتهي بعد 3 أيام" : "Weekly challenge · ends in 3 days"}</small><h2>{rtl ? "أسبوع الحوار" : "Dialogue week"}</h2></div>
          <em>{rtl ? "×2 نقاط" : "2× pts"}</em>
        </header>
        <ul>{steps.map((x) => (
          <li key={x.label.en} className={x.n >= x.of ? "is-on" : ""}><i>{x.n >= x.of ? <Check aria-hidden="true" /> : null}</i><span>{tx(x.label)}</span><b>{x.n}/{x.of}</b></li>
        ))}</ul>
        <p>{chDone ? (rtl ? "أنجزت التحدي! تضاعفت نقاط هذا الأسبوع وتقدّمت في شارة «بطل التحدي» 🏆" : "Challenge complete! This week's points are doubled 🏆") : (rtl ? "أكمل الخطوات الثلاث لتضاعف نقاط أسبوعك وتتقدّم في شارة «بطل التحدي»." : "Finish all three to double this week's points.")}</p>
      </section>

      {near && (
        <section className="mo-card mo-near">
          <img src={badgeArt(near.b.key)} alt="" width={84} height={84} />
          <div>
            <small>{rtl ? "قريب جدًا!" : "Almost there!"}</small>
            <h2>{rtl ? `«${tx(near.b.name)}» ${"★".repeat(near.tier)}` : `“${tx(near.b.name)}” ${"★".repeat(near.tier)}`}</h2>
            <p>{rtl ? `بقي لك ${near.left} ${tx(near.b.unit!)} فقط.` : `Just ${near.left} ${tx(near.b.unit!)} to go.`}</p>
            <span className="bd-bar"><i style={{ width: `${Math.round(near.ratio * 100)}%` }} /></span>
          </div>
        </section>
      )}

      <section className="mo-card mo-shield">
        <h2><Shield aria-hidden="true" />{rtl ? "حماية السلسلة" : "Streak protection"}</h2>
        <div className="mo-rest">{[0, 1].map((i) => <span key={i} className={i < m.rest ? "is-on" : ""}><Shield aria-hidden="true" /></span>)}<p>{rtl ? `لديك ${m.rest === 2 ? "يوما" : m.rest === 1 ? "يوم" : "0 أيام"} استراحة${m.rest === 1 ? " واحد" : ""}. يحمي سلسلتك إن غبت يومًا.` : `${m.rest} rest day${m.rest === 1 ? "" : "s"} saved. Protects your streak if you miss a day.`}</p></div>
        <button type="button" className="m-btn is-sm" disabled={m.rest >= 2} onClick={() => { update((x) => ({ ...x, restDays: Math.min(2, (x.restDays ?? 1) + 1) })); toast(rtl ? "حصلت على يوم استراحة 🛡️" : "Rest day added 🛡️"); }}>
          {m.rest >= 2 ? (rtl ? "وصلت للحد الأقصى" : "Maxed out") : (rtl ? "احصل على يوم استراحة · 50 نقطة" : "Get a rest day · 50 pts")}
        </button>
        <label className="mo-switch">
          <input type="checkbox" checked={m.reminder} onChange={(e) => { const v = e.target.checked; update((x) => ({ ...x, streakReminder: v })); toast(v ? (rtl ? "سنذكّرك مساءً قبل انقطاع السلسلة" : "We'll remind you in the evening") : (rtl ? "أوقفت التذكير" : "Reminder off")); }} />
          <i aria-hidden="true" /><span><BellRing aria-hidden="true" />{rtl ? "ذكّرني الساعة 8 مساءً إن لم أنشط اليوم" : "Remind me at 8pm if I haven't been active"}</span>
        </label>
      </section>

      <section className="mo-card mo-groups">
        <h2><Users aria-hidden="true" />{rtl ? "أهداف جماعية" : "Group goals"}</h2>
        <p className="mo-sub">{rtl ? "يدًا بيد: عندما تحقق مجموعتك هدفها، يحصل كل أعضائها على 50 نقطة وتقدّم في شارة «روح الفريق»." : "When your group reaches its goal, every member gets 50 points."}</p>
        <ul>{myGroups.map((g, i) => { const gg = groupGoals[i % groupGoals.length]; return (
          <li key={g.id}><a href={`/community/${g.id}`}><strong>{tx(g.name)}</strong><small>{tx(gg.goal)}</small></a><span className="bd-bar"><i style={{ width: `${(gg.n / gg.of) * 100}%` }} /></span><b>{gg.n}/{gg.of}</b></li>
        ); })}</ul>
      </section>

      <section className="mo-card mo-recap">
        <div className="mo-recap-art" aria-hidden="true"><img src={badgeArt("rhythm")} alt="" /><img src={badgeArt("echo")} alt="" /></div>
        <small>{rtl ? "ملخصك الشهري · تشرين الثاني" : "Your month · November"}</small>
        <h2>{rtl ? "شهر جميل يا " : "A great month, "}{tx(ME.name).split(" ")[0]} ✨</h2>
        <dl>
          <div><dt>{rtl ? "نقطة" : "points"}</dt><dd>+120</dd></div>
          <div><dt>{rtl ? "شارات جديدة" : "new badges"}</dt><dd>2</dd></div>
          <div><dt>{rtl ? "أطول سلسلة" : "best streak"}</dt><dd>9</dd></div>
          <div><dt>{rtl ? "تفاعل على منشوراتك" : "reactions"}</dt><dd>38</dd></div>
        </dl>
        <button type="button" className="m-btn is-primary is-sm" onClick={() => setSharing(true)}><Share2 aria-hidden="true" />{rtl ? "شارك ملخصك" : "Share your recap"}</button>
      </section>
      {sharing && <SharePreview a={{ kind: "recap" }} onClose={() => setSharing(false)} />}
    </div>
  );
}

/** Badge-unlocked celebration with confetti and a share action. */
export function Celebrate({ badge, tier, onClose }: { badge: BadgeDef; tier: number; onClose: () => void }) {
  const { rtl, tx } = useMember();
  const [sharing, setSharing] = useState(false);
  if (sharing) return <SharePreview a={{ kind: "badge", key: badge.key, tier }} onClose={onClose} onBack={() => setSharing(false)} />;
  return (
    <div className="bd-modal mo-celebrate" role="dialog" aria-modal="true" aria-label={rtl ? "شارة جديدة" : "New badge"} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bd-sheet">
        <i className="mo-confetti" aria-hidden="true">{Array.from({ length: 22 }, (_, k) => <i key={k} style={{ left: `${(k * 53) % 100}%`, animationDelay: `${((k * 7) % 6) * 110}ms`, animationDuration: `${2 + ((k * 3) % 5) * 0.25}s` }} />)}</i>
        <button type="button" className="bd-x" onClick={onClose} aria-label={rtl ? "إغلاق" : "Close"}><X /></button>
        <small className="mo-new">{rtl ? "شارة جديدة!" : "New badge!"}</small>
        <img src={badgeArt(badge.key)} alt="" width={170} height={170} />
        <h3>{tx(badge.name)} <span className="mo-stars">{"★".repeat(tier)}</span></h3>
        <p className="bd-line">{tx(badge.line)}</p>
        <p className="mo-plus">+{badge.points[tier - 1] ?? badge.points[0]} {rtl ? "نقطة" : "points"}</p>
        <div className="mo-actions">
          <button type="button" className="m-btn is-primary" onClick={() => setSharing(true)}><Share2 aria-hidden="true" />{rtl ? "شارك إنجازك" : "Share it"}</button>
          <button type="button" className="m-btn" onClick={onClose}>{rtl ? "تابع" : "Continue"}</button>
        </div>
      </div>
    </div>
  );
}

/** "Thank you" toggle on someone else's post. */
export function ThanksButton({ postId, author }: { postId: string; author: T }) {
  const { rtl, tx } = useMember();
  const s = useStore();
  const on = !!s.thanks?.[postId];
  return (
    <button type="button" className={`s-thanks${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => { update((x) => ({ ...x, thanks: { ...x.thanks, [postId]: !on } })); if (!on) toast(rtl ? `وصل شكرك إلى ${tx(author)} 💙 (+2 نقطة)` : `Thanks sent to ${tx(author)} 💙 (+2 points)`); }}>
      <HandHeart aria-hidden="true" />{on ? (rtl ? "شكرًا ✓" : "Thanked") : (rtl ? "شكرًا" : "Thanks")}
    </button>
  );
}

const RECAP = { month: L("تشرين الثاني", "November"), stats: [
  { v: "+120", l: L("نقطة", "points") }, { v: "2", l: L("شارات جديدة", "new badges") },
  { v: "9", l: L("أطول سلسلة", "best streak") }, { v: "38", l: L("تفاعلًا", "reactions") },
], badges: ["rhythm", "echo"] };

/** The visual card for a shared badge or monthly recap, shown inside a post. */
export function AchievementCard({ a }: { a: Achievement }) {
  const { rtl, tx } = useMember();
  const b = a.kind === "badge" ? BADGE_DEFS.find((x) => x.key === a.key) : undefined;
  if (a.kind === "badge" && !b) return null;
  return (
    <a href="/badges" className={`mo-ach is-${a.kind}`}>
      <i className="mo-ach-dots" aria-hidden="true" />
      {b ? (
        <>
          <span className="mo-ach-art"><img src={badgeArt(b.key)} alt="" width={120} height={120} /></span>
          <span className="mo-ach-txt">
            <small>{rtl ? "شارة جديدة" : "New badge"}</small>
            <strong>{tx(b.name)} {!!a.tier && (b.tiers?.length ?? 0) > 1 && <em className="mo-stars">{"★".repeat(a.tier)}</em>}</strong>
            <span>{tx(b.line)}</span>
            {!!a.tier && <b className="mo-ach-pts">+{b.points[a.tier - 1] ?? b.points[0]} {rtl ? "نقطة" : "pts"}</b>}
          </span>
        </>
      ) : (
        <>
          <span className="mo-ach-art is-pair">{RECAP.badges.map((k) => <img key={k} src={badgeArt(k)} alt="" width={90} height={90} />)}</span>
          <span className="mo-ach-txt">
            <small>{rtl ? `ملخصي الشهري · ${tx(RECAP.month)}` : `My month · ${tx(RECAP.month)}`}</small>
            <strong>{rtl ? "شهر جميل على ويبال ✨" : "A great month on WePal ✨"}</strong>
            <span className="mo-ach-stats">{RECAP.stats.map((x) => <span key={x.l.en}><b>{x.v}</b>{tx(x.l)}</span>)}</span>
          </span>
        </>
      )}
      <span className="mo-ach-foot"><img src="/brand/forum/wepal-logo-primary.svg" alt="WePal" height={14} /><span>{rtl ? "الشارات والإنجازات" : "Badges & achievements"}</span></span>
    </a>
  );
}

/** Preview of the post before sharing an achievement: editable message + the achievement card. */
export function SharePreview({ a, onClose, onBack }: { a: Achievement; onClose: () => void; onBack?: () => void }) {
  const { rtl, tx } = useMember();
  const b = a.kind === "badge" ? BADGE_DEFS.find((x) => x.key === a.key) : undefined;
  const [text, setText] = useState(b
    ? (rtl ? `فخور بأني فتحتُ شارة «${tx(b.name)}» على ويبال 🎉 شكرًا لكل من شاركني الطريق!` : `Proud to have unlocked the “${tx(b.name)}” badge on WePal 🎉 Thanks to everyone along the way!`)
    : (rtl ? "شهر جميل على ويبال ✨ شكرًا لكل من شاركني الحوار هذا الشهر!" : "A great month on WePal ✨ Thanks to everyone I talked with this month!"));
  const Back = rtl ? ArrowRight : ArrowLeft;
  const publish = () => {
    update((x) => ({ ...x, posts: [{ id: uid(), group: "all", text: text.trim(), time: now(), kind: "post", extra: { achievement: a } }, ...x.posts] }));
    toast(rtl ? "نُشر إنجازك في المجتمع 🎉" : "Shared with the community 🎉");
    onClose();
  };
  return (
    <div className="bd-modal" role="dialog" aria-modal="true" aria-label={rtl ? "معاينة المنشور" : "Post preview"} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bd-sheet mo-share">
        <div className="mo-share-head">
          {onBack ? <button type="button" className="bd-x is-start" onClick={onBack} aria-label={rtl ? "رجوع" : "Back"}><Back /></button> : <span />}
          <h3>{rtl ? "شارك إنجازك" : "Share your achievement"}</h3>
          <button type="button" className="bd-x is-end" onClick={onClose} aria-label={rtl ? "إغلاق" : "Close"}><X /></button>
        </div>
        <div className="mo-share-post">
          <div className="mo-share-who">
            <Avatar who={{ ...ME, tone: 0 }} size={42} />
            <span><strong>{tx(ME.name)}</strong><small><Globe2 aria-hidden="true" />{rtl ? "المجتمع كله · الآن" : "Whole community · now"}</small></span>
          </div>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} maxLength={280} aria-label={rtl ? "رسالتك مع الإنجاز" : "Your message"} />
          <AchievementCard a={a} />
        </div>
        <p className="mo-share-note">{rtl ? "هكذا سيظهر منشورك في المجتمع. يمكنك تعديل الرسالة قبل النشر." : "This is how your post will look. You can edit the message first."}</p>
        <div className="mo-actions">
          <button type="button" className="m-btn is-primary" onClick={publish} disabled={!text.trim()}><Send aria-hidden="true" />{rtl ? "نشر" : "Publish"}</button>
          <button type="button" className="m-btn" onClick={onBack ?? onClose}>{rtl ? "رجوع" : "Back"}</button>
        </div>
      </div>
    </div>
  );
}
