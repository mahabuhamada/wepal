// Sample data for the members area. Everything here is illustrative (no real people or accounts);
// it lets the interface run without a server until it is connected to the platform API.
import { L, type T } from "../content";

export type Track = "research" | "initiative" | "digital";
export type Stage = "idea" | "active" | "review" | "done";

export const ME = {
  id: "me",
  name: L("ليان أحمد", "Layan Ahmad"),
  initials: L("ل", "L"),
  avatar: 2,
  city: L("رام الله", "Ramallah"),
  role: L("عضو المنصة", "Platform member"),
  bio: L(
    "مهتمة بالحوار المجتمعي وصناعة المحتوى الذي يقرّب الشأن العام من الناس.",
    "Interested in community dialogue and content that brings public affairs closer to people.",
  ),
  joined: L("انضمت في آذار 2026", "Joined March 2026"),
  points: 340,
  interests: [L("الحوار", "Dialogue"), L("الشأن العام", "Public affairs"), L("محتوى رقمي", "Digital content")],
};

export const TRACKS: Record<Track, T> = {
  research: L("بحثي", "Research"),
  initiative: L("مبادرات", "Initiatives"),
  digital: L("محتوى رقمي", "Digital content"),
};

export const STAGES: Record<Stage, T> = {
  idea: L("فكرة", "Idea"),
  active: L("قيد العمل", "In progress"),
  review: L("مراجعة", "In review"),
  done: L("منجزة", "Done"),
};

export type Member = { id: string; name: T; initials: T; city: T; track: Track; bio: T; groups: string[]; tone: number; avatar?: number };
export const MEMBERS: Member[] = [
  { id: "m1", avatar: 3, name: L("أحمد خليل", "Ahmad Khalil"), initials: L("أ", "A"), city: L("نابلس", "Nablus"), track: "research", bio: L("يدرس تجارب المصالحة المحلية.", "Studies local reconciliation experiences."), groups: ["g1", "g3"], tone: 1 },
  { id: "m2", avatar: 5, name: L("سارة يوسف", "Sara Yousef"), initials: L("س", "S"), city: L("غزة", "Gaza"), track: "digital", bio: L("تصنع فيديوهات قصيرة عن الشأن العام.", "Makes short videos on public affairs."), groups: ["g2"], tone: 2 },
  { id: "m3", avatar: 8, name: L("محمد عودة", "Mohammad Odeh"), initials: L("م", "M"), city: L("الخليل", "Hebron"), track: "initiative", bio: L("ينسّق جلسات حوار في الجامعات.", "Coordinates dialogue sessions at universities."), groups: ["g1", "g4"], tone: 3 },
  { id: "m4", avatar: 7, name: L("نور حمدان", "Noor Hamdan"), initials: L("ن", "N"), city: L("جنين", "Jenin"), track: "research", bio: L("مهتمة بمشاركة الشباب في الانتخابات المحلية.", "Focused on youth participation in local elections."), groups: ["g3"], tone: 4 },
  { id: "m5", avatar: 4, name: L("يزن سلامة", "Yazan Salameh"), initials: L("ي", "Y"), city: L("بيت لحم", "Bethlehem"), track: "digital", bio: L("مصمم ورسام إنفوغرافيك.", "Designer and infographic illustrator."), groups: ["g2", "g4"], tone: 5 },
  { id: "m6", avatar: 9, name: L("رهف ناصر", "Rahaf Nasser"), initials: L("ر", "R"), city: L("طولكرم", "Tulkarm"), track: "initiative", bio: L("تعمل على مبادرة مكتبات الأحياء.", "Works on a neighbourhood libraries initiative."), groups: ["g1"], tone: 6 },
  { id: "m7", avatar: 6, name: L("عمر بركات", "Omar Barakat"), initials: L("ع", "O"), city: L("رام الله", "Ramallah"), track: "research", bio: L("يكتب أوراق سياسات قصيرة.", "Writes short policy papers."), groups: ["g3", "g4"], tone: 1 },
  { id: "m8", avatar: 1, name: L("هبة عيسى", "Heba Issa"), initials: L("ه", "H"), city: L("أريحا", "Jericho"), track: "initiative", bio: L("تيسّر لقاءات مجتمعية.", "Facilitates community meetings."), groups: ["g2"], tone: 2 },
];
export const memberById = (id: string) => MEMBERS.find((m) => m.id === id);

