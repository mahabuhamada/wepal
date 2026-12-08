"use client";

import { useEffect, useState } from "react";
import { Award, Flame, Lock, ShieldCheck, Sparkles, Star, Trophy, X } from "lucide-react";
import { L, type T } from "../content";
import { Card, MemberShell, PageHead, useMember } from "./shell";
import { ME } from "./data";
import { update } from "./store";
import { Celebrate, MotivationHub, useEncourage, useMotiv } from "./motivation";

/* Badge art generated for WePal, served from /public/badges. */
export const badgeArt = (key: string) => `/badges/${key}.webp`;

export type BadgeGroup = "start" | "habit" | "spark" | "voice" | "impact";
export type BadgeDef = {
  key: string; group: BadgeGroup; name: T; line: T; how: T;
  tiers?: number[]; unit?: T; progress: number; manual?: boolean; points: number[];
};

const GROUPS: { key: BadgeGroup; title: T; lead: T }[] = [
  { key: "start", title: L("البداية", "Getting started"), lead: L("شارتان تُمنحان مرة واحدة، لتبدأ بخطوة واثقة.", "Two one-time badges for a confident start.") },
  { key: "habit", title: L("الاستمرار", "Showing up"), lead: L("تكافئ الحضور المنتظم، يوميًا وأسبوعيًا.", "Reward regular presence, daily and weekly.") },
  { key: "spark", title: L("الحماس", "Momentum"), lead: L("شارات مرحة تحتفي بالعودة والامتنان والأهداف والتحديات.", "Playful badges for coming back, gratitude, goals and challenges.") },
  { key: "voice", title: L("المشاركة", "Taking part"), lead: L("تكافئ الحوار وإبداء الرأي وبدء النقاشات.", "Reward dialogue, opinions and starting conversations.") },
  { key: "impact", title: L("الأثر", "Impact"), lead: L("تكافئ ما يبقى: عمل مشترك، ومخرجات، وإلهام للآخرين.", "Reward what lasts: teamwork, outputs and inspiring others.") },
];

