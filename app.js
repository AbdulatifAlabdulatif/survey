/* Survey app. Loaded by index.html as app.js?v=<build>; markup is built here so
   that index.html never needs to change. */
document.getElementById("root").innerHTML =
  '<div id="shell">' +
    '<header class="top"><div class="top-inner">' +
      '<span class="brand">دراسة عن استخدام الخدمات الرقمية والتعامل مع البيانات الشخصية</span>' +
      '<span class="step" id="step"></span></div>' +
      '<div class="track" aria-hidden="true"><div id="bar"></div></div></header>' +
    '<div id="stage"><div id="fit"><div class="page" id="app"></div></div></div>' +
    '<div class="navbar" id="navbar"></div>' +
  '</div>';

/* ================= إعدادات يعدّلها الباحث ================= */
const CONFIG = {
  ENDPOINT: "https://script.google.com/macros/s/AKfycbyGitJqMs1SCzuOgYJruwO75luaHKXWhmUeCh9IGAXciwgfToPHXuRu8qL2w3KLIlyWlw/exec",   // رابط Web app من Google Apps Script
  RESEARCHER: "د. عبداللطيف بن عبدالرحمن العبداللطيف، جامعة القصيم",
  EMAIL: "ab.alabdulatif@qu.edu.sa",
  VERSION: "1.0"
};
/* ========================================================== */

const AG5 = ["لا أوافق بشدة","لا أوافق","محايد","أوافق","أوافق بشدة"];
const AG7 = ["لا أوافق بشدة","لا أوافق","لا أوافق إلى حد ما","محايد","أوافق إلى حد ما","أوافق","أوافق بشدة"];
const SC  = ["سأوافق بالتأكيد","سأوافق على الأرجح","لست متأكداً","سأرفض على الأرجح","سأرفض بالتأكيد"];
const FR  = ["أبداً","نادراً","أحياناً","غالباً","دائماً"];
const TF  = [["T","صحيحة"],["F","خاطئة"],["DK","لا أعرف"]];
const num = labels => labels.map((l,i) => [String(i+1), l]);

/* Each page: {title, desc, items:[{id, text, opts:[[value,label]], type:'radio'|'select', vertical}]} */
const scenarios = [
  {id:"S_M", scenario:true, text:"تسجّل في تطبيق جديد لتوصيل الطعام لتطلب وجبة. قبل إكمال التسجيل تظهر رسالة: «هل توافق على استخدام رقم جوالك وبريدك الإلكتروني لإرسال عروض ترويجية تناسبك؟» رفضك لا يؤثر على طلبك. ما مدى احتمال رفضك؟", opts:num(SC), row:true},
  {id:"S_H", scenario:true, text:"تحجز موعداً عند طبيب عبر تطبيق. قبل تأكيد الحجز تظهر رسالة: «هل تسمح للتطبيق بالاطلاع على قائمة أمراضك المزمنة وأدويتك لتقديم توصيات صحية تناسبك؟» الحجز لا يحتاج هذه البيانات، ورفضك لا يؤثر عليه. ما مدى احتمال رفضك؟", opts:num(SC), row:true},
  {id:"S_E", scenario:true, text:"تُكمل عملية شراء من متجر إلكتروني. عند صفحة الدفع تظهر رسالة: «هل تسمح للمتجر بحفظ سجل تصفحك ومشترياتك لعرض منتجات تناسبك؟» رفضك لا يؤثر على عملية الشراء. ما مدى احتمال رفضك؟", opts:num(SC), row:true}
];
// Random scenario order per participant (Fisher–Yates), recorded in the data.
for (let i = scenarios.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [scenarios[i], scenarios[j]] = [scenarios[j], scenarios[i]];
}
const SCEN_ORDER = scenarios.map(s => s.id.slice(2)).join("-");