export type Group = { id: string; name: T; about: T; kind: T; members: number; joined: boolean; posts: Post[] };
export type SeedComment = { author: string; text: T; time: T };
export type Post = { id: string; author: string; text: T; time: T; replies: number; reacts?: number; img?: string; kind?: "post" | "question"; comments?: SeedComment[]; extra?: { poll?: string[]; pollEn?: string[]; card?: string; event?: { title: string; date: string; place: string }; feeling?: string; visibility?: "all" | "group"; comments?: "all" | "group" | "off"; achievement?: { kind: "badge" | "recap"; key?: string; tier?: number } } };
/** Posts shared with the whole community rather than one group. */
export const PUBLIC_GROUP: Group = { id: "all", name: L("المجتمع كله", "Whole community"), about: L("", ""), kind: L("عام", "Public"), members: 1384, joined: true, posts: [] };
export const GROUPS: Group[] = [
  {
    id: "g1", name: L("حوار الضفة الشمالية", "Northern West Bank dialogue"), kind: L("منطقة", "Region"), members: 86, joined: true,
    about: L("مساحة لأعضاء نابلس وجنين وطولكرم لتنسيق جلسات الحوار المحلية.", "A space for members in Nablus, Jenin and Tulkarm to coordinate local dialogue sessions."),
    posts: [
      { id: "p-event", author: "m4", text: L("لقاء مفتوح لأعضاء الشمال: نراجع ما أنجزناه ونخطط للشهر القادم.", "Open meetup for northern members: reviewing what we did and planning next month."), time: L("قبل 40 دقيقة", "40 min ago"), replies: 3, reacts: 12,
        extra: { event: { title: "لقاء أعضاء الشمال", date: "2026-12-06T17:00", place: "نابلس · مركز يافا الثقافي" } } },
      { id: "p1", author: "m1", text: L("أرفقت ملخص جلسة الأمس عن الثقة بين الأجيال. ما الذي فاتني؟", "I attached the summary of yesterday's session on trust between generations. What did I miss?"), time: L("قبل ساعتين", "2 hours ago"), replies: 6, reacts: 14, img: "/images/facilitators.webp", kind: "question",
        comments: [
          { author: "m6", text: L("نقطة الاستماع قبل الرد كانت الأهم برأيي.", "Listening before replying was the key point for me."), time: L("قبل ساعة", "1 hour ago") },
          { author: "m3", text: L("سأضيف ملاحظاتي من جلسة الخليل.", "I'll add my notes from the Hebron session."), time: L("قبل 40 د", "40 min ago") },
        ] },
      { id: "p2", author: "m6", text: L("نبحث عن مكان لجلسة الشهر القادم في طولكرم، أي اقتراحات؟", "Looking for a venue for next month's session in Tulkarm, any ideas?"), time: L("أمس", "Yesterday"), replies: 3, reacts: 5 },
    ],
  },
  {
    id: "g2", name: L("صنّاع المحتوى", "Content makers"), kind: L("مسار", "Track"), members: 124, joined: true,
    about: L("نتبادل الأفكار والأدوات لصناعة محتوى رقمي واضح ومسؤول.", "Sharing ideas and tools for clear, responsible digital content."),
    posts: [
      { id: "p-poll", author: "m6", text: L("نجهّز الحلقة القادمة من «اقرأ الخبر». أي صيغة تفضّلون؟", "We're preparing the next “Read the news” episode. Which format do you prefer?"), time: L("قبل ساعة", "1 hour ago"), replies: 5, reacts: 18,
        extra: { poll: ["فيديو قصير", "بودكاست", "إنفوغرافيك", "مقال مصوّر"], pollEn: ["Short video", "Podcast", "Infographic", "Illustrated article"] } },
      { id: "p-card", author: "m8", text: L("الحوار لا يعني أن نتفق، بل أن نفهم بعضنا.", "Dialogue doesn't mean agreeing; it means understanding each other."), time: L("قبل 3 ساعات", "3 hours ago"), replies: 2, reacts: 31,
        extra: { card: "tatreez", feeling: "inspired" } },
      { id: "p3", author: "m2", text: L("مسودة فيديو «كيف نقرأ الخبر؟» جاهزة للتعليق.", "Draft video \"How do we read the news?\" is ready for feedback."), time: L("قبل 3 ساعات", "3 hours ago"), replies: 9, reacts: 23, img: "/images/library.webp",
        comments: [{ author: "m5", text: L("الإيقاع ممتاز، فقط اختصري المقدمة قليلًا.", "Great pace, just trim the intro a little."), time: L("قبل ساعتين", "2 hours ago") }] },
      { id: "p4", author: "m5", text: L("شاركت قالب إنفوغرافيك جديدًا.", "Shared a new infographic template."), time: L("قبل يومين", "2 days ago"), replies: 4, reacts: 11 },
    ],
  },
  {
    id: "g3", name: L("باحثو الشأن العام", "Public affairs researchers"), kind: L("مسار", "Track"), members: 58, joined: false,
    about: L("قراءات ومراجعات لأوراق السياسات والدراسات.", "Reading and reviewing policy papers and studies."),
    posts: [{ id: "p5", author: "m7", text: L("من يراجع معي ورقة المشاركة المحلية قبل الخميس؟", "Who can review the local participation paper with me before Thursday?"), time: L("اليوم", "Today"), replies: 2 }],
  },
  {
    id: "g4", name: L("حوار الجامعات", "Campus dialogue"), kind: L("مبادرة", "Initiative"), members: 41, joined: false,
    about: L("تنسيق جلسات حوار طلابية في خمس جامعات.", "Coordinating student dialogue sessions across five universities."),
    posts: [{ id: "p6", author: "m3", text: L("جدول جلسات الفصل الثاني منشور في الملفات.", "Second-semester session schedule is in the files."), time: L("قبل 4 أيام", "4 days ago"), replies: 5 }],
  },
];
export const groupById = (id: string) => GROUPS.find((g) => g.id === id);