export const BADGE_DEFS: BadgeDef[] = [
  { key: "first-step", group: "start", name: L("أول خطوة", "First step"), line: L("ملفك مكتمل وجاهز ليعرّف بك.", "Your profile is complete."), how: L("أكمل ملفك الشخصي: صورة، ونبذة قصيرة، ومدينتك، وثلاثة اهتمامات على الأقل.", "Complete your profile: photo, short bio, city and at least three interests."), progress: 1, tiers: [1], points: [50] },
  { key: "break-silence", group: "start", name: L("كسر الصمت", "Ice breaker"), line: L("قلتَ كلمتك الأولى في المجتمع.", "You said your first word in the community."), how: L("انشر أول منشور أو اكتب أول تعليق في المجتمع أو في إحدى المجموعات.", "Publish your first post or comment in the community or a group."), progress: 1, tiers: [1], points: [20] },
  { key: "rhythm", group: "habit", name: L("إيقاع", "Rhythm"), line: L("أيام متتالية من الحضور.", "Consecutive days of showing up."), how: L("ادخل المنصة وقم بأي نشاط بسيط (تفاعل، تعليق، قراءة مادة) أيامًا متتالية. لك «يوم استراحة» واحد كل أسبوع لا يكسر السلسلة.", "Visit and do any small action (react, comment, read) on consecutive days. One rest day a week won't break your streak."), tiers: [3, 7, 30], unit: L("يومًا", "days"), progress: 9, points: [15, 40, 150] },
  { key: "pledge", group: "habit", name: L("عهد", "Pledge"), line: L("أسابيع متتالية من المشاركة الفعلية.", "Consecutive weeks of real participation."), how: L("شارك مساهمة واحدة على الأقل كل أسبوع (منشور، أو تعليق مفيد، أو مهمة، أو رأي في استطلاع) أسابيع متتالية.", "Make at least one contribution every week (post, useful comment, task or poll vote) for consecutive weeks."), tiers: [4, 12, 52], unit: L("أسبوعًا", "weeks"), progress: 6, points: [30, 100, 400] },
  { key: "comeback", group: "spark", name: L("عودة حميدة", "Welcome back"), line: L("غبتَ ثم عدتَ أقوى.", "You were away, and came back stronger."), how: L("عُد إلى المنصة بعد غياب 14 يومًا أو أكثر، وشارك بأي مساهمة خلال يوم عودتك. لأن العودة تستحق الاحتفال.", "Come back after 14+ days away and contribute on the day you return. Returning deserves a celebration."), progress: 0, tiers: [1], points: [30] },
  { key: "grateful", group: "spark", name: L("ممتنّ", "Grateful"), line: L("تقول «شكرًا» لمن يستحقها.", "You say thanks to those who deserve it."), how: L("اضغط «شكرًا» على منشورات الأعضاء المفيدة. كل شكر يمنح صاحب المنشور نقطتين، ويقرّبك من هذه الشارة.", "Tap Thanks on helpful posts. Each thanks gives the author 2 points and counts towards this badge."), tiers: [10, 50, 150], unit: L("شكرًا", "thanks"), progress: 6, points: [15, 50, 150] },
  { key: "target", group: "spark", name: L("على الهدف", "On target"), line: L("تحقق هدفك اليومي باستمرار.", "You hit your daily goal again and again."), how: L("اختر هدفك اليومي (خفيف أو متوسط أو نشيط) وأكمله. يُحتسب كل يوم تحقق فيه هدفك.", "Pick a daily goal (light, steady or intense) and reach it. Every day you hit it counts."), tiers: [7, 30, 100], unit: L("يومًا", "days"), progress: 5, points: [20, 80, 250] },
  { key: "challenge", group: "spark", name: L("بطل التحدي", "Challenge champ"), line: L("تنجز تحديات الأسبوع.", "You complete weekly challenges."), how: L("كل أسبوع تحدٍّ جديد من ثلاث خطوات بسيطة. أنجزه قبل نهاية الأسبوع لتضاعف نقاطك وتتقدّم في الشارة.", "A new three-step challenge every week. Finish it before the week ends to double your points."), tiers: [1, 5, 20], unit: L("تحديًا", "challenges"), progress: 0, points: [25, 80, 300] },
  { key: "spirit", group: "spark", name: L("روح الفريق", "Team spirit"), line: L("مجموعتك تصل إلى أهدافها معك.", "Your group reaches its goals with you."), how: L("شارك في الأهداف الجماعية لمجموعاتك ومساحاتك. عندما يتحقق الهدف ولك مساهمة فيه، تتقدّم في الشارة.", "Contribute to your groups' shared goals. When a goal is met with your help, you progress."), tiers: [1, 3, 10], unit: L("أهداف", "goals"), progress: 1, points: [30, 90, 300] },
  { key: "echo", group: "voice", name: L("صدى", "Echo"), line: L("مساهماتك تلقى تفاعلًا من الآخرين.", "Your contributions get reactions."), how: L("تُحتسب التفاعلات التي يتركها أعضاء آخرون على منشوراتك وتعليقاتك (لا تُحتسب تفاعلاتك على نفسك).", "Counts reactions other members leave on your posts and comments (your own don't count)."), tiers: [5, 25, 100], unit: L("تفاعلًا", "reactions"), progress: 38, points: [10, 40, 120] },
  { key: "starter", group: "voice", name: L("فاتح حوار", "Conversation starter"), line: L("منشورات فتحت نقاشًا حقيقيًا.", "Posts that sparked real discussion."), how: L("يُحتسب المنشور الذي يحصل على 3 ردود أو أكثر من أعضاء مختلفين.", "A post counts when it gets 3+ replies from different members."), tiers: [3, 10, 30], unit: L("نقاشًا", "discussions"), progress: 4, points: [20, 60, 200] },
  { key: "opinion", group: "voice", name: L("صاحب رأي", "Voice of opinion"), line: L("رأيك حاضر في القرارات.", "Your opinion counts in decisions."), how: L("شارك في الاستطلاعات والاستشارات المفتوحة على المنصة، وأجب عن أسئلتها كاملة.", "Take part in open surveys and consultations and complete them."), tiers: [3, 15, 40], unit: L("مشاركة", "responses"), progress: 3, points: [20, 60, 180] },
  { key: "team", group: "impact", name: L("يدًا بيد", "Hand in hand"), line: L("تنجز مع فريقك في مساحات العمل.", "You get things done with your team."), how: L("أنجز مهامًا مسندة إليك في مساحات العمل، ويؤكّد منسّق المساحة إنجازها.", "Complete tasks assigned to you in workspaces, confirmed by the workspace lead."), tiers: [5, 25, 75], unit: L("مهمة", "tasks"), progress: 7, points: [30, 100, 300] },
  { key: "mark", group: "impact", name: L("بصمة", "Mark"), line: L("مخرجات تحمل اسمك.", "Outputs that carry your name."), how: L("ساهم في مخرج يُنشر على المنصة (ورقة، تقرير، مادة مرئية، قصة) ويُذكر اسمك ضمن فريقه.", "Contribute to a published output (paper, report, media, story) that credits you."), tiers: [1, 3, 8], unit: L("مخرج", "outputs"), progress: 0, points: [100, 250, 600] },
  { key: "bridges", group: "impact", name: L("صانع جسور", "Bridge builder"), line: L("تحاور أعضاء من خلفيات وأماكن مختلفة.", "You connect with people from different places."), how: L("تفاعل بحوار حقيقي (ردود متبادلة) مع أعضاء من مدن أو مجموعات مختلفة عن مدينتك ومجموعتك.", "Have real back-and-forth with members from cities or groups other than yours."), tiers: [3, 6, 10], unit: L("مدن ومجموعات", "cities & groups"), progress: 4, points: [20, 60, 150] },
  { key: "inspire", group: "impact", name: L("مُلهِم", "Inspirer"), line: L("الآخرون يحفظون ما تكتبه ويشاركونه.", "Others save and share your work."), how: L("يُحتسب كل حفظ أو مشاركة لمساهماتك من أعضاء آخرين.", "Counts every save or share of your contributions by other members."), tiers: [50, 250, 1000], unit: L("حفظًا ومشاركة", "saves & shares"), progress: 12, points: [50, 150, 500] },
  { key: "medal", group: "impact", name: L("وسام ويبال", "WePal Medal"), line: L("أرفع تقدير في المنصة.", "The platform's highest honour."), how: L("يمنحه فريق المنصة بقرار يدوي، تقديرًا لأثر استثنائي ومستمر يلمسه المجتمع. لا يمكن طلبه ولا يُحتسب بالأرقام.", "Awarded manually by the platform team for exceptional, lasting impact. It can't be requested or counted."), progress: 0, manual: true, points: [500] },
];