const PAGES = [
  {title:"معلومات عامة", items:[
    {id:"D1", text:"الفئة العمرية", opts:[["1","من 18 إلى 24 سنة"],["2","من 25 إلى 34 سنة"],["3","من 35 إلى 44 سنة"],["4","45 سنة فأكثر"]]},
    {id:"D2", text:"الجنس", opts:[["1","ذكر"],["2","أنثى"]]},
    {id:"D3", text:"أعلى مؤهل تعليمي", opts:[["1","ثانوي فأقل"],["2","دبلوم"],["3","بكالوريوس"],["4","دراسات عليا"]]},
    {id:"D4", text:"منطقة الإقامة", type:"select", opts:[["1","الرياض"],["2","مكة المكرمة"],["3","المدينة المنورة"],["4","القصيم"],["5","المنطقة الشرقية"],["6","عسير"],["7","تبوك"],["8","حائل"],["9","الحدود الشمالية"],["10","جازان"],["11","نجران"],["12","الباحة"],["13","الجوف"]]},
    {id:"D5", text:"متوسط استخدامك اليومي للإنترنت", opts:[["1","أقل من ساعتين"],["2","من 2 إلى 4 ساعات"],["3","من 4 إلى 6 ساعات"],["4","أكثر من 6 ساعات"]]}
  ]},
  {title:"استخدامك للخدمات الرقمية", desc:"إلى أي مدى توافق على كل عبارة من العبارات التالية؟", items:[
    {id:"B_M", text:"عندما يطلب تطبيق أو متجر رقمي إذناً لإرسال عروض ترويجية، أرفض عادةً.", opts:num(AG5), row:true},
    {id:"B_H", text:"قبل استخدام تطبيق صحي (مواعيد، لياقة، أدوية)، أراجع ما البيانات التي يطلبها وأرفض غير الضروري.", opts:num(AG5), row:true},
    {id:"B_E", text:"عند التسوق الإلكتروني، أتحقق من سياسة الخصوصية أو موثوقية المتجر قبل إدخال بياناتي.", opts:num(AG5), row:true}
  ]},
  {title:"مواقف افتراضية", desc:"تخيّل أنك في كل موقف من المواقف التالية، واختر ما ستفعله على الأرجح.", items: scenarios},
  {title:"آراؤك حول بياناتك", desc:"إلى أي مدى توافق على كل عبارة من العبارات التالية؟", items:[
    {id:"C_M1", text:"يقلقني استخدام جهات تجارية لرقم جوالي أو بريدي الإلكتروني في التسويق دون إذن واضح مني.", opts:num(AG5), row:true},
    {id:"C_M2", text:"يقلقني أن تطلب التطبيقات بيانات تواصلي لأغراض تسويقية لا علاقة لها بالخدمة التي أستخدمها.", opts:num(AG5), row:true},
    {id:"C_H1", text:"يقلقني جمع التطبيقات لبيانات عن صحتي أكثر مما تحتاجه الخدمة فعلياً.", opts:num(AG5), row:true},
    {id:"C_H2", text:"يقلقني أن تُستخدم معلوماتي الصحية لأغراض غير تقديم الخدمة الطبية التي طلبتها.", opts:num(AG5), row:true},
    {id:"C_E1", text:"يقلقني أن تحتفظ المتاجر الإلكترونية بسجل تصفحي ومشترياتي لاستخدامه في عرض منتجات عليّ.", opts:num(AG5), row:true},
    {id:"C_E2", text:"يقلقني احتفاظ المتاجر الإلكترونية ببياناتي بعد انتهاء حاجتها إليها.", opts:num(AG5), row:true}
  ]},
  {title:"الخصوصية على الإنترنت", desc:"إلى أي مدى توافق على كل عبارة من العبارات التالية؟", items:[
    {id:"G1", text:"خصوصية المستهلك على الإنترنت هي في حقيقتها مسألة حق المستهلك في ممارسة التحكم والاستقلالية في القرارات المتعلقة بكيفية جمع معلوماته واستخدامها ومشاركتها.", opts:num(AG7), row:true},
    {id:"G2", text:"يقع تحكّم المستهلك في معلوماته الشخصية في صميم خصوصيته.", opts:num(AG7), row:true},
    {id:"G3", text:"ينبغي للشركات التي تطلب المعلومات عبر الإنترنت أن تُفصح عن طريقة جمع البيانات ومعالجتها واستخدامها.", opts:num(AG7), row:true},
    {id:"G4", text:"ينبغي أن تتضمن سياسة الخصوصية الجيدة للمستهلك على الإنترنت إفصاحاً واضحاً وبارزاً.", opts:num(AG7), row:true},
    {id:"AC1", text:"هذه العبارة لضمان جودة البيانات: يُرجى اختيار «أوافق بشدة».", opts:num(AG7), row:true},
    {id:"G5", text:"أتحفّظ عادةً على أن تطلب مني الشركات عبر الإنترنت معلومات شخصية.", opts:num(AG7), row:true},
    {id:"G6", text:"عندما تطلب مني الشركات عبر الإنترنت معلومات شخصية، أفكر أحياناً مرتين قبل تقديمها.", opts:num(AG7), row:true},
    {id:"G7", text:"أتحفّظ على تقديم معلوماتي الشخصية لهذا العدد الكبير من الشركات عبر الإنترنت.", opts:num(AG7), row:true},
    {id:"G8", text:"يقلقني أن الشركات عبر الإنترنت تجمع عني معلومات شخصية أكثر من اللازم.", opts:num(AG7), row:true}
  ]},
  {title:"طلبات الموافقة", desc:"خلال الأشهر الستة الماضية، كم مرة واجهت ما يلي؟", items:[
    {id:"F_M", text:"تطلب مني التطبيقات أو المتاجر الموافقة على استقبال رسائل أو عروض ترويجية.", opts:num(FR), row:true},
    {id:"F_H", text:"تطلب مني التطبيقات الصحية أو تطبيقات المواعيد الطبية الموافقة على الوصول إلى بياناتي الصحية.", opts:num(FR), row:true},
    {id:"F_E", text:"تطلب مني المتاجر الإلكترونية الموافقة على حفظ بياناتي أو على ملفات تعريف الارتباط (الكوكيز).", opts:num(FR), row:true}
  ]},
  {title:"نظام حماية البيانات الشخصية", desc:"إلى أي مدى توافق على كل عبارة من العبارات التالية؟", items:[
    {id:"K1", text:"أعلم بوجود نظام سعودي لحماية البيانات الشخصية.", opts:num(AG5), row:true},
    {id:"K2", text:"أعرف الجهة الحكومية التي يمكنني تقديم شكوى إليها إذا أُسيء استخدام بياناتي.", opts:num(AG5), row:true},
    {id:"K3", text:"أعرف حقوقي النظامية تجاه الجهات التي تجمع بياناتي الشخصية.", opts:num(AG5), row:true}
  ]},
  {title:"ما تعرفه عن النظام", desc:"حدّد ما إذا كانت كل عبارة صحيحة أم خاطئة وفق نظام حماية البيانات الشخصية في المملكة. إذا لم تكن متأكداً، اختر «لا أعرف» ولا تخمّن.", items:[
    {id:"K4",  text:"يحق لي سحب موافقتي على معالجة بياناتي في أي وقت.", opts:TF, row:true},
    {id:"K5",  text:"يجوز للجهة الاحتفاظ ببياناتي الشخصية بعد انتهاء الغرض من جمعها دون أي قيد.", opts:TF, row:true},
    {id:"K6",  text:"يحق لي أن أطلب من الجهة نسخة من بياناتي الشخصية التي تحتفظ بها.", opts:TF, row:true},
    {id:"K7",  text:"يحق للشركات نقل بياناتي إلى خارج المملكة بحرية دون أي شروط.", opts:TF, row:true},
    {id:"K8",  text:"يجب أن تُبلغني الجهة بالغرض من جمع بياناتي عند جمعها أو قبله.", opts:TF, row:true},
    {id:"K9",  text:"يجوز استخدام بياناتي الصحية لأغراض تسويقية إذا وافقت على ذلك.", opts:TF, row:true},
    {id:"K10", text:"يمكنني تقديم شكوى إلى الجهة المختصة إذا خالفت جهةٌ النظام في التعامل مع بياناتي.", opts:TF, row:true},
    {id:"K11", text:"يكفي أن تعالج الجهة تسرّب بياناتي داخلياً دون إبلاغ الجهة المختصة.", opts:TF, row:true}
  ]}
];