export type Task = { id: string; title: T; due: T; done: boolean; owner: string };
export type Workspace = { id: string; title: T; summary: T; track: Track; stage: Stage; progress: number; due: T; team: string[]; mine: boolean; tasks: Task[]; updates: { who: string; text: T; time: T }[] };
export const WORKSPACES: Workspace[] = [
  {
    id: "w1", title: L("خريطة مساحات الحوار المحلية", "Map of local dialogue spaces"), track: "research", stage: "active", progress: 62, due: L("30 تشرين الثاني", "30 November"), team: ["me", "m1", "m4"], mine: true,
    summary: L("نوثّق الأماكن التي يلتقي فيها الناس للنقاش العام، ونقارن ما ينجح فيها.", "Documenting where people meet for public discussion and comparing what works."),
    tasks: [
      { id: "t1", title: L("مقابلة منسّقي نابلس", "Interview Nablus coordinators"), due: L("الأحد", "Sunday"), done: true, owner: "m1" },
      { id: "t2", title: L("تفريغ مقابلات جنين", "Transcribe Jenin interviews"), due: L("الثلاثاء", "Tuesday"), done: false, owner: "me" },
      { id: "t3", title: L("مسودة الفصل الأول", "Draft chapter one"), due: L("25 تشرين الثاني", "25 November"), done: false, owner: "m4" },
    ],
    updates: [
      { who: "m1", text: L("رفع ثلاث مقابلات جديدة.", "Uploaded three new interviews."), time: L("اليوم", "Today") },
      { who: "m4", text: L("أضافت إطارًا للمقارنة.", "Added a comparison framework."), time: L("أمس", "Yesterday") },
    ],
  },
  {
    id: "w2", title: L("سلسلة «اقرأ الخبر»", "\"Read the news\" series"), track: "digital", stage: "review", progress: 85, due: L("5 كانون الأول", "5 December"), team: ["me", "m2", "m5"], mine: true,
    summary: L("خمسة فيديوهات قصيرة تعلّم كيف نتحقق من الخبر ونقرأ سياقه.", "Five short videos on checking a story and reading its context."),
    tasks: [
      { id: "t4", title: L("مراجعة نص الحلقة الثالثة", "Review episode three script"), due: L("اليوم", "Today"), done: false, owner: "me" },
      { id: "t5", title: L("تصميم الغلاف", "Design the cover"), due: L("الخميس", "Thursday"), done: true, owner: "m5" },
    ],
    updates: [{ who: "m2", text: L("الحلقة الثالثة جاهزة للمراجعة.", "Episode three is ready for review."), time: L("قبل ساعة", "1 hour ago") }],
  },
  {
    id: "w3", title: L("مكتبات الأحياء", "Neighbourhood libraries"), track: "initiative", stage: "active", progress: 40, due: L("كانون الثاني", "January"), team: ["m6", "m8"], mine: false,
    summary: L("زوايا قراءة صغيرة في ثلاثة أحياء، يديرها متطوعون من المنطقة.", "Small reading corners in three neighbourhoods, run by local volunteers."),
    tasks: [{ id: "t6", title: L("حصر الكتب المتبرع بها", "Count donated books"), due: L("الأسبوع القادم", "Next week"), done: false, owner: "m6" }],
    updates: [{ who: "m8", text: L("وافقت بلدية أريحا على الزاوية الأولى.", "Jericho municipality approved the first corner."), time: L("قبل 3 أيام", "3 days ago") }],
  },
  {
    id: "w4", title: L("ورقة: الشباب والمجالس المحلية", "Paper: youth and local councils"), track: "research", stage: "idea", progress: 10, due: L("شباط", "February"), team: ["m7", "m4"], mine: false,
    summary: L("ورقة سياسات قصيرة عن تمثيل الشباب في المجالس المحلية.", "A short policy paper on youth representation in local councils."),
    tasks: [], updates: [],
  },
  {
    id: "w5", title: L("دليل تيسير الجلسات", "Session facilitation guide"), track: "initiative", stage: "done", progress: 100, due: L("أُنجز في تشرين الأول", "Finished in October"), team: ["me", "m3"], mine: true,
    summary: L("دليل عملي من 24 صفحة لتيسير النقاش العام.", "A 24-page practical guide to facilitating public discussion."),
    tasks: [], updates: [],
  },
];
export const workspaceById = (id: string) => WORKSPACES.find((w) => w.id === id);