export const LEVELS: { name: T; min: number }[] = [
  { name: L("مستكشف", "Explorer"), min: 0 },
  { name: L("مشارك", "Participant"), min: 150 },
  { name: L("فاعل", "Active"), min: 400 },
  { name: L("مؤثّر", "Influencer"), min: 900 },
  { name: L("رائد", "Pioneer"), min: 1800 },
  { name: L("قدوة", "Role model"), min: 3500 },
];

const POINTS: { label: T; pts: string; note?: T }[] = [
  { label: L("دخول يومي مع نشاط", "Daily visit with an action"), pts: "+5" },
  { label: L("تعليق مفيد", "Useful comment"), pts: "+5", note: L("حتى 10 يوميًا", "up to 10 a day") },
  { label: L("منشور جديد", "New post"), pts: "+10", note: L("حتى 3 يوميًا", "up to 3 a day") },
  { label: L("تفاعل يصلك من عضو آخر", "Reaction from another member"), pts: "+1", note: L("حتى 20 يوميًا", "up to 20 a day") },
  { label: L("المشاركة في استطلاع", "Answering a poll or survey"), pts: "+15" },
  { label: L("المشاركة في استشارة", "Taking part in a consultation"), pts: "+25" },
  { label: L("مهمة منجزة في مساحة عمل", "Task completed in a workspace"), pts: "+20" },
  { label: L("حضور فعالية", "Attending an event"), pts: "+30" },
  { label: L("مخرج منشور باسمك", "Published output credits you"), pts: "+100" },
  { label: L("«شكرًا» تصلك من عضو آخر", "A thank-you from another member"), pts: "+2" },
  { label: L("إنجاز تحدّي الأسبوع", "Completing the weekly challenge"), pts: "×2", note: L("تتضاعف نقاط ذلك الأسبوع", "that week's points double") },
  { label: L("تحقيق هدف جماعي لمجموعتك", "Your group reaching its goal"), pts: "+50" },
  { label: L("الحصول على شارة أو مستوى منها", "Earning a badge or a tier"), pts: "" },
];

const RULES: { title: T; text: T }[] = [
  { title: L("الجودة قبل الكمّ", "Quality over quantity"), text: L("لكل نشاط سقف يومي، فالتكرار لا يرفع نقاطك بلا حدّ.", "Every action has a daily cap, so repetition never inflates points.") },
  { title: L("تفاعل الآخرين فقط", "Only others count"), text: L("لا تُحتسب تفاعلاتك على محتواك، ولا الحسابات الوهمية.", "Self-reactions and fake accounts never count.") },
  { title: L("تُسحب عند المخالفة", "Removed if abused"), text: L("المحتوى المحذوف لمخالفته الإرشادات تُسحب نقاطه.", "Content removed for breaking guidelines loses its points.") },
  { title: L("لا منافسة جارحة", "No harmful rivalry"), text: L("لا لوحة ترتيب عامة؛ تقدّمك تراه أنت ومن تختار.", "No public leaderboard; your progress is yours to share.") },
];