const answers = {};
let page = -1;           // -1 = welcome/consent
const startedAt = Date.now();
const app = document.getElementById("app");
const bar = document.getElementById("bar");
const stepEl = document.getElementById("step");

function el(tag, attrs = {}, text) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text != null) e.textContent = text;
  return e;
}

function alreadySubmitted() {
  try { return localStorage.getItem("pp_survey_done") === "1"; } catch (e) { return false; }
}

function renderWelcome(step) {
  bar.style.width = "0%";
  setTheme(null);
  stepEl.textContent = "";
  app.replaceChildren();
  const showInfo = DESKTOP || step !== 2;
  const showConsent = DESKTOP || step === 2;
  if (showInfo) {
    const c = el("div", {class:"sheet"});
    c.append(el("h1", {}, "دراسة عن استخدام الخدمات الرقمية والتعامل مع البيانات الشخصية"));
    c.append(el("p", {}, "مرحباً بك."));
    c.append(el("p", {}, "تهدف هذه الدراسة إلى فهم العلاقة بين قلق الأفراد على خصوصية البيانات الشخصية في الخدمات الرقمية، والسلوك في حمايتها، ومدى المعرفة بنظام حماية البيانات الشخصية في المملكة العربية السعودية. يجري الدراسة " + CONFIG.RESEARCHER + "."));
    const contact = el("p", {class:"contact"}, "للاستفسار: ");
    contact.append(el("a", {href:"mailto:" + CONFIG.EMAIL, dir:"ltr"}, CONFIG.EMAIL));
    c.append(contact);
    app.append(c);
  }
  if (!showConsent) {
    const next = el("button", {class:"primary", type:"button"}, "التالي");
    next.addEventListener("click", () => renderWelcome(2));
    setNav([next]);
    return refresh();
  }
  const g = el("div", {class:"sheet"});
  g.append(el("h2", {}, "الموافقة على المشاركة"));
  g.append(question({id:"consent", text:"هل توافق على المشاركة في هذه الدراسة؟", opts:[["1","أوافق"],["0","لا أوافق"]]}));
  g.append(question({id:"age18", text:"هل عمرك 18 سنة فأكثر؟", opts:[["1","نعم"],["0","لا"]]}));
  const err = el("p", {class:"err", role:"alert"});
  g.append(err);
  app.append(g);
  const start = el("button", {class:"primary", type:"button"}, "ابدأ");
  start.addEventListener("click", () => {
    const missing = ["consent","age18"].filter(k => !answers[k]);
    markMissing(g, missing);
    if (missing.length) { err.textContent = "يُرجى الإجابة عن السؤالين للمتابعة."; return fitToScreen(); }
    if (answers.consent !== "1" || answers.age18 !== "1") return renderEnd(false);
    const begin = () => {
      if (COMPACT && !SCREENS.length) { setFrameHeight(); SCREENS = packScreens(); }
      page = 0; renderPage();
    };
    (document.fonts && document.fonts.ready) ? document.fonts.ready.then(begin, begin) : begin();
  });
  const buttons = [];
  if (!DESKTOP) {
    const back = el("button", {class:"secondary", type:"button"}, "السابق");
    back.addEventListener("click", () => renderWelcome(1));
    buttons.push(back);
  }
  buttons.push(start);
  setNav(buttons);
  refresh();
}