export type Notice = { id: string; kind: "reply" | "task" | "decision" | "info"; text: T; where: T; time: T; href: string; unread: boolean };
export const NOTICES: Notice[] = [
  { id: "n1", kind: "task", text: L("مهمة «مراجعة نص الحلقة الثالثة» مستحقة اليوم", "Task \"Review episode three script\" is due today"), where: L("سلسلة «اقرأ الخبر»", "\"Read the news\" series"), time: L("قبل ساعة", "1 hour ago"), href: "/projects/w2", unread: true },
  { id: "n2", kind: "reply", text: L("ردّ أحمد خليل على منشورك", "Ahmad Khalil replied to your post"), where: L("حوار الضفة الشمالية", "Northern West Bank dialogue"), time: L("قبل ساعتين", "2 hours ago"), href: "/community/g1", unread: true },
  { id: "n3", kind: "decision", text: L("استشارة «أولويات الشأن العام» تحتاج مشاركتك", "Consultation \"Public affairs priorities\" needs your input"), where: L("المشاورات", "Consultations"), time: L("اليوم", "Today"), href: "/consultations", unread: true },
  { id: "n4", kind: "info", text: L("نُشرت نتائج استبيان «الثقة في مصادر الأخبار»", "Results published for \"Trust in news sources\""), where: L("الاستبيانات", "Surveys"), time: L("أمس", "Yesterday"), href: "/surveys", unread: false },
  { id: "n5", kind: "info", text: L("انضمت هبة عيسى إلى صنّاع المحتوى", "Heba Issa joined Content makers"), where: L("المجتمع", "Community"), time: L("قبل يومين", "2 days ago"), href: "/community/g2", unread: false },
];