const tierAt = (b: BadgeDef, p: number) => (b.manual ? 0 : (b.tiers ?? [1]).filter((t) => p >= t).length);
const STREAK = 9;

export function BadgesPage() { return <MemberShell active="profile"><Badges /></MemberShell>; }

function Badges() {
  const { rtl, tx } = useMember();
  const [open, setOpen] = useState<BadgeDef | null>(null);
  const [cele, setCele] = useState<{ b: BadgeDef; t: number } | null>(null);
  const m = useMotiv();
  const cheer = useEncourage();
  const P = (b: BadgeDef) => m.progress(b);
  const tierOf = (b: BadgeDef) => tierAt(b, P(b));
  const closeCele = () => { if (cele) update((x) => ({ ...x, celebrated: { ...x.celebrated, [`${cele.b.key}-${cele.t}`]: true } })); setCele(null); };
  const pts = ME.points;
  const li = LEVELS.findLastIndex((l) => pts >= l.min);
  const lvl = LEVELS[li], next = LEVELS[li + 1];
  const pct = next ? Math.round(((pts - lvl.min) / (next.min - lvl.min)) * 100) : 100;
  const earned = BADGE_DEFS.filter((b) => tierOf(b) > 0).length;
  const num = (n: number) => n.toLocaleString("en-US");
  const week = rtl ? ["س", "ح", "ن", "ث", "ر", "خ", "ج"] : ["S", "S", "M", "T", "W", "T", "F"];

  useEffect(() => {
    if (!open && !cele) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); closeCele(); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  /* Celebrate the newest badge tier once, on the first visit after it was earned. */
  useEffect(() => {
    const id = window.setTimeout(() => {
      let seen = false;
      try { seen = !!JSON.parse(window.localStorage.getItem("wepal-demo-v1") ?? "{}").celebrated?.["echo-2"]; } catch { /* storage blocked */ }
      if (!seen) setCele({ b: BADGE_DEFS.find((b) => b.key === "echo")!, t: 2 });
    }, 700);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <>
      <PageHead icon={Award} kicker={L("الشارات والنقاط", "Badges & points")} title={L("كل خطوة تُحسب", "Every step counts")}
        lead={L("نظام بسيط يحتفي بحضورك ومشاركتك وأثرك في المنصة. اجمع النقاط، وارتقِ بمستواك، وافتح شارات جديدة.", "A simple system that celebrates your presence, participation and impact. Collect points, level up and unlock new badges.")} />

      <div className="bd-hero">
        <div className="bd-level">
          <div className="bd-level-ring" style={{ "--p": pct } as React.CSSProperties}><span>{li + 1}</span></div>
          <div className="bd-level-txt">
            <small>{rtl ? "مستواك الحالي" : "Your level"}</small>
            <strong>{tx(lvl.name)}</strong>
            <div className="bd-bar"><i style={{ width: `${pct}%` }} /></div>
            <p>{next ? (rtl ? <><b>{num(pts)}</b> نقطة · بقي {num(next.min - pts)} للوصول إلى «{tx(next.name)}»</> : <><b>{num(pts)}</b> points · {num(next.min - pts)} to “{tx(next.name)}”</>) : (rtl ? "وصلت إلى أعلى مستوى" : "Top level reached")}</p>
          </div>
        </div>
        <div className="bd-streak">
          <div className="bd-flame"><Flame aria-hidden="true" /><strong>{num(STREAK)}</strong></div>
          <div>
            <small>{rtl ? "سلسلة الحضور" : "Streak"}</small>
            <ol className="bd-week">{week.map((d, i) => <li key={i} className={i < 6 ? "is-on" : i === 6 ? "is-today" : ""}><span>{d}</span></li>)}</ol>
          </div>
        </div>
        <div className="bd-count">
          <Trophy aria-hidden="true" />
          <strong>{num(earned)}<span>/{num(BADGE_DEFS.length)}</span></strong>
          <small>{rtl ? "شارة مفتوحة" : "badges unlocked"}</small>
        </div>
      </div>
      <p className="mo-cheer is-page"><Sparkles aria-hidden="true" />{tx(cheer)}</p>

      <MotivationHub />

      {GROUPS.map((g) => (
        <section key={g.key} className="bd-group">
          <header><h2>{tx(g.title)}</h2><p>{tx(g.lead)}</p></header>
          <ul className="bd-grid">
            {BADGE_DEFS.filter((b) => b.group === g.key).map((b) => {
              const t = tierOf(b), tiers = b.tiers ?? [], goal = tiers.find((x) => P(b) < x);
              return (
                <li key={b.key}>
                  <button type="button" className={`bd-card${t ? " is-earned" : ""}${b.manual ? " is-medal" : ""}`} onClick={() => setOpen(b)}>
                    <span className="bd-art">
                      <img src={badgeArt(b.key)} alt="" loading="lazy" width={120} height={120} />
                      {!t && <i className="bd-lock"><Lock aria-hidden="true" /></i>}
                    </span>
                    <strong>{tx(b.name)}</strong>
                    {tiers.length > 1 && <span className="bd-pips" aria-label={rtl ? `المستوى ${t} من ${tiers.length}` : `Tier ${t} of ${tiers.length}`}>{tiers.map((_, i) => <Star key={i} className={i < t ? "is-on" : ""} aria-hidden="true" />)}</span>}
                    <small>{tx(b.line)}</small>
                    {b.manual ? <em className="bd-tag">{rtl ? "يُمنح تقديرًا" : "Awarded"}</em>
                      : goal ? <span className="bd-prog"><span className="bd-bar"><i style={{ width: `${Math.min(100, (P(b) / goal) * 100)}%` }} /></span><span>{num(P(b))}/{num(goal)}</span></span>
                      : <em className="bd-tag is-done">{rtl ? "مكتملة" : "Complete"}</em>}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <div className="m-grid-2 bd-info">
        <Card title={<><Sparkles aria-hidden="true" />{rtl ? "كيف تجمع النقاط" : "How to earn points"}</>}>
          <ul className="bd-points">{POINTS.map((p) => <li key={p.label.en}><span>{tx(p.label)}{p.note && <small>{tx(p.note)}</small>}</span><b>{p.pts || (rtl ? "حسب الشارة" : "per badge")}</b></li>)}</ul>
        </Card>
        <Card title={<><Trophy aria-hidden="true" />{rtl ? "المستويات" : "Levels"}</>}>
          <ol className="bd-levels">{LEVELS.map((l, i) => <li key={l.min} className={i === li ? "is-now" : i < li ? "is-past" : ""}><i>{i + 1}</i><strong>{tx(l.name)}</strong><span>{num(l.min)} {rtl ? "نقطة" : "pts"}</span></li>)}</ol>
        </Card>
      </div>

      <Card className="bd-rules" title={<><ShieldCheck aria-hidden="true" />{rtl ? "قواعد عادلة" : "Fair play"}</>}>
        <ul>{RULES.map((r) => <li key={r.title.en}><strong>{tx(r.title)}</strong><span>{tx(r.text)}</span></li>)}</ul>
      </Card>

      {open && (
        <div className="bd-modal" role="dialog" aria-modal="true" aria-label={tx(open.name)} onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className="bd-sheet">
            <button type="button" className="bd-x" onClick={() => setOpen(null)} aria-label={rtl ? "إغلاق" : "Close"}><X /></button>
            <img src={badgeArt(open.key)} alt="" width={160} height={160} className={tierOf(open) ? "" : "is-locked"} />
            <h3>{tx(open.name)}</h3>
            <p className="bd-line">{tx(open.line)}</p>
            <div className="bd-how"><small>{rtl ? "كيف تحصل عليها" : "How to earn it"}</small><p>{tx(open.how)}</p></div>
            {open.manual ? <p className="bd-tag">+{num(open.points[0])} {rtl ? "نقطة عند المنح" : "points when awarded"}</p> : (
              <ol className="bd-tiers">{(open.tiers ?? [1]).map((t, i) => (
                <li key={t} className={P(open) >= t ? "is-on" : ""}>
                  <span>{(open.tiers ?? []).length > 1 ? (rtl ? `المستوى ${num(i + 1)}` : `Tier ${i + 1}`) : (rtl ? "مرة واحدة" : "One time")}</span>
                  <strong>{(open.tiers ?? []).length > 1 ? `${num(t)} ${tx(open.unit!)}` : "✓"}</strong>
                  <em>+{num(open.points[i])}</em>
                </li>
              ))}</ol>
            )}
            {tierOf(open) > 0 && <button type="button" className="m-btn is-primary bd-share" onClick={() => { setCele({ b: open, t: tierOf(open) }); setOpen(null); }}><Sparkles aria-hidden="true" />{rtl ? "احتفل وشارك إنجازك" : "Celebrate & share"}</button>}
          </div>
        </div>
      )}
      {cele && <Celebrate badge={cele.b} tier={cele.t} onClose={closeCele} />}
    </>
  );
}