function question(q, onAnswer) {
  const box = el("div", {class:"q", "data-q":q.id});
  const lblId = "lbl_" + q.id;
  if (q.scenario) {
    const a = q.text.indexOf("«"), b = q.text.indexOf("»");
    const tail = q.text.slice(b + 1).trim();
    const lastStop = tail.lastIndexOf(".");
    box.append(el("p", {class:"scenario-context"}, q.text.slice(0, a).trim()));
    const d = el("div", {class:"notice", role:"note"});
    const head = el("div", {class:"notice-head"});
    head.append(el("span", {class:"notice-icon", "aria-hidden":"true"}),
                el("span", {class:"notice-app"}, q.id === "S_E" ? "رسالة من المتجر" : "رسالة من التطبيق"),
                el("span", {class:"notice-time"}, "الآن"));
    d.append(head, el("p", {class:"notice-text"}, q.text.slice(a + 1, b).trim()));
    box.append(d);
    if (lastStop > -1) box.append(el("p", {class:"scenario-note"}, tail.slice(0, lastStop + 1).trim()));
    box.append(el("p", {class:"qtext", id:lblId}, lastStop > -1 ? tail.slice(lastStop + 1).trim() : tail));
  } else {
    box.append(el("p", {class:"qtext", id:lblId}, q.text));
  }
  const done = () => { box.classList.remove("missing"); if (onAnswer) onAnswer(); };
  if (q.type === "select") {
    const s = el("select", {"aria-labelledby":lblId});
    s.append(el("option", {value:""}, "اختر المنطقة"));
    q.opts.forEach(([v, t]) => s.append(el("option", {value:v}, t)));
    if (answers[q.id]) s.value = answers[q.id];
    s.addEventListener("change", () => { answers[q.id] = s.value || undefined; done(); });
    box.append(s);
  } else {
    const mrow = COMPACT && q.row && !q.scenario && q.opts.length <= 5;
    const cls = "opts" + (q.row ? " row" : "") + (mrow ? " mrow" : "") + (!q.row && !q.vertical && q.opts.length <= 4 ? " short" : "");
    const opts = el("div", {class:cls, role:"radiogroup", "aria-labelledby":lblId});
    q.opts.forEach(([v, t]) => {
      const lab = el("label");
      const inp = el("input", {type:"radio", name:q.id, value:v});
      if (answers[q.id] === v) inp.checked = true;
      inp.addEventListener("change", () => { answers[q.id] = v; done(); });
      lab.append(inp, el("span", {}, t));
      opts.append(lab);
    });
    box.append(opts);
  }
  return box;
}