export type Consultation = { id: string; title: T; question: T; status: "open" | "past"; participants: number; target: number; ends: T; statements: { text: T; agree: number; disagree: number }[] };
export const CONSULTATIONS: Consultation[] = [
  {
    id: "c1", status: "open", title: L("أولويات الشأن العام 2027", "Public affairs priorities 2027"), question: L("ما القضايا التي يجب أن تتصدّر نقاشنا العام هذا العام؟", "Which issues should lead our public discussion this year?"),
    participants: 214, target: 400, ends: L("تنتهي بعد 6 أيام", "Ends in 6 days"),
    statements: [
      { text: L("البطالة بين الخريجين أولوية لا تحتمل التأجيل.", "Graduate unemployment cannot wait."), agree: 81, disagree: 9 },
      { text: L("المجالس المحلية يجب أن تخصص مقاعد للشباب.", "Local councils should reserve seats for youth."), agree: 64, disagree: 22 },
      { text: L("الإعلام المحلي يحتاج قواعد تحقق مشتركة.", "Local media needs shared verification rules."), agree: 58, disagree: 15 },
    ],
  },
  { id: "c2", status: "past", title: L("الحوار بين الأجيال", "Dialogue between generations"), question: L("كيف نبني الثقة بين الأجيال في النقاش العام؟", "How do we build trust between generations?"), participants: 356, target: 350, ends: L("انتهت في أيلول", "Ended in September"), statements: [] },
  { id: "c3", status: "past", title: L("المساحات العامة الآمنة", "Safe public spaces"), question: L("ما الذي يجعل المساحة العامة آمنة للنقاش؟", "What makes a public space safe for discussion?"), participants: 289, target: 300, ends: L("انتهت في تموز", "Ended in July"), statements: [] },
];

export type Survey = { id: string; title: T; about: T; questions: number; minutes: number; responses: number; target: number; status: "open" | "done"; answered: boolean };
export const SURVEYS: Survey[] = [
  { id: "s1", title: L("كيف تتابع الأخبار؟", "How do you follow the news?"), about: L("عاداتك في متابعة الأخبار ومصادرك المفضلة.", "Your news habits and favourite sources."), questions: 8, minutes: 4, responses: 312, target: 500, status: "open", answered: false },
  { id: "s2", title: L("المشاركة في الانتخابات المحلية", "Taking part in local elections"), about: L("ما الذي يشجعك على المشاركة أو يمنعك منها.", "What encourages or stops your participation."), questions: 12, minutes: 6, responses: 188, target: 400, status: "open", answered: true },
  { id: "s3", title: L("الثقة في مصادر الأخبار", "Trust in news sources"), about: L("قراءة في ثقة الأعضاء بالمصادر المختلفة.", "How members trust different sources."), questions: 10, minutes: 5, responses: 420, target: 400, status: "done", answered: true },
];

export type Thread = { id: string; with: string; last: T; time: T; unread: number; messages: { from: "me" | string; text: T; time: T }[] };
export const THREADS: Thread[] = [
  {
    id: "th1", with: "m2", last: L("تمام، أرسل لي الملاحظات قبل المساء", "Great, send me notes before the evening"), time: L("10:42", "10:42"), unread: 2,
    messages: [
      { from: "m2", text: L("مرحبًا ليان، هل اطلعتِ على نص الحلقة الثالثة؟", "Hi Layan, did you see the episode three script?"), time: L("10:30", "10:30") },
      { from: "me", text: L("أهلًا سارة، نعم. عندي ملاحظتان على المقدمة.", "Hi Sara, yes. I have two notes on the intro."), time: L("10:38", "10:38") },
      { from: "m2", text: L("تمام، أرسل لي الملاحظات قبل المساء", "Great, send me notes before the evening"), time: L("10:42", "10:42") },
    ],
  },
  {
    id: "th2", with: "m1", last: L("رفعت المقابلات على المساحة", "I uploaded the interviews to the workspace"), time: L("أمس", "Yesterday"), unread: 0,
    messages: [{ from: "m1", text: L("رفعت المقابلات على المساحة", "I uploaded the interviews to the workspace"), time: L("أمس", "Yesterday") }],
  },
  {
    id: "th3", with: "m3", last: L("شكرًا على الدليل، كان مفيدًا جدًا", "Thanks for the guide, very useful"), time: L("الإثنين", "Monday"), unread: 0,
    messages: [{ from: "m3", text: L("شكرًا على الدليل، كان مفيدًا جدًا", "Thanks for the guide, very useful"), time: L("الإثنين", "Monday") }],
  },
];

