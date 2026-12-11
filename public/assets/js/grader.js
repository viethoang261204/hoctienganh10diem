/* ==========================================================
   BỘ CHẤM OFFLINE theo khung VSTEP (thang 10)
   - Trắc nghiệm: điểm /10 + phân tích theo dạng câu hỏi.
   - Viết: 4 tiêu chí VSTEP (Task fulfilment, Organisation, Vocabulary, Grammar).
   - Nói: 5 tiêu chí VSTEP (Grammar, Vocabulary, Pronunciation, Fluency, Discourse).
   Đây là bộ chấm dựa trên quy tắc – chạy không cần mạng. Có thể bật thêm chấm AI (Claude).
   ========================================================== */
window.Grader = (function () {

  const round05 = (x) => Math.round(x * 2) / 2;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ---------- VSTEP band ---------- */
  function band(score) {
    if (score >= 8.5) return { code: "C1", text: "C1 (VSTEP bậc 5)" };
    if (score >= 6) return { code: "B2", text: "B2 (VSTEP bậc 4)" };
    if (score >= 4) return { code: "B1", text: "B1 (VSTEP bậc 3)" };
    return { code: "<B1", text: "Dưới B1 – chưa đạt bậc 3" };
  }

  function verdict(score) {
    if (score >= 9) return "Xuất sắc – nắm chắc kiến thức, sẵn sàng cho câu hỏi mức B2.";
    if (score >= 8) return "Giỏi – chỉ còn vài lỗi nhỏ, ôn lại các câu sai là đủ.";
    if (score >= 6.5) return "Khá – đạt yêu cầu B1 vững, cần luyện thêm dạng câu còn yếu.";
    if (score >= 5) return "Trung bình – đạt mức B1 tối thiểu, cần ôn lại chiến lược và từ khóa.";
    if (score >= 4) return "Yếu – sát ngưỡng B1, nên làm lại sau khi ôn phần Kiến thức.";
    return "Chưa đạt – cần ôn lại kiến thức nền của Unit rồi làm lại bài.";
  }

  /* ---------- Trắc nghiệm ---------- */
  const TYPE_TIPS = {
    "Detail": "Đọc câu hỏi trước, gạch chân từ khóa (tên, nơi chốn, thời gian) rồi chờ đúng đoạn đó trong bài.",
    "Detail (NOT)": "Với câu NOT: đánh dấu ✓ cho 3 phương án CÓ trong bài, phương án còn lại là đáp án.",
    "Detail (number)": "Ghi ngay mọi con số nghe được kèm danh từ đi cùng – bài thường đưa 2–3 con số gây nhiễu.",
    "Detail (date)": "Bài hay nhắc 2 mốc thời gian: phân biệt mốc 'phát minh' và mốc 'được mua/được dùng'.",
    "Paraphrase": "Đáp án đúng thường DIỄN ĐẠT LẠI ý trong bài (raincoat → something to wear in the rain), không lặp lại y nguyên.",
    "Inference": "Không có câu trả lời trực tiếp: tìm bằng chứng gián tiếp, loại phương án có từ tuyệt đối (always, only, never).",
    "Reason": "Nghe/đọc các từ nối lý do: because, so, that's why, the problem is… và chú ý thông tin ĐÚNG nhưng KHÔNG phải lý do.",
    "Main idea": "Đọc câu đầu + câu cuối đoạn; loại phương án quá hẹp (chỉ 1 chi tiết) hoặc quá rộng.",
    "Main point": "Mỗi ý chính thường được báo trước bằng từ nối (The problem is…, Research also shows…).",
    "Vocabulary": "Đặt từng phương án vào chỗ từ cần đoán và đọc lại câu trước/sau để kiểm tra nghĩa.",
    "Reference": "Đại từ (it, them, who) thường thay cho danh từ gần nhất phía trước có cùng số ít/số nhiều.",
    "Heading": "Tìm câu chủ đề (thường đầu hoặc cuối đoạn: 'His advice: …'); cẩn thận tiêu đề ngược nghĩa.",
    "Sentence insertion": "Đọc câu NGAY SAU chỗ trống – câu cần điền phải nối ý với câu đó.",
    "Purpose": "Hỏi 'Why does the writer/speaker mention…' → tìm ý mà ví dụ đó minh họa, không phải nội dung ví dụ.",
    "Opinion": "Phân biệt ý kiến của người nói với ý kiến của nhân vật khác được nhắc tới.",
    "Attitude": "Nghe hết câu: 'I didn't like it – I absolutely loved it!' là tích cực; 'yes and no' = mixed feelings.",
    "Application": "Áp lời khuyên trong bài vào tình huống mới – đối chiếu từng nhân vật với từng lời khuyên.",
    "Topic": "Chủ đề thường được nói sau 'But today…' – thông tin trước đó là bẫy.",
    "Grammar": "Xem dấu hiệu: thời gian (last week, since), cấu trúc (if…, don't mind + V-ing), nghĩa (mustn't vs don't have to).",
    "Movement": "Ôn lại nhóm giới từ chuyển động: past, towards, over, into, through, across.",
    "Number": "Viết số ngay khi nghe; chú ý cách đọc giờ (five forty-five = 5.45).",
    "default": "Xem lại phần giải thích của các câu sai và ôn mục Kiến thức của Unit tương ứng."
  };

  function gradeMCQ(ex, answers) {
    // answers: { "p-q": value }
    let total = 0, correct = 0, unanswered = 0;
    const byType = {}, byPart = [], wrong = [];
    ex.parts.forEach((part, pi) => {
      let pc = 0, pt = 0;
      part.questions.forEach((q, qi) => {
        if (q.a === -1) return; // chưa có đáp án
        const key = pi + "-" + qi;
        const ans = answers[key];
        const ok = isCorrect(q, ans);
        const tp = q.type || (q.t === "gap" ? "Gap-fill" : "Question");
        byType[tp] = byType[tp] || { c: 0, t: 0 };
        byType[tp].t++; pt++; total++;
        if (ans === undefined || ans === "") unanswered++;
        if (ok) { correct++; pc++; byType[tp].c++; }
        else wrong.push({ no: (part.startNo || 1) + qi, type: tp });
      });
      byPart.push({ title: part.title || ("Part " + (pi + 1)), c: pc, t: pt });
    });
    const score = total ? round05(correct / total * 10) : 0;
    const weak = Object.entries(byType).filter(([, v]) => v.t && v.c / v.t < 0.7).sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t);
    const strong = Object.entries(byType).filter(([, v]) => v.t >= 2 && v.c === v.t).map(([k]) => k);
    const tips = weak.slice(0, 3).map(([k]) => ({ type: k, tip: TYPE_TIPS[k] || TYPE_TIPS.default }));
    return { score, correct, total, unanswered, byType, byPart, wrong, weak, strong, tips, band: band(score), verdict: verdict(score) };
  }

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;:"“”]/g, " ").replace(/…|\.\.\./g, " … ").replace(/\s+/g, " ").trim();
  }
  function isCorrect(q, ans) {
    if (q.t === "gap") {
      if (ans == null) return false;
      const a = norm(ans).replace(/ … /g, " ").replace(/\s+/g, " ");
      return q.a.some((x) => norm(x).replace(/ … /g, " ").replace(/\s+/g, " ") === a);
    }
    return Number(ans) === q.a;
  }

  /* ---------- Text helpers ---------- */
  const LINKERS = ["first", "firstly", "first of all", "second", "secondly", "third", "thirdly", "finally", "also", "besides", "moreover", "what's more", "in addition", "however", "but", "although", "because", "so", "therefore", "for example", "for instance", "then", "after that", "anyway", "as for", "on the other hand", "in conclusion", "to sum up", "instead", "also", "another reason"];
  const COMPLEX = ["because", "if", "when", "which", "who", "that", "so that", "although", "while", "until", "before", "after", "since", "unless", "whether"];

  function words(t) { return (t.toLowerCase().match(/[a-zà-ỹđ']+(?:-[a-z]+)*/gi) || []); }
  function sentences(t) { return t.split(/(?<=[.!?])\s+|\n+/).map((s) => s.trim()).filter((s) => s.length > 1); }
  function countRe(t, re) { const m = t.match(new RegExp(re, "gi")); return m ? m.length : 0; }
  function distinctHits(t, list) {
    const low = " " + t.toLowerCase().replace(/[’]/g, "'") + " ";
    return list.filter((w) => new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(low));
  }

  /* Lỗi ngữ pháp/từ vựng phổ biến của SV Việt Nam ở trình độ B1 (theo ghi chú trong slide) */
  const ERRORS = [
    { re: /\bmust to \w+/gi, fix: (m) => m.replace(/must to/i, "must"), why: "must + V nguyên mẫu (không có to)." },
    { re: /\b(enjoy|enjoys|enjoyed|don't mind|doesn't mind|can't stand|finish|finished|feel like|avoid|keep|spend time) to (\w+)/gi, fix: (m, a, b) => a + " " + ing(b), why: "Sau enjoy / don't mind / can't stand / finish / feel like dùng V-ing." },
    { re: /\blook(?:ing)? forward to (see|meet|hear|go|visit|seeing you soon\b(?!x))\b/gi, fix: (m, v) => m.replace(v, ing(v)), why: "look forward to + V-ing." },
    { re: /\b(want|wants|decide|decided|plan|planned|hope|promise|need|would like|'d like) (go|study|visit|meet|work|buy|play|see|travel|learn|take)\b/gi, fix: (m, a, b) => a + " to " + b, why: "Động từ này cần to + V (want to, decide to, would like to…)." },
    { re: /\b(did|didn't|did not)( (i|you|he|she|we|they))? used to\b/gi, fix: (m) => m.replace(/used to/i, "use to"), why: "Sau did / didn't dùng 'use to' (không -d)." },
    { re: /\bif (i|you|he|she|we|they|it) will\b/gi, fix: (m) => m.replace(/ will/i, ""), why: "Không dùng will ngay sau if (câu điều kiện)." },
    { re: /\bsince (\d+|two|three|four|five|six|ten|many|a few) (years|months|weeks|days|hours)\b/gi, fix: (m) => m.replace(/^since/i, "for"), why: "for + khoảng thời gian; since + mốc thời gian." },
    { re: /\bi (am|'m) agree\b/gi, fix: () => "I agree", why: "agree là động từ: I agree (không có am)." },
    { re: /(?<!\b(does|did|do|can|could|will|would|should|might|must|may|to|let|make|help|doesn't|didn't|can't|won't)\s)\b(he|she|it) (have|do|go|like|want|need|make|live|work|play|study)\b/gi, fix: (m, x, p, v) => p + " " + third(v), why: "Chủ ngữ ngôi 3 số ít ở hiện tại đơn: động từ thêm -s/-es (he has, she goes)." },
    { re: /\b(doesn't|don't|didn't) (has|likes|wants|goes|does|needs|lives|works)\b/gi, fix: (m, a, b) => a + " " + base(b), why: "Sau don't/doesn't/didn't dùng V nguyên mẫu." },
    { re: /\b(turn|pick|look|throw|put|take|give|write|try) (on|off|up|down|away|out) (it|them|him|her)\b/gi, fix: (m, v, p, o) => v + " " + o + " " + p, why: "Phrasal verb + đại từ: đại từ đứng GIỮA (turn it off, look it up)." },
    { re: /\bmore (better|easier|cheaper|bigger|faster|worse|happier)\b/gi, fix: (m, a) => a, why: "Không dùng more với so sánh hơn đã có -er/better." },
    { re: /\bvery (like|enjoy|love|want)\b/gi, fix: (m, a) => "really " + a, why: "Dùng really + động từ (I really like), không dùng very." },
    { re: /\b(is|are|was|were) (invent|make|design|produce|discover|build|write|sell|give|use|grow|wear)\b/gi, fix: (m, a, b) => a + " " + v3(b), why: "Câu bị động: be + V3 (was invented, are made)." },
    { re: /\b(peoples|informations|advices|homeworks|furnitures|equipments|luggages|knowledges)\b/gi, fix: (m) => m.replace(/s$/i, ""), why: "Danh từ không đếm được / đã là số nhiều – không thêm -s." },
    { re: /\bexplain me\b/gi, fix: () => "explain to me", why: "explain something TO somebody." },
    { re: /\bdiscuss about\b/gi, fix: () => "discuss", why: "discuss không đi với about." },
    { re: /\bmarried with\b/gi, fix: () => "married to", why: "get married to somebody." },
    { re: /\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b/gi, fix: (m) => m.replace(/^in/i, "on"), why: "on + thứ trong tuần." },
    { re: /\b(a) (apple|hour|idea|interesting|old|english|email|exam|important|amazing|excellent|easy|art|online|other|honest)\b/gi, fix: (m, a, b) => "an " + b, why: "an trước âm nguyên âm." },
    { re: /\bmights\b|\bmight to\b/gi, fix: (m) => m.replace(/mights/i, "might").replace(/might to/i, "might"), why: "might + V nguyên mẫu, không chia, không có to." },
    { re: /\bfor (study|learn|buy|meet|visit|see|get)\b/gi, fix: (m, v) => "to " + v, why: "Chỉ mục đích dùng to + V (go to the UK to study), không dùng for + V." },
    { re: /\b(?:i is|(?:we|you|they) (?:is|was))\b/gi, fix: (m) => m.replace(/^i is/i, "I am").replace(/ is$/i, " are").replace(/ was$/i, " were"), why: "Chia be theo chủ ngữ (I am; we/you/they are/were)." },
    { re: /\b(\w{3,}) \1\b/gi, fix: (m, a) => a, why: "Lặp từ." }
  ];
  function ing(v) {
    v = v.toLowerCase();
    if (/ie$/.test(v)) return v.slice(0, -2) + "ying";
    if (/[^aeiou]e$/.test(v) && v !== "see") return v.slice(0, -1) + "ing";
    if (/^(get|run|swim|stop|sit|shop|put|plan|travel)$/.test(v)) return v + v.slice(-1) + "ing";
    return v + "ing";
  }
  function third(v) { v = v.toLowerCase(); if (v === "have") return "has"; if (/(o|s|sh|ch|x)$/.test(v)) return v + "es"; if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ies"; return v + "s"; }
  function base(v) { v = v.toLowerCase(); if (v === "has") return "have"; if (v === "goes") return "go"; if (v === "does") return "do"; if (/ies$/.test(v)) return v.slice(0, -3) + "y"; return v.replace(/s$/, ""); }
  function v3(v) { return ({ make: "made", build: "built", write: "written", sell: "sold", give: "given", grow: "grown", wear: "worn" })[v.toLowerCase()] || (v.toLowerCase().endsWith("e") ? v + "d" : v + "ed"); }

  function findErrors(text, opts) {
    const out = [];
    const seen = new Set();
    ERRORS.forEach((r) => {
      text.replace(r.re, function () {
        const args = Array.from(arguments);
        const m = args[0];
        const idx = args[args.length - 2];
        if (/^(that that|had had|very very)$/i.test(m)) return m;
        const key = r.why + "|" + m.toLowerCase();
        if (seen.has(key)) return m;
        seen.add(key);
        let fixed;
        try { fixed = r.fix.apply(null, args.slice(0, -2)); } catch (e) { fixed = ""; }
        const s = Math.max(0, text.lastIndexOf(" ", Math.max(0, idx - 25)));
        const e = Math.min(text.length, idx + m.length + 25);
        out.push({ original: m, corrected: fixed, explanation: r.why, context: "…" + text.slice(s, e).replace(/\s+/g, " ").trim() + "…" });
        return m;
      });
    });
    if (!opts || !opts.speech) {
      // Viết hoa
      const lowerI = text.match(/(^|\s)i(\s|'m|'ve|'d|'ll)/g);
      if (lowerI) out.push({ original: "i", corrected: "I", explanation: "Đại từ I luôn viết hoa.", context: "(" + lowerI.length + " lần)" });
      const lowStart = text.match(/[.!?]\s+[a-z]\w*/g);
      if (lowStart) out.push({ original: lowStart[0].trim(), corrected: lowStart[0].trim().replace(/[a-z]/, (c) => c.toUpperCase()), explanation: "Viết hoa chữ cái đầu câu.", context: "(" + lowStart.length + " chỗ)" });
    }
    return out;
  }

  /* ---------- VIẾT ---------- */
  const GREET_RE = /^\s*(hi|hello|dear|hey)\b[^\n]*\n?/i;
  const CLOSE_RE = /\n\s*(best wishes|best regards|kind regards|regards|love|take care|write soon|yours faithfully|yours sincerely|see you|cheers|all the best)[\s\S]*$/i;

  function bodyOf(text) {
    let t = text.trim();
    const greeting = GREET_RE.test(t);
    t = t.replace(GREET_RE, "");
    const closingM = t.match(CLOSE_RE);
    const closing = !!closingM;
    if (closingM) t = t.slice(0, closingM.index);
    return { body: t.trim(), greeting, closing };
  }

  function gradeWriting(task, text) {
    const raw = text.replace(/\r/g, "");
    const { body, greeting, closing } = bodyOf(raw);
    const w = words(body);
    const wc = w.length;
    const low = raw.toLowerCase().replace(/[’]/g, "'");
    const crit = [];
    const strengths = [], improvements = [];

    /* 1. Task fulfilment */
    const covered = task.bullets.map((b) => {
      const hits = b.keys.reduce((n, k) => n + countRe(low, "\\b" + k + (/[a-z]$/i.test(k) ? "\\b" : "")), 0);
      return { text: b.text, ok: hits >= (b.min || 1), hits };
    });
    const nCov = covered.filter((c) => c.ok).length;
    let tf = (nCov / task.bullets.length) * 6.5;
    const lenRatio = wc / task.minWords;
    tf += lenRatio >= 1 ? 2 : lenRatio >= 0.85 ? 1.3 : lenRatio >= 0.65 ? 0.6 : 0;
    let regOk;
    if (task.register === "formal") {
      const fOpen = /dear sir or madam|dear (mr|ms|mrs)/i.test(raw), fClose = /yours faithfully|yours sincerely/i.test(raw);
      const contractions = (body.match(/\b\w+'(m|re|ve|ll|d|s)\b|\b\w+n't\b/gi) || []).length;
      regOk = fOpen && fClose && contractions === 0;
      tf += (fOpen ? 0.5 : 0) + (fClose ? 0.5 : 0) + (contractions === 0 ? 0.5 : 0);
      if (!fOpen) improvements.push("Email trang trọng phải mở bằng “Dear Sir or Madam,”.");
      if (!fClose) improvements.push("Kết email trang trọng: “I look forward to hearing from you. Yours faithfully, + họ tên”.");
      if (contractions) improvements.push("Email trang trọng không viết tắt (I'm → I am, I'd → I would) – phát hiện " + contractions + " chỗ viết tắt.");
    } else {
      const formalSlip = /yours faithfully|dear sir or madam/i.test(raw);
      regOk = greeting && closing && !formalSlip;
      tf += (greeting ? 0.5 : 0) + (closing ? 0.5 : 0) + (formalSlip ? 0 : 0.5);
      if (formalSlip) improvements.push("Đây là email cho bạn bè (informal) – không dùng “Dear Sir or Madam / Yours faithfully”.");
    }
    if (wc < 50) tf = Math.min(tf, 3);
    tf = clamp(round05(tf), 0, 10);
    const missing = covered.filter((c) => !c.ok);
    crit.push({
      name: "Task fulfilment", vn: "Hoàn thành yêu cầu", score: tf,
      comment: (nCov === task.bullets.length ? "Đã trả lời đủ " + nCov + "/" + task.bullets.length + " ý của đề. " : "Mới trả lời " + nCov + "/" + task.bullets.length + " ý. Thiếu: " + missing.map((m) => "“" + m.text + "”").join("; ") + ". ") +
        "Độ dài thân bài: " + wc + " từ (yêu cầu ≥ " + task.minWords + ")" + (lenRatio >= 1 ? " – đạt." : " – chưa đủ, VSTEP sẽ trừ điểm.") +
        (regOk ? " Văn phong " + (task.register === "formal" ? "trang trọng" : "thân mật") + " phù hợp." : "")
    });
    if (nCov === task.bullets.length) strengths.push("Bao quát đủ các ý được yêu cầu trong đề.");
    missing.forEach((m) => improvements.push("Viết thêm một đoạn trả lời ý: “" + m.text + "”."));
    if (lenRatio < 1) improvements.push("Viết thêm khoảng " + (task.minWords - wc) + " từ – mở rộng mỗi ý bằng lý do (because…) và ví dụ (For example…).");

    /* 2. Organisation */
    const paras = raw.split(/\n\s*\n|\n/).map((p) => p.trim()).filter((p) => p.length > 0).length;
    const linkHits = distinctHits(body, LINKERS);
    const openRef = /thanks? (you )?for your (email|letter|message)|i am writing to|it was (great|nice) to hear|great to hear from you/i.test(raw);
    let org = (greeting ? 1.5 : 0) + (closing ? 1.5 : 0) + (paras >= 5 ? 3 : paras >= 4 ? 2.5 : paras >= 3 ? 1.5 : paras === 2 ? 1 : 0.3) +
      (linkHits.length >= 6 ? 3 : linkHits.length >= 4 ? 2.3 : linkHits.length >= 2 ? 1.5 : linkHits.length ? 0.8 : 0) + (openRef ? 1 : 0);
    org = clamp(round05(org), 0, 10);
    crit.push({
      name: "Organisation", vn: "Bố cục & liên kết", score: org,
      comment: (greeting ? "Có lời chào. " : "Thiếu lời chào (Hi …, / Dear …,). ") + (closing ? "Có câu/kết thư. " : "Thiếu phần kết (Best wishes, / Yours faithfully, + tên). ") +
        "Số đoạn: " + paras + (paras >= 4 ? " – rõ ràng." : " – nên chia mỗi ý 1 đoạn.") + " Từ nối đã dùng (" + linkHits.length + "): " + (linkHits.join(", ") || "chưa có") + "."
    });
    if (paras >= 4 && linkHits.length >= 4) strengths.push("Bố cục rõ ràng, mỗi ý một đoạn, có từ nối.");
    if (paras < 4) improvements.push("Chia bài thành: Mở thư → mỗi ý 1 đoạn → Kết thư.");
    if (linkHits.length < 4) improvements.push("Dùng thêm từ nối: First, … Also, … Besides, … However, … Finally, …");
    if (!openRef) improvements.push("Câu mở đầu nên nhắc tới email nhận được: “Thanks for your email.” / “I am writing to…”.");

    /* 3. Vocabulary */
    const sample = w.slice(0, 160);
    const ttr = sample.length ? new Set(sample).size / sample.length : 0;
    const longRatio = w.length ? w.filter((x) => x.length >= 7).length / w.length : 0;
    const targetHits = (task.targets || []).filter(([, re]) => new RegExp(re, "i").test(low));
    const unitVocab = (DATA.units || []).flatMap((u) => u.vocab.map((v) => v[0].replace(/\(.*?\)|\/.*$/g, "").replace(/^(a|an|the) /, "").trim().toLowerCase())).filter((x) => x.length > 3);
    const vocabHits = [...new Set(unitVocab.filter((v) => low.includes(v)))];
    let voc = (ttr >= 0.62 ? 3 : ttr >= 0.54 ? 2.5 : ttr >= 0.46 ? 2 : 1.2) + (longRatio >= 0.16 ? 2 : longRatio >= 0.11 ? 1.5 : 1) +
      (task.targets && task.targets.length ? (targetHits.length / task.targets.length) * 3 : 2) + (vocabHits.length >= 4 ? 2 : vocabHits.length >= 2 ? 1.5 : vocabHits.length ? 1 : 0.3);
    if (wc < 50) voc = Math.min(voc, 4);
    voc = clamp(round05(voc), 0, 10);
    crit.push({
      name: "Vocabulary", vn: "Từ vựng", score: voc,
      comment: "Độ đa dạng từ (type/token): " + Math.round(ttr * 100) + "%" + (ttr < 0.5 ? " – lặp từ khá nhiều." : " – tốt.") +
        " Ngôn ngữ trọng tâm đã dùng: " + (targetHits.map((t) => t[0]).join("; ") || "chưa có") + "." +
        (vocabHits.length ? " Từ vựng của Unit xuất hiện: " + vocabHits.slice(0, 8).join(", ") + "." : " Chưa dùng từ vựng của các Unit.")
    });
    const missTargets = (task.targets || []).filter((t) => !targetHits.includes(t));
    if (targetHits.length) strengths.push("Có dùng ngôn ngữ trọng tâm của bài: " + targetHits.map((t) => t[0]).join("; ") + ".");
    if (missTargets.length) improvements.push("Thêm ngôn ngữ trọng tâm: " + missTargets.map((t) => t[0]).join("; ") + ".");

    /* 4. Grammar */
    const errs = findErrors(raw);
    const sents = sentences(body);
    const avgLen = sents.length ? wc / sents.length : 0;
    const complexHits = distinctHits(body, COMPLEX);
    let gr = 10 - Math.min(5.5, errs.reduce((n, e) => n + (/Viết hoa/.test(e.explanation) ? 0.5 : 0.75), 0));
    gr -= complexHits.length >= 4 ? 0 : complexHits.length >= 2 ? 0.75 : 1.75;
    if (avgLen > 32) gr -= 1; if (avgLen && avgLen < 7) gr -= 1;
    if (task.targets && !targetHits.length) gr -= 0.75;
    if (wc < 50) gr = Math.min(gr, 4);
    gr = clamp(round05(gr), 1, 10);
    crit.push({
      name: "Grammar", vn: "Ngữ pháp", score: gr,
      comment: (errs.length ? "Phát hiện " + errs.length + " lỗi/điểm cần sửa (xem danh sách bên dưới). " : "Không phát hiện lỗi phổ biến. ") +
        "Câu phức đã dùng: " + (complexHits.join(", ") || "chưa có") + ". Độ dài câu trung bình: " + Math.round(avgLen) + " từ" +
        (avgLen > 32 ? " – câu quá dài, nên tách." : avgLen < 7 && avgLen ? " – câu quá ngắn, nên nối bằng because/so/when." : ".")
    });
    if (errs.length === 0 && complexHits.length >= 3) strengths.push("Ngữ pháp chính xác, có câu phức (" + complexHits.slice(0, 4).join(", ") + ").");
    if (complexHits.length < 3) improvements.push("Dùng thêm câu phức: because…, if…, when…, which/who…, so that…");

    const overall = round05(crit.reduce((n, c) => n + c.score, 0) / crit.length);
    return {
      mode: "offline", overall, band: band(overall), verdict: verdict(overall), criteria: crit,
      strengths, improvements, corrections: errs, stats: { words: wc, paragraphs: paras, sentences: sents.length }
    };
  }

  /* ---------- NÓI ---------- */
  const FILLERS = /\b(um+|uh+|er+|erm|hmm+|ah+|like you know)\b/gi;

  function gradeSpeaking(task, transcript, seconds, confidence) {
    const text = (transcript || "").trim();
    const low = text.toLowerCase().replace(/[’]/g, "'");
    const w = words(text);
    const n = w.length;
    const mins = Math.max(seconds, 1) / 60;
    const wpm = Math.round(n / mins);
    const expected = task.part === 1 ? task.time * task.questions.length : task.time;
    const usage = seconds / expected;
    const fillers = (text.match(FILLERS) || []).length;
    const crit = [], strengths = [], improvements = [];

    /* Fluency */
    let fl = wpm >= 115 ? 9 : wpm >= 100 ? 8.5 : wpm >= 88 ? 8 : wpm >= 75 ? 7 : wpm >= 62 ? 6 : wpm >= 50 ? 5 : wpm >= 35 ? 4 : 3;
    if (usage < 0.4) fl -= 2; else if (usage < 0.7) fl -= 1;
    if (n && fillers / n > 0.05) fl -= 1;
    if (n < 15) fl = Math.min(fl, 3);
    fl = clamp(round05(fl), 0, 10);
    crit.push({ name: "Fluency", vn: "Độ trôi chảy", score: fl,
      comment: "Tốc độ ≈ " + wpm + " từ/phút (B1 tự nhiên: 80–110). Thời gian nói " + Math.round(seconds) + "s / gợi ý " + expected + "s" + (usage < 0.7 ? " – nói còn ngắn so với thời lượng thi." : ".") + (fillers ? " Từ đệm (um, uh…): " + fillers + " lần." : "") });
    if (wpm >= 85 && usage >= 0.7) strengths.push("Nói khá trôi chảy, tận dụng tốt thời gian.");
    if (usage < 0.7) improvements.push("Nói dài hơn: mỗi câu Part 1 khoảng 20–30 giây; Part 2 đủ 2 phút; Part 3 đủ 3 phút.");
    if (wpm < 70) improvements.push("Luyện nói theo cụm (chunk) học sẵn để tăng tốc độ: “The main reason is that…”, “For example, last week I…”.");

    /* Pronunciation (ước lượng) */
    let pr;
    if (typeof confidence === "number" && confidence > 0) {
      pr = confidence >= 0.92 ? 8.5 : confidence >= 0.87 ? 8 : confidence >= 0.8 ? 7 : confidence >= 0.72 ? 6 : confidence >= 0.62 ? 5 : 4;
    } else pr = n > 20 ? 6 : 4.5;
    pr = clamp(round05(pr), 0, 10);
    crit.push({ name: "Pronunciation", vn: "Phát âm (ước lượng)", score: pr,
      comment: (typeof confidence === "number" && confidence > 0 ? "Độ tin cậy nhận dạng giọng nói trung bình: " + Math.round(confidence * 100) + "%. " : "Trình duyệt không trả về độ tin cậy nhận dạng – điểm chỉ mang tính tham khảo. ") +
        "Hãy nghe lại bản ghi âm: các từ bị nhận sai trong bản chép lời thường là từ phát âm chưa rõ (chú ý âm cuối -s, -ed, -ing, /θ/ /ð/)." });
    improvements.push("Đối chiếu bản chép lời với điều bạn định nói – từ bị nhận sai là từ cần luyện phát âm lại.");

    /* Grammar */
    const errs = findErrors(text, { speech: true });
    const complexHits = distinctHits(text, COMPLEX);
    const targetHits = (task.targets || []).filter(([, re]) => new RegExp(re, "i").test(low));
    let gr = 9.5 - Math.min(5, errs.length * 0.75) - (complexHits.length >= 4 ? 0 : complexHits.length >= 2 ? 0.75 : 1.75) - (task.targets && !targetHits.length ? 0.75 : 0);
    if (n < 25) gr = Math.min(gr, 4);
    gr = clamp(round05(gr), 1, 10);
    crit.push({ name: "Grammar", vn: "Ngữ pháp", score: gr,
      comment: (errs.length ? "Phát hiện " + errs.length + " lỗi phổ biến. " : "Không phát hiện lỗi phổ biến trong bản chép lời. ") + "Câu phức: " + (complexHits.join(", ") || "chưa có") + ". Cấu trúc trọng tâm: " + (targetHits.map((t) => t[0]).join("; ") || "chưa dùng") + "." });
    if (!targetHits.length && task.targets) improvements.push("Dùng cấu trúc trọng tâm: " + task.targets.map((t) => t[0]).join("; ") + ".");

    /* Vocabulary */
    const sample = w.slice(0, 160);
    const ttr = sample.length ? new Set(sample).size / sample.length : 0;
    const longRatio = n ? w.filter((x) => x.length >= 7).length / n : 0;
    let vo = (ttr >= 0.58 ? 3.5 : ttr >= 0.5 ? 3 : ttr >= 0.42 ? 2.3 : 1.5) + (longRatio >= 0.13 ? 2.5 : longRatio >= 0.09 ? 2 : 1.3) + (task.targets ? (targetHits.length / task.targets.length) * 2.5 : 1.5) + (n >= 60 ? 1.5 : n >= 35 ? 1 : 0.3);
    if (n < 25) vo = Math.min(vo, 4);
    vo = clamp(round05(vo), 0, 10);
    crit.push({ name: "Vocabulary", vn: "Từ vựng", score: vo, comment: "Độ đa dạng từ: " + Math.round(ttr * 100) + "%. Tỉ lệ từ dài (≥7 chữ cái): " + Math.round(longRatio * 100) + "%." + (ttr < 0.45 ? " Lặp từ nhiều – thay bằng từ đồng nghĩa." : "") });

    /* Discourse management */
    let dm = 0; const notes = [];
    const has = (re) => new RegExp(re, "i").test(low);
    if (task.part === 1) {
      const reason = has("\\b(because|so|since|the main reason|that's why)\\b");
      const example = has("\\b(for example|for instance|last (week|year|month|sunday|saturday)|when i was|once)\\b");
      dm = 3 + (reason ? 2.5 : 0) + (example ? 2.5 : 0) + (n >= 70 ? 2 : n >= 40 ? 1 : 0);
      notes.push(reason ? "Có Reason (because/so)." : "Thiếu lý do – thêm “because…”.");
      notes.push(example ? "Có Example." : "Thiếu ví dụ – thêm “For example, …”.");
      if (!reason || !example) improvements.push("Trả lời Part 1 theo A–R–E: Answer → Reason (because…) → Example (For example…).");
      else strengths.push("Câu trả lời có cấu trúc A–R–E rõ ràng.");
    } else if (task.part === 2) {
      const choice = has("\\b(best (option|choice|way|solution)|i would choose|i'd choose|i'd go for|i would go for|in my opinion|i think)\\b");
      const reasons = has("\\b(firstly|first of all|first,|secondly|second,|what's more|another reason|moreover|also)\\b");
      const optWords = (task.options || []).map((o) => o.toLowerCase().split(/[^a-z]+/).filter((x) => x.length > 4 && !/(about|there|their|which|would)/.test(x)));
      const mentioned = optWords.filter((ws) => ws.some((x) => low.includes(x))).length;
      const reject = has("\\b(but|however|isn't a good idea|is not a good idea|wouldn't choose|would not choose|don't choose|the problem is|less suitable|not as good)\\b");
      const concl = has("\\b(to sum up|in conclusion|so,? in my opinion|therefore|for all these reasons|that's why)\\b");
      dm = (choice ? 2.5 : 0) + (reasons ? 2 : 0) + (mentioned >= 3 ? 2 : mentioned === 2 ? 1 : 0) + (reject ? 2 : 0) + (concl ? 1.5 : 0);
      notes.push(choice ? "Nêu rõ lựa chọn." : "Chưa nêu lựa chọn rõ ràng (“I think the best option is…”).");
      notes.push(reasons ? "Có lý do có đánh số (Firstly/Secondly)." : "Chưa liệt kê lý do bằng Firstly/Secondly.");
      notes.push("Nhắc tới " + mentioned + "/3 phương án.");
      notes.push(reject ? "Có bác bỏ phương án khác." : "Chưa giải thích vì sao KHÔNG chọn 2 phương án còn lại.");
      notes.push(concl ? "Có kết luận." : "Thiếu kết luận (“To sum up, …”).");
      if (!(choice && reasons && reject && concl && mentioned >= 3)) improvements.push("Part 2 theo 4 bước: Chọn → 2 lý do + ví dụ → Bác bỏ TỪNG phương án còn lại → Kết luận.");
      else strengths.push("Bài nói Part 2 đủ 4 bước: chọn – lý do – bác bỏ – kết luận.");
    } else {
      const intro = has("\\b(i (strongly )?(agree|disagree|think|believe)|in my opinion|today i'm going to talk)\\b");
      const ideaW = (task.ideas || []).map((o) => o.toLowerCase().split(/[^a-z]+/).filter((x) => x.length > 4));
      const covered = ideaW.filter((ws) => ws.some((x) => low.includes(x))).length;
      const lk = distinctHits(text, LINKERS).length;
      const concl = has("\\b(in conclusion|to sum up|to conclude|all in all)\\b");
      dm = (intro ? 2 : 0) + covered * 1.5 + (lk >= 5 ? 2 : lk >= 3 ? 1.5 : lk ? 0.7 : 0) + (concl ? 1.5 : 0);
      notes.push(intro ? "Có câu mở đầu nêu quan điểm." : "Chưa nêu quan điểm ở câu mở đầu.");
      notes.push("Phát triển " + covered + "/" + ideaW.length + " ý gợi ý; " + lk + " từ nối.");
      notes.push(concl ? "Có kết luận." : "Thiếu kết luận.");
      if (covered < ideaW.length) improvements.push("Part 3: phát triển đủ 3 ý gợi ý, mỗi ý có giải thích + ví dụ.");
    }
    if (n < 25) dm = Math.min(dm, 3.5);
    dm = clamp(round05(dm), 0, 10);
    crit.push({ name: "Discourse management", vn: "Tổ chức ý", score: dm, comment: notes.join(" ") });

    const overall = round05(crit.reduce((s, c) => s + c.score, 0) / crit.length);
    return { mode: "offline", overall, band: band(overall), verdict: verdict(overall), criteria: crit, strengths, improvements: [...new Set(improvements)], corrections: errs, stats: { words: n, wpm, seconds: Math.round(seconds) } };
  }

  return { gradeMCQ, gradeWriting, gradeSpeaking, isCorrect, band, verdict, round05, words, bodyOf, TYPE_TIPS };
})();