function markMissing(container, ids) {
  container.querySelectorAll(".q").forEach(b => b.classList.toggle("missing", ids.includes(b.dataset.q)));
}

// Layout by device type. A device counts as a computer only if it has a
// mouse or trackpad (hover + fine pointer) AND a window at least 900px wide.
// Computers: one section per screen, with rating scales shown as a matrix.
// Phones and tablets: as many questions of a section as fit on the screen at
// full size (scenarios always alone), advancing automatically once all are
// answered. Five-point and true/false answers sit in one row.
const DESKTOP = window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)").matches;
const COMPACT = !DESKTOP;
let SCREENS = COMPACT
  ? []   // built by packScreens() once the participant starts
  : PAGES.flatMap((p, sec) => {
      if (p.items.some(it => it.scenario))   // scenarios: one per screen
        return p.items.map(it => ({sec, title: p.title, desc: p.desc, items: [it]}));
      const MAX_ROWS = 6;                     // long matrices are split evenly
      const parts = Math.ceil(p.items.length / MAX_ROWS);
      const size = Math.ceil(p.items.length / parts);
      const out = [];
      for (let i = 0; i < p.items.length; i += size) out.push({sec, title: p.title, desc: p.desc, items: p.items.slice(i, i + size)});
      return out;
    });

function sameScale(items) {
  if (items.length < 2 || items.some(q => q.type === "select" || q.scenario)) return false;
  const key = JSON.stringify(items[0].opts);
  return items.every(q => JSON.stringify(q.opts) === key);
}

function matrix(items, onAnswer) {
  const wrap = el("div", {class:"matrix-wrap"});
  const table = el("table", {class:"matrix"});
  const thead = el("thead"); const hr = el("tr");
  hr.append(el("th", {class:"stmt-h", scope:"col"}, ""));
  items[0].opts.forEach(([, label]) => hr.append(el("th", {scope:"col"}, label)));
  thead.append(hr); table.append(thead);
  const tbody = el("tbody");
  items.forEach(q => {
    const tr = el("tr", {class:"q", "data-q":q.id});
    tr.append(el("th", {class:"stmt qtext", scope:"row", id:"lbl_" + q.id}, q.text));
    q.opts.forEach(([v, label]) => {
      const td = el("td");
      const lab = el("label", {class:"cell"});
      const inp = el("input", {type:"radio", name:q.id, value:v, "aria-label": label});
      inp.setAttribute("aria-describedby", "lbl_" + q.id);
      if (answers[q.id] === v) inp.checked = true;
      inp.addEventListener("change", () => { answers[q.id] = v; tr.classList.remove("missing"); onAnswer(); });
      lab.append(inp); td.append(lab); tr.append(td);
    });
    tbody.append(tr);
  });
  table.append(tbody); wrap.append(table);
  return wrap;
}

// Each section has its own colour, taken in turn from the Platforms Code
// palettes: SA green, lavender, gold, blue. Buttons and selected answers stay
// SA green throughout.
const THEMES = ["green", "lavender", "gold", "blue"];
function setTheme(sec) { shell.dataset.theme = sec == null ? "green" : THEMES[sec % THEMES.length]; }

// One screen's content; used both to draw a screen and to measure it.
function buildSheet(p, onAnswer, withHint) {
  const single = p.items.length === 1;
  const c = el("div", {class:"sheet" + (single ? " single" : "")});
  c.append(el("h2", {class:"section-title"}, p.title));
  if (p.desc) c.append(el("p", {class:"desc"}, p.desc));
  if (DESKTOP && sameScale(p.items)) c.append(matrix(p.items, onAnswer));
  else p.items.forEach(q => c.append(question(q, onAnswer)));
  if (withHint) {
    if (single) {
      const qt = c.querySelector(".qtext");
      if (qt) qt.after(el("p", {class:"auto-hint"}, "اختر إجابة وستنتقل تلقائياً إلى السؤال التالي"));
    } else {
      c.append(el("p", {class:"auto-hint"}, "أجب عن الأسئلة وستنتقل تلقائياً إلى الصفحة التالية"));
    }
  }
  return c;
}