export const BADGES = [
  { id: "b1", title: L("أول مساهمة", "First contribution"), earned: true },
  { id: "b2", title: L("ميسّر حوار", "Dialogue facilitator"), earned: true },
  { id: "b3", title: L("مشارك في 3 استشارات", "3 consultations"), earned: true },
  { id: "b4", title: L("كاتب محتوى", "Content writer"), earned: false },
  { id: "b5", title: L("قائد مساحة عمل", "Workspace lead"), earned: false },
];

export const ASK_SUGGESTIONS = [
  L("ما تجارب المصالحة التي درستها المنصة؟", "Which reconciliation experiences has the platform studied?"),
  L("كيف أيسّر جلسة حوار في حيّي؟", "How do I facilitate a dialogue session in my neighbourhood?"),
  L("أين أجد أوراق السياسات عن الشباب؟", "Where can I find policy papers on youth?"),
];

/** Every seeded post with its group, newest first as listed. */
export const FEED = GROUPS.flatMap((g) => g.posts.map((p) => ({ ...p, group: g })));

export const UPCOMING = [
  { id: "u1", day: "22", month: L("نوفمبر", "Nov"), title: L("جلسة حوار: الثقة بين الأجيال", "Dialogue session: trust between generations"), where: L("حوار الضفة الشمالية", "Northern West Bank dialogue"), href: "/community/g1" },
  { id: "u2", day: "25", month: L("نوفمبر", "Nov"), title: L("تسليم مسودة الفصل الأول", "Chapter one draft due"), where: L("خريطة مساحات الحوار", "Dialogue spaces map"), href: "/projects/w1" },
  { id: "u3", day: "30", month: L("نوفمبر", "Nov"), title: L("إغلاق استشارة الأولويات", "Priorities consultation closes"), where: L("المشاورات", "Consultations"), href: "/consultations" },
];

export const PLATFORM_NEWS = [
  { id: "pn1", kind: L("استبيان مفتوح", "Open survey"), title: L("كيف تتابع الأخبار؟", "How do you follow the news?"), date: L("اليوم", "Today"), href: "/surveys" },
  { id: "pn2", kind: L("خبر", "News"), title: L("انطلاق دورة الحوار الجديدة في خمس جامعات", "New dialogue cycle launches at five universities"), date: L("قبل 3 أيام", "3 days ago"), href: "/news" },
  { id: "pn3", kind: L("مكتبة", "Library"), title: L("دليل تيسير الجلسات متاح للتحميل", "Session facilitation guide now available"), date: L("الأسبوع الماضي", "Last week"), href: "/library" },
];

/** Members shown as online in the demo. */
export const ONLINE = new Set(["m2", "m3", "m5"]);

/** Canned replies for the messages demo, per conversation. */
export const AUTO_REPLY: Record<string, T> = {
  th1: L("وصلت، شكرًا! سأراجعها الآن 🙏", "Got it, thanks! Reviewing now 🙏"),
  th2: L("ممتاز، أخبرني إن احتجت شيئًا.", "Great, let me know if you need anything."),
  th3: L("بكل سرور 😊", "My pleasure 😊"),
};

/* ════════ Conversations & files ════════ */

export type Attachment = { name: string; size: number; type: string; preview?: string };
export type SeedMessage = { from: string; text: T; time: T; day?: T; attachments?: Attachment[] };