// Phones: fill each screen with the questions of one section, in order, while
// they fit the visible height at 92% size or larger (as in the approved mock-up).
const PACK_MIN_SCALE = 0.92;
function packScreens() {
  const out = [];
  const fits = scr => {
    app.replaceChildren(buildSheet(scr, null, true));
    applyScale(1);
    return fitBox.offsetHeight * PACK_MIN_SCALE <= stage.clientHeight;
  };
  PAGES.forEach((p, sec) => {
    const make = items => ({sec, title: p.title, desc: p.desc, items});
    if (p.items.some(it => it.scenario)) { p.items.forEach(it => out.push(make([it]))); return; }
    let cur = [];
    p.items.forEach(it => {
      if (cur.length && !fits(make(cur.concat([it])))) { out.push(make(cur)); cur = [it]; }
      else cur.push(it);
    });
    if (cur.length) out.push(make(cur));
  });
  app.replaceChildren();
  return out;
}

function renderPage() {
  const p = SCREENS[page];
  setTheme(p.sec);
  const thisPage = page;
  const single = p.items.length === 1;
  bar.style.width = Math.round((page / SCREENS.length) * 100) + "%";
  stepEl.textContent = "الصفحة " + (page + 1) + " من " + SCREENS.length;
  app.replaceChildren();
  const err = el("p", {class:"err", role:"alert"});
  const last = page === SCREENS.length - 1;
  let c;
  const goNext = () => {
    const missing = p.items.map(q => q.id).filter(id => !answers[id]);
    markMissing(c, missing);
    if (missing.length) {
      err.textContent = single ? "يُرجى اختيار إجابة للمتابعة." : "يُرجى الإجابة عن جميع الأسئلة في هذه الصفحة.";
      return fitToScreen();
    }
    err.textContent = "";
    if (last) return submit(next, err);
    page += 1; renderPage();
  };
  const onAnswer = () => {
    if (!p.items.every(q => answers[q.id])) return;
    err.textContent = "";
    if (COMPACT && !last) setTimeout(() => { if (page === thisPage) goNext(); }, 280);
  };
  c = buildSheet(p, onAnswer, COMPACT && !last);
  c.append(err);
  const back = el("button", {class:"secondary", type:"button"}, "السابق");
  back.addEventListener("click", () => { page -= 1; page < 0 ? renderWelcome(2) : renderPage(); });
  const next = el("button", {class:"primary", type:"button"}, last ? "إرسال" : "التالي");
  next.addEventListener("click", goNext);
  setNav([back, next]);
  app.append(c);
  refresh();
}

// Buttons live in the bar pinned to the bottom of the screen.
const navbar = document.getElementById("navbar");
function setNav(buttons) {
  navbar.replaceChildren();
  if (!buttons.length) return;
  const inner = el("div", {class:"navbar-inner"});
  buttons.forEach(b => inner.append(b));
  navbar.append(inner);
}

// No scrolling, on any browser: the frame is set to the exact visible height
// (window.innerHeight, which excludes the browser's own bars), and when a
// screen's content is taller than the space above the buttons, the content is
// scaled down evenly until it fits. The page itself is fixed and cannot scroll.
const shell = document.getElementById("shell");
const stage = document.getElementById("stage");
const fitBox = document.getElementById("fit");
function setFrameHeight() {
  shell.style.setProperty("--app-h", window.innerHeight + "px");
}
function applyScale(s) {
  fitBox.style.width = s < 1 ? (100 / s) + "%" : "";
  fitBox.style.transform = s < 1 ? "scale(" + s + ")" : "";
}
function fitToScreen() {
  setFrameHeight();
  applyScale(1);
  const avail = stage.clientHeight;
  if (!avail || fitBox.offsetHeight <= avail) return;
  let lo = 0.2, hi = 1;
  for (let i = 0; i < 12; i++) {
    const mid = (lo + hi) / 2;
    applyScale(mid);
    if (fitBox.offsetHeight * mid <= avail) lo = mid; else hi = mid;
  }
  applyScale(Math.floor(lo * 1000) / 1000);
}
function refresh() { fitToScreen(); requestAnimationFrame(fitToScreen); }
let fitTimer;
const refit = () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitToScreen, 100); };
window.addEventListener("resize", refit);
window.addEventListener("orientationchange", refit);
if (window.visualViewport) window.visualViewport.addEventListener("resize", refit);
if (document.fonts) {
  if (document.fonts.ready) document.fonts.ready.then(fitToScreen);
  if (document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", fitToScreen);
}
window.addEventListener("load", fitToScreen);
// Keep the page pinned at the top even if a browser tries to scroll it.
window.addEventListener("scroll", () => { if (window.scrollY) window.scrollTo(0, 0); });

function uuid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(b, x => x.toString(16).padStart(2, "0")).join("");
}