/** Group chat seed for each workspace I'm in (the team talks here). */
export const ROOM_SEED: Record<string, { unread: number; messages: SeedMessage[] }> = {
  w1: {
    unread: 3,
    messages: [
      { from: "m4", day: L("أمس", "Yesterday"), text: L("صباح الخير يا فريق! رفعت إطار المقارنة في الملفات.", "Morning team! I uploaded the comparison framework to Files."), time: L("09:12", "09:12"), attachments: [{ name: "إطار-المقارنة.pdf", size: 412000, type: "application/pdf" }] },
      { from: "me", text: L("رائع، سأبدأ بتفريغ مقابلات جنين اليوم.", "Great, I'll start transcribing the Jenin interviews today."), time: L("09:20", "09:20") },
      { from: "m1", day: L("اليوم", "Today"), text: L("رفعت ثلاث مقابلات جديدة من نابلس 🎙️", "I uploaded three new interviews from Nablus 🎙️"), time: L("10:05", "10:05"), attachments: [{ name: "مقابلات-نابلس.zip", size: 18400000, type: "application/zip" }] },
      { from: "m1", text: L("وهذه صورة من جلسة الأمس للتوثيق.", "And a photo from yesterday's session for the record."), time: L("10:06", "10:06"), attachments: [{ name: "جلسة-نابلس.webp", size: 96000, type: "image/webp", preview: "/images/nablus.webp" }] },
      { from: "m4", text: L("هل نلتقي الخميس لمراجعة الفصل الأول؟", "Shall we meet Thursday to review chapter one?"), time: L("10:30", "10:30") },
    ],
  },
  w2: {
    unread: 1,
    messages: [
      { from: "m5", day: L("أمس", "Yesterday"), text: L("الغلاف جاهز، رأيكم؟", "Cover is ready, thoughts?"), time: L("16:40", "16:40"), attachments: [{ name: "غلاف-اقرأ-الخبر.webp", size: 120000, type: "image/webp", preview: "/images/library.webp" }] },
      { from: "me", text: L("جميل جدًا 👏", "Looks great 👏"), time: L("16:52", "16:52") },
      { from: "m2", day: L("اليوم", "Today"), text: L("نص الحلقة الثالثة جاهز للمراجعة، أرجو الملاحظات قبل المساء.", "Episode three script is ready for review, notes before evening please."), time: L("11:15", "11:15"), attachments: [{ name: "الحلقة-3-نص.docx", size: 38000, type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }] },
    ],
  },
  w5: { unread: 0, messages: [{ from: "m3", day: L("الشهر الماضي", "Last month"), text: L("نُشر الدليل في المكتبة 🎉 شكرًا للجميع.", "The guide is live in the Library 🎉 Thanks everyone."), time: L("14:00", "14:00") }] },
};

/** Files shared in each workspace, besides attachments posted in its chat. */
export const WS_FILES: Record<string, (Attachment & { by: string; when: T })[]> = {
  w1: [
    { name: "خطة-البحث.pdf", size: 820000, type: "application/pdf", by: "me", when: L("قبل أسبوعين", "2 weeks ago") },
    { name: "دليل-المقابلة.docx", size: 54000, type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", by: "m1", when: L("قبل 10 أيام", "10 days ago") },
  ],
  w2: [{ name: "جدول-الحلقات.xlsx", size: 22000, type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", by: "m2", when: L("قبل أسبوع", "1 week ago") }],
};

export const fmtSize = (b: number) => (b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`);

/** Group moderation: who moderates each group, and its house rules. */
export const GROUP_META: Record<string, { mods: string[]; rules: T[] }> = {
  g1: { mods: ["me", "m6"], rules: [L("ناقش الفكرة لا الشخص.", "Discuss ideas, not people."), L("اذكر مصدرك حين تنقل معلومة.", "Cite your source when sharing information."), L("لا محتوى حزبي أو تحريضي.", "No partisan or inciting content.")] },
  g2: { mods: ["m2"], rules: [L("شارك مسوداتك لتحصل على ملاحظات بنّاءة.", "Share drafts to get constructive feedback."), L("احترم حقوق الصور والموسيقى.", "Respect image and music rights."), L("الملاحظة تكون على العمل لا على صاحبه.", "Feedback is about the work, not the person.")] },
  g3: { mods: ["m7"], rules: [L("أرفق رابط الدراسة أو الورقة.", "Attach the study or paper link."), L("فرّق بين الرأي والمعلومة.", "Separate opinion from fact.")] },
  g4: { mods: ["m3"], rules: [L("التزم بمواعيد الجلسات المعلنة.", "Keep to the announced session times."), L("مساحة آمنة لكل الطلاب.", "A safe space for every student.")] },
};

/** Interests offered in the welcome steps. */
export const INTERESTS = [L("الحوار", "Dialogue"), L("الشأن العام", "Public affairs"), L("الانتخابات المحلية", "Local elections"), L("الإعلام والتحقق", "Media & verification"), L("الثقافة والمعرفة", "Culture & knowledge"), L("المبادرات المجتمعية", "Community initiatives"), L("البحث وأوراق السياسات", "Research & policy"), L("المحتوى الرقمي", "Digital content")];