// Sending: first by JSONP (a GET whose reply calls back into the page, so the
// save is confirmed), then by POST with a readable reply. Success is shown only
// when the server confirms the row was saved. The same response_id is reused on
// retries, and the server ignores repeats, so a retry cannot duplicate a row.
let pending = null;

function sendJsonp(body, timeoutMs) {
  return new Promise((resolve, reject) => {
    const cb = "ppcb_" + Math.random().toString(36).slice(2);
    const s = document.createElement("script");
    const timer = setTimeout(() => { cleanup(); reject(new Error("timeout")); }, timeoutMs);
    function cleanup() { clearTimeout(timer); try { delete window[cb]; } catch (e) { window[cb] = undefined; } s.remove(); }
    window[cb] = data => { cleanup(); resolve(data); };
    s.onerror = () => { cleanup(); reject(new Error("load")); };
    s.src = CONFIG.ENDPOINT + "?cb=" + cb + "&d=" + encodeURIComponent(body);
    document.head.appendChild(s);
  });
}

async function sendPost(body) {
  const r = await fetch(CONFIG.ENDPOINT, {method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body, redirect:"follow"});
  return r.json();
}

async function submit(btn, err) {
  btn.disabled = true; btn.textContent = "جارٍ الإرسال…";
  if (!pending) {
    pending = Object.assign({
      response_id: uuid(),
      version: CONFIG.VERSION + (COMPACT ? "-m" : "-d"),
      duration_sec: Math.round((Date.now() - startedAt) / 1000),
      scenario_order: SCEN_ORDER
    }, answers);
  } else {
    Object.assign(pending, answers);   // keep the same response_id
  }
  const body = JSON.stringify(pending);
  let result = null, reason = "";
  try { result = await sendJsonp(body, 15000); } catch (e) { reason = "j-" + e.message; }
  if (!(result && result.ok)) {
    try { result = await sendPost(body); } catch (e) { reason += " p-" + (e.name || "error"); }
  }
  if (result && result.ok) {
    try { localStorage.setItem("pp_survey_done", "1"); } catch (e) {}
    renderEnd(true);
  } else {
    if (result && result.error) reason += " s-" + result.error;
    btn.disabled = false; btn.textContent = "إرسال";
    err.textContent = "تعذّر حفظ الإجابات. تحقّق من اتصالك بالإنترنت ثم اضغط «إرسال» مرة أخرى. (رمز: " + reason.trim() + ")";
    fitToScreen();
  }
}

function renderEnd(completed) {
  setTheme(null);
  bar.style.width = completed ? "100%" : "0%";
  stepEl.textContent = "";
  app.replaceChildren();
  const c = el("div", {class:"sheet center"});
  if (completed) {
    c.append(el("h2", {}, "شكراً لمشاركتك"));
  } else {
    c.append(el("h2", {}, "شكراً لوقتك"));
    c.append(el("p", {}, "هذه الدراسة مخصّصة للبالغين (18 سنة فأكثر) الموافقين على المشاركة. لم تُسجَّل أي إجابة."));
  }
  app.append(c);
  setNav([]);
  refresh();
}

if (alreadySubmitted()) {
  app.replaceChildren();
  const c = el("div", {class:"sheet center"});
  c.append(el("h2", {}, "تم استلام مشاركتك"));
  c.append(el("p", {}, "شكراً لك. سُجّلت مشاركة سابقة من هذا المتصفح."));
  app.append(c);
  setNav([]);
  refresh();
} else {
  renderWelcome(1);
}
