/* ==========================================================
   ỨNG DỤNG ÔN TẬP – đường dẫn sạch (/writing/...), kết quả lưu theo tài khoản trên máy chủ.
   ========================================================== */
(function () {
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const nl2p = (s) => esc(s).split(/\n{2,}/).map((p) => "<p>" + p.replace(/\n/g, "<br>") + "</p>").join("");
  const L = "ABCDEFGHI";
  const view = () => $("#view");

  /* ---------- Lưu kết quả ---------- */
  let USER = "";
  let RESULTS = {};
  const RKEY = () => "ontap.results." + USER;
  const DKEY = (id) => "ontap.draft." + USER + "." + id;
  const results = () => RESULTS;
  let pushTimer = null;
  function pushResults() {
    localStorage.setItem(RKEY(), JSON.stringify(RESULTS));
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      AI.call("PUT", "/api/results", RESULTS).catch(() => { /* giữ bản trên máy, lần sau đồng bộ lại */ });
    }, 400);
  }
  function saveResult(id, skill, title, score, extra) {
    const prev = RESULTS[id];
    RESULTS[id] = { skill, title, score, at: Date.now(), best: Math.max(score, prev ? prev.best || prev.score : 0), tries: (prev ? prev.tries || 1 : 0) + 1, extra: extra || "" };
    pushResults();
  }
  /* Gộp kết quả trên máy chủ với bản lưu trên máy (lấy bản mới hơn của từng bài) */
  async function loadResults() {
    let local = {};
    try { local = JSON.parse(localStorage.getItem(RKEY())) || {}; } catch (e) { /* bỏ qua */ }
    let server = {};
    try { server = await AI.call("GET", "/api/results"); } catch (e) { if (e.message === "AUTH") throw e; }
    const merged = { ...server };
    let changed = false;
    for (const [id, r] of Object.entries(local)) {
      if (!merged[id] || (r.at || 0) > (merged[id].at || 0)) { merged[id] = r; changed = true; }
    }
    RESULTS = merged;
    localStorage.setItem(RKEY(), JSON.stringify(RESULTS));
    if (changed) pushResults();
  }
  const scoreTag = (id) => { const r = results()[id]; return r ? `<span class="tag-score">${r.score.toFixed(1)}</span>` : ""; };

  /* ---------- Router ---------- */
  const SKILLS = {
    listening: { name: "Nghe", en: "Listening", list: () => DATA.listening },
    reading: { name: "Đọc", en: "Reading", list: () => DATA.reading },
    writing: { name: "Viết", en: "Writing", list: () => DATA.writing },
    speaking: { name: "Nói", en: "Speaking", list: () => DATA.speaking }
  };

  function route() {
    stopAll();
    const parts = location.pathname.replace(/\/+$/, "").split("/");
    const sec = parts[1] || "home", id = parts[2];
    $$(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.sec === sec));
    window.scrollTo(0, 0);
    if (sec === "knowledge") return pageKnowledge(id);
    if (SKILLS[sec]) return pageSkill(sec, id);
    if (sec === "results") return pageResults();
    if (sec === "settings") return pageSettings();
    return pageHome();
  }
  function go(url) {
    if (url !== location.pathname) history.pushState(null, "", url);
    route();
  }
  window.addEventListener("popstate", route);
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='/']");
    if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    if (a.getAttribute("href").startsWith("/api/")) return;
    e.preventDefault();
    go(a.getAttribute("href"));
  });

  /* ---------- Trang chủ ---------- */
  function pageHome() {
    const r = results();
    const sk = ["listening", "reading", "writing", "speaking"];
    const avg = (k) => { const xs = Object.values(r).filter((x) => x.skill === k).map((x) => x.score); return xs.length ? Grader.round05(xs.reduce((a, b) => a + b, 0) / xs.length) : null; };
    const cnt = (k) => Object.values(r).filter((x) => x.skill === k).length;
    const avgs = sk.map(avg);
    const total = avgs.every((x) => x != null) ? Grader.round05(avgs.reduce((a, b) => a + b, 0) / 4) : null;
    const aiOn = window.AI && AI.hasKey();
    const rows = [
      ["listening", "Phần 1", "Nghe", "Listening", DATA.listening.length + " bài · đề giữa kỳ 4B và Sample Test 3 có audio thật, bài trong Unit đọc bằng giọng máy"],
      ["reading", "Phần 2", "Đọc", "Reading", DATA.reading.length + " bài · ngữ pháp – từ vựng, chọn tiêu đề, đọc hiểu bài dài"],
      ["writing", "Phần 3", "Viết", "Writing", DATA.writing.length + " đề email Task 1 · chấm 4 tiêu chí, chỉ ra lỗi và cách sửa"],
      ["speaking", "Phần 4", "Nói", "Speaking", DATA.speaking.length + " đề Part 1–3 · bấm giờ, ghi âm, chép lời, chấm 5 tiêu chí"]
    ];
    view().innerHTML = `
      <section class="exam-head">
        <div class="left">
          <div class="kicker">Đề cương ôn tập · English File Pre-intermediate · Units 7–12</div>
          <h1>Ôn đủ bốn kỹ năng, <em>chấm như phòng thi.</em></h1>
          <p>Kiến thức lấy từ bài giảng Unit 7, 9, 10A–C, 11A–C, 12A–B, đề giữa kỳ 4B và Listening Sample Test 3. Mỗi bài làm xong được chấm theo thang 10 VSTEP, có nhận xét từng tiêu chí và cách cải thiện.</p>
          <div class="btns mt"><a class="btn" href="/listening">Làm bài Nghe đầu tiên</a><a class="btn ghost" href="/knowledge">Xem lại kiến thức</a></div>
        </div>
        <div class="right">
          <div class="phase">Bảng điểm của bạn</div>
          <table class="scorebox"><thead><tr>${rows.map((x) => `<th>${x[2]}</th>`).join("")}</tr></thead>
            <tbody><tr>${sk.map((k, i) => avgs[i] == null ? `<td class="empty"><a href="/${k}" title="Chưa làm">—</a></td>` : `<td><a href="/${k}">${avgs[i].toFixed(1)}</a></td>`).join("")}</tr></tbody></table>
          <div class="exam-total">
            <div><div class="phase">Tổng (ước lượng)</div><small>${total == null ? "Làm ít nhất 1 bài mỗi kỹ năng để có điểm tổng" : esc(Grader.band(total).text)}</small></div>
            <div class="v">${total == null ? "" : total.toFixed(1)}</div>
          </div>
          <p class="mt mb0" style="margin-top:auto;padding-top:14px"><small>${aiOn ? "Đang chấm Viết – Nói bằng AI (Claude)." : "Đang chấm offline."} <a href="/settings">Xem token còn lại</a> · <a href="/results">Xem chi tiết</a></small></p>
        </div>
      </section>

      <h4>Các phần thi</h4>
      <div class="skills">
        ${rows.map((x) => `<a class="skill-row" href="/${x[0]}"><div class="part">${x[1]}</div><div><h3>${x[2]}<span>${x[3]}</span></h3><p>${x[4]}</p></div><div class="done">${cnt(x[0]) ? "Đã làm " + cnt(x[0]) + " bài" : "Chưa làm"}</div><div class="arrow">→</div></a>`).join("")}
      </div>

      <div class="grid c2">
        <div class="card">
          <h3>Kiến thức theo Unit</h3>
          <p class="muted mb0">Công thức ngữ pháp, lỗi hay gặp, bảng từ vựng, thẻ từ và ${DATA.grammarSets.length} bộ bài tập ngữ pháp.</p>
          <div class="chips">${DATA.units.map((u) => `<a href="/knowledge/${u.id}">${esc(u.code)}</a>`).join("")}<a href="/knowledge/flash">Thẻ từ vựng</a></div>
        </div>
        <div class="card">
          <h3>Quy đổi điểm VSTEP</h3>
          <table class="t"><tbody>
            <tr><td>0 – 3.5</td><td>Dưới B1</td></tr>
            <tr><td>4.0 – 5.5</td><td><b>B1</b> · bậc 3 – mục tiêu học phần</td></tr>
            <tr><td>6.0 – 8.0</td><td><b>B2</b> · bậc 4</td></tr>
            <tr><td>8.5 – 10</td><td><b>C1</b> · bậc 5</td></tr>
          </tbody></table>
        </div>
      </div>`;
  }

  /* ---------- Layout có sidebar ---------- */
  function withSide(sideHtml, mainHtml) {
    view().innerHTML = `<div class="layout"><aside class="side">${sideHtml}</aside><section id="main">${mainHtml}</section></div>`;
  }
  function sideList(sec, items, cur) {
    if (sec === "speaking") {
      return [1, 2, 3].map((p) => `<h4>Part ${p}</h4>` + items.filter((x) => x.part === p).map((x) => `<a href="/speaking/${x.id}" class="${x.id === cur ? "active" : ""}">${esc(x.title)}${scoreTag(x.id)}</a>`).join("")).join("");
    }
    return `<h4>${SKILLS[sec].en}</h4>` + items.map((x) => `<a href="/${sec}/${x.id}" class="${x.id === cur ? "active" : ""}">${esc(x.title)}${scoreTag(x.id)}</a>`).join("");
  }

  function pageSkill(sec, id) {
    const list = SKILLS[sec].list();
    const item = list.find((x) => x.id === id);
    if (!item) {
      withSide(sideList(sec, list), skillIntro(sec, list));
      return;
    }
    withSide(sideList(sec, list, id), "");
    ({ listening: renderListening, reading: renderReading, writing: renderWriting, speaking: renderSpeaking })[sec](item, $("#main"));
  }

  function skillIntro(sec, list) {
    const intro = {
      listening: "Mỗi bài có câu hỏi trắc nghiệm A–D hoặc điền từ. Đề giữa kỳ 4B và Sample Test 3 dùng file nghe thật; các bài trong Unit được đọc bằng giọng đọc tiếng Anh của trình duyệt (có thể chỉnh tốc độ). Nộp bài để xem điểm, phân tích theo dạng câu hỏi và bằng chứng trong script.",
      reading: "Đọc bài bên trái, trả lời bên phải. Sau khi nộp: điểm /10, câu sai kèm giải thích, và gợi ý chiến lược cho các dạng câu bạn còn yếu.",
      writing: "VSTEP Writing Task 1 – viết email. Bộ đếm từ (không tính lời chào/kết) và danh sách ý cần trả lời cập nhật khi bạn gõ. Nộp để được chấm theo 4 tiêu chí: Task fulfilment, Organisation, Vocabulary, Grammar.",
      speaking: "Có thời gian chuẩn bị và thời gian nói như phòng thi. Bài nói được ghi âm và chép lời tự động (nên dùng Chrome hoặc Edge). Chấm theo 5 tiêu chí: Grammar, Vocabulary, Pronunciation, Fluency, Discourse management."
    }[sec];
    return `<div class="section-head"><div class="eyebrow">${SKILLS[sec].en}</div><h1>${SKILLS[sec].name}</h1><p>${intro}</p></div>
      <div class="grid c2">${list.map((x) => `<a class="tile" href="/${sec}/${x.id}"><div class="k">${esc(x.level || x.unit || "")}${x.part ? " · Part " + x.part : ""}</div><h3>${esc(x.title)}</h3><p>${esc(x.desc || x.situation || x.instruction || "")}</p>${results()[x.id] ? `<p class="mt mb0"><small>Lần gần nhất: <b>${results()[x.id].score.toFixed(1)}</b>/10</small></p>` : ""}</a>`).join("")}</div>`;
  }

  /* ==========================================================
     TRẮC NGHIỆM (dùng chung Nghe / Đọc / Ngữ pháp)
     ========================================================== */
  function quizHtml(ex) {
    return ex.parts.map((part, pi) => `
      <div class="qpart">
        ${part.title ? `<h3>${esc(part.title)}</h3>` : ""}
        ${part.intro ? `<p class="intro">${part.intro}</p>` : ""}
        ${part.questions.map((q, qi) => clipHtml(ex, (part.startNo || 1) + qi) + qHtml(q, pi, qi, (part.startNo || 1) + qi, part.headings)).join("")}
      </div>`).join("");
  }
  function clipHtml(ex, no) {
    const c = (ex.clips || []).find((x) => x.from === no);
    if (!c) return "";
    return `<div class="clip">
      <div class="clip-h"><span class="clip-q">Câu ${c.from}${c.to > c.from ? "–" + c.to : ""}</span><span class="clip-l">${esc(c.label)}</span><span class="clip-n" data-n="0">Chưa nghe</span></div>
      <audio controls preload="metadata" src="${encodeURI(c.src)}"></audio>
    </div>`;
  }
  function bindClips(root) {
    const all = Array.from(root.querySelectorAll(".clip audio"));
    all.forEach((a) => {
      a.addEventListener("play", () => all.forEach((o) => { if (o !== a) o.pause(); }));
      a.addEventListener("ended", () => {
        const n = a.closest(".clip").querySelector(".clip-n");
        const k = +n.dataset.n + 1;
        n.dataset.n = k;
        n.textContent = k >= 2 ? "Đã nghe " + k + " lần" : "Đã nghe 1 lần · bấm ▶ nghe lần 2";
        n.classList.toggle("done", k >= 2);
      });
    });
  }
  function qHtml(q, pi, qi, no, headings) {
    const key = pi + "-" + qi;
    let body;
    if (q.t === "gap") body = `<input class="gap" data-key="${key}" type="text" autocomplete="off" spellcheck="false" placeholder="Điền đáp án">`;
    else if (headings) body = `<select data-key="${key}" class="gap"><option value="">— chọn tiêu đề —</option>${q.o.map((o, i) => `<option value="${i}">${esc(o)}</option>`).join("")}</select>`;
    else body = `<div class="opts">${q.o.map((o, i) => `<label class="opt"><input type="radio" name="q${key}" value="${i}" data-key="${key}"><span class="L">${L[i]}</span><span>${esc(o)}</span></label>`).join("")}</div>`;
    const ans = q.a === -1 ? "Chưa có đáp án" : q.t === "gap" ? q.a[0] : (headings ? q.o[q.a] : L[q.a] + ". " + q.o[q.a]);
    return `<div class="q" data-q="${key}">
      <div class="q-stem"><span class="qn">${no}.</span>${esc(q.q)}</div>
      ${body}
      <div class="explain"><span class="ans">Đáp án: ${esc(ans)}</span>${q.type ? ` · <small>${esc(q.type)}</small>` : ""}${q.e ? `<br>${esc(q.e)}` : ""}</div>
    </div>`;
  }
  function bindQuiz(root, ex, onSubmit) {
    const answers = {};
    const total = ex.parts.reduce((n, p) => n + p.questions.length, 0);
    const upd = () => { const c = Object.values(answers).filter((v) => v !== "" && v != null).length; $(".progress", root).textContent = `Đã làm ${c}/${total} câu`; };
    root.addEventListener("change", (e) => {
      const k = e.target.dataset.key; if (!k) return;
      answers[k] = e.target.value;
      if (e.target.type === "radio") $$(`input[name="q${k}"]`, root).forEach((r) => r.closest(".opt").classList.toggle("sel", r.checked));
      upd();
    });
    root.addEventListener("input", (e) => { if (e.target.classList.contains("gap") && e.target.tagName === "INPUT") { answers[e.target.dataset.key] = e.target.value; upd(); } });
    $(".btn-submit", root).addEventListener("click", () => {
      const unans = total - Object.values(answers).filter((v) => v !== "" && v != null).length;
      if (unans && !confirm(`Còn ${unans} câu chưa làm. Vẫn nộp bài?`)) return;
      // đánh dấu
      ex.parts.forEach((part, pi) => part.questions.forEach((q, qi) => {
        const key = pi + "-" + qi; const box = $(`[data-q="${key}"]`, root);
        box.classList.add("checked");
        if (q.a === -1) return;
        if (q.t === "gap" || part.headings) {
          const inp = $(`[data-key="${key}"]`, box);
          inp.classList.add(Grader.isCorrect(q, answers[key]) ? "right" : "wrong");
        } else {
          $$(".opt", box).forEach((o, i) => { if (i === q.a) o.classList.add("right"); else if (String(i) === answers[key]) o.classList.add("wrong"); });
        }
      }));
      $$("input, select", root).forEach((i) => { if (i.closest(".q")) i.disabled = true; });
      const res = Grader.gradeMCQ(ex, answers);
      onSubmit(res);
    });
    $(".btn-reset", root).addEventListener("click", () => route());
  }
  function mcqReport(res, ex) {
    const typeRows = Object.entries(res.byType).sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t)
      .map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v.c}/${v.t}</td><td style="width:40%"><div class="crit" style="display:block;border:0;padding:0"><div class="bar"><i style="width:${Math.round(v.c / v.t * 100)}%"></i></div></div></td></tr>`).join("");
    return `<div class="report">
      <div class="report-head">
        <div><div class="phase">Kết quả</div><div class="big-score">${res.score.toFixed(1)}<small>/10</small></div>
        <p class="mb0">${res.correct}/${res.total} câu đúng${res.unanswered ? ` · ${res.unanswered} câu bỏ trống` : ""}</p></div>
        <div style="text-align:right"><span class="band">${esc(res.band.text)}</span><p class="mt mb0" style="max-width:360px">${esc(res.verdict)}</p></div>
      </div>
      ${res.byPart.length > 1 ? `<h4 class="mt">Theo phần</h4><table class="t"><tbody>${res.byPart.map((p) => `<tr><td>${esc(p.title)}</td><td>${p.c}/${p.t}</td></tr>`).join("")}</tbody></table>` : ""}
      <h4 class="mt">Theo dạng câu hỏi</h4><table class="t"><tbody>${typeRows}</tbody></table>
      ${res.wrong.length ? `<p class="mt"><b>Câu sai:</b> ${res.wrong.map((w) => w.no).join(", ")} – xem giải thích ngay dưới từng câu.</p>` : `<p class="mt"><b>Không sai câu nào.</b></p>`}
      ${res.tips.length ? `<h4>Gợi ý cải thiện</h4><ul class="list-tight">${res.tips.map((t) => `<li><b>${esc(t.type)}:</b> ${esc(t.tip)}</li>`).join("")}</ul>` : ""}
      ${res.strong.length ? `<p class="mt mb0"><small>Làm tốt: ${esc(res.strong.join(", "))}.</small></p>` : ""}
    </div>`;
  }
  function quizToolbar() {
    return `<div class="toolbar"><span class="progress"></span><span class="btns"><button class="btn ghost btn-reset">Làm lại</button><button class="btn acc btn-submit">Nộp bài & chấm điểm</button></span></div>`;
  }

  /* ==========================================================
     NGHE
     ========================================================== */
  let ttsQueue = null;
  function stopAll() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    ttsQueue = null;
    if (rec.stop) rec.stop(true);
    clearInterval(timerId);
  }

  function renderListening(ex, main) {
    const hasKey = ex.parts.every((p) => p.questions.every((q) => q.a !== -1));
    let audio = "";
    if (ex.clips) {
      audio = `<div class="note"><b>Mỗi đoạn nghe nằm ngay trên câu hỏi của nó</b> (thông báo khoảng 40 giây, hội thoại / bài nói khoảng 2 phút). Như phòng thi, mỗi đoạn được nghe <b>2 lần</b>: nghe xong lần 1 thì bấm ▶ để nghe lần 2. Đọc trước câu hỏi rồi mới bấm nghe.</div>`;
    } else if (ex.tts) {
      audio = `<div class="audio-box"><div class="phase">Giọng đọc máy (script trong bài giảng)</div>
        <div class="row mt">
          <button class="btn sm" id="tts-play">▶ Phát</button>
          <button class="btn ghost sm" id="tts-stop">■ Dừng</button>
          <label class="muted">Tốc độ <select id="tts-rate"><option value="0.8">0.8×</option><option value="0.9" selected>0.9×</option><option value="1">1.0×</option><option value="1.1">1.1×</option></select></label>
          <span class="muted" id="tts-state"></span>
        </div>
        <p class="mb0 mt"><small>Nghe 2 lần giống phòng thi. Giọng đọc phụ thuộc trình duyệt (Chrome/Edge có giọng Anh – Anh tốt nhất).</small></p></div>`;
    }
    main.innerHTML = `
      <div class="section-head"><div class="eyebrow">Listening · ${esc(ex.level)} · ${esc(ex.source)}</div><h2>${esc(ex.title)}</h2><p>${esc(ex.desc)}</p></div>
      ${audio}
      ${!hasKey ? `<div class="note warn">Đề này chưa có đáp án đầy đủ.</div>` : ""}
      <div id="quiz">${quizHtml(ex)}${quizToolbar()}</div>
      <div id="rep"></div>
      ${ex.tts ? `<details class="card mt"><summary><b>Xem script</b> <small>(nên xem sau khi nộp bài)</small></summary><div class="script mt">${ex.tts.map((t) => { const m = t.match(/^([A-Z][\w ]{0,14}):\s(.*)$/); return "<p>" + (m ? `<b>${esc(m[1])}:</b> ${esc(m[2])}` : esc(t)) + "</p>"; }).join("")}</div></details>` : ""}`;
    bindClips(main);
    if (ex.tts) bindTTS(ex.tts);
    const quiz = $("#quiz", main);
    bindQuiz(quiz, ex, (res) => {
      saveResult(ex.id, "listening", ex.title, res.score);
      $("#rep", main).innerHTML = mcqReport(res, ex);
      $("#rep", main).scrollIntoView({ behavior: "smooth" });
    });
    $(".progress", quiz).textContent = "Đã làm 0/" + ex.parts.reduce((n, p) => n + p.questions.length, 0) + " câu";
  }

  const FEMALE = /^(pam|sue|emma|janet|linh|lan|anna|maggie|claudia|julie|hoa|mai|ms \w+|woman|girl|mother|mum)$/;
  const MALE = /^(jack|tom|tim|walter|nam|minh|sam|huy|chris|man|boy|father|dad|mr \w+)$/;
  function voices() {
    const v = speechSynthesis.getVoices().filter((x) => /^en/i.test(x.lang));
    const gb = v.filter((x) => /GB/i.test(x.lang));
    const pool = gb.length >= 2 ? gb : v;
    const female = pool.find((x) => /female|libby|sonia|hazel|susan|kate|serena|mia|natasha/i.test(x.name)) || pool[0];
    const male = pool.find((x) => x !== female && /male|ryan|george|daniel|thomas|oliver|arthur/i.test(x.name)) || pool.find((x) => x !== female) || female;
    return { female, male, narrator: (gb[0] || v[0]) };
  }
  function bindTTS(lines) {
    if (!window.speechSynthesis) { $("#tts-state").textContent = "Trình duyệt không hỗ trợ đọc."; return; }
    speechSynthesis.getVoices();
    const speakers = {};
    $("#tts-play").addEventListener("click", () => {
      speechSynthesis.cancel();
      const V = voices();
      const rate = +$("#tts-rate").value;
      const seq = [];
      for (let round = 1; round <= 2; round++) {
        seq.push({ text: round === 1 ? "" : "Now listen again.", v: V.narrator, pause: true });
        lines.forEach((t) => {
          const m = t.match(/^([A-Z][\w ]{0,14}):\s(.*)$/);
          if (m) {
            if (!speakers[m[1]]) {
              const nm = m[1].trim().toLowerCase();
              const g = FEMALE.test(nm) ? "f" : MALE.test(nm) ? "m" : (Object.keys(speakers).length % 2 === 0 ? "f" : "m");
              const same = Object.values(speakers).filter((x) => x.g === g).length;
              speakers[m[1]] = { g, v: g === "f" ? V.female : V.male, pitch: same % 2 ? 1.2 : 1 };
            }
            seq.push({ text: m[2], v: speakers[m[1]].v, pitch: speakers[m[1]].pitch });
          } else seq.push({ text: t, v: V.narrator });
        });
      }
      const token = {}; ttsQueue = token;
      let i = 0;
      const next = () => {
        if (ttsQueue !== token) return;
        if (i >= seq.length) { $("#tts-state").textContent = "Đã đọc xong 2 lần."; return; }
        const it = seq[i++];
        if (!it.text) return next();
        const u = new SpeechSynthesisUtterance(it.text);
        u.lang = "en-GB"; if (it.v) u.voice = it.v; u.rate = rate; u.pitch = it.pitch || 1;
        u.onend = () => setTimeout(next, it.pause ? 1500 : 350);
        u.onerror = () => setTimeout(next, 100);
        $("#tts-state").textContent = i <= seq.length / 2 ? "Đang đọc lần 1…" : "Đang đọc lần 2…";
        speechSynthesis.speak(u);
      };
      next();
    });
    $("#tts-stop").addEventListener("click", () => { ttsQueue = null; speechSynthesis.cancel(); $("#tts-state").textContent = "Đã dừng."; });
  }

  /* ==========================================================
     ĐỌC
     ========================================================== */
  function renderReading(ex, main) {
    const passage = ex.passage ? `<div class="passage sticky">${ex.passageTitle ? `<h3>${esc(ex.passageTitle)}</h3>` : ""}${ex.passage.map((p) => `<p>${p}</p>`).join("")}</div>` : "";
    main.innerHTML = `
      <div class="section-head"><div class="eyebrow">Reading · ${esc(ex.level)} · ${esc(ex.source)}</div><h2>${esc(ex.title)}</h2><p>${esc(ex.desc)}</p></div>
      ${passage ? `<div class="split">${passage}<div id="quiz">${quizHtml(ex)}${quizToolbar()}</div></div>` : `<div id="quiz">${quizHtml(ex)}${quizToolbar()}</div>`}
      <div id="rep"></div>`;
    const quiz = $("#quiz", main);
    $(".progress", quiz).textContent = "Đã làm 0/" + ex.parts.reduce((n, p) => n + p.questions.length, 0) + " câu";
    bindQuiz(quiz, ex, (res) => {
      saveResult(ex.id, "reading", ex.title, res.score);
      $("#rep", main).innerHTML = mcqReport(res, ex);
      $("#rep", main).scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ==========================================================
     BÁO CÁO CHẤM VIẾT / NÓI
     ========================================================== */
  function criteriaReport(r, skill) {
    const corr = (r.corrections || []).slice(0, 15);
    return `<div class="report">
      <div class="report-head">
        <div><div class="phase">${r.mode === "ai" ? "Chấm bởi AI (Claude) theo tiêu chí VSTEP" : "Chấm offline theo tiêu chí VSTEP"}</div>
          <div class="big-score">${r.overall.toFixed(1)}<small>/10</small></div></div>
        <div style="text-align:right"><span class="band">${esc(r.band.text)}</span><p class="mt mb0" style="max-width:380px">${esc(r.verdict)}</p></div>
      </div>
      ${r.stats ? `<div class="meta mt">${Object.entries({ words: "Số từ", paragraphs: "Số đoạn", sentences: "Số câu", wpm: "Từ/phút", seconds: "Giây" }).filter(([k]) => r.stats[k] != null).map(([k, v]) => `<span><b>${v}:</b> ${r.stats[k]}</span>`).join("")}</div>` : ""}
      <h4 class="mt">Điểm từng tiêu chí</h4>
      <div>${r.criteria.map((c) => `<div class="crit"><div class="name">${esc(c.name)}${c.vn ? `<small>${esc(c.vn)}</small>` : ""}</div><div class="bar"><i style="width:${c.score * 10}%"></i></div><div class="sc">${c.score.toFixed(1)}</div><div class="cm">${esc(c.comment)}</div></div>`).join("")}</div>
      <div class="grid c2 mt">
        <div><h4>Điểm mạnh</h4>${r.strengths.length ? `<ul class="list-tight">${r.strengths.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : `<p class="muted">Chưa có điểm nổi bật – hãy xem gợi ý bên cạnh.</p>`}</div>
        <div><h4>Cần cải thiện</h4>${r.improvements.length ? `<ul class="list-tight">${r.improvements.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : `<p class="muted">Không có.</p>`}</div>
      </div>
      ${corr.length ? `<h4 class="mt">Sửa lỗi (${corr.length})</h4>${corr.map((c) => `<div class="corr"><del>${esc(c.original)}</del> → <ins>${esc(c.corrected)}</ins><br><small>${esc(c.explanation)}${c.context ? " · " + esc(c.context) : ""}</small></div>`).join("")}` : ""}
      ${r.upgraded ? `<h4 class="mt">Bản nâng cấp (B2) dựa trên ý của bạn</h4><div class="script">${nl2p(r.upgraded)}</div>` : ""}
      ${r.mode !== "ai" ? `<p class="mt mb0"><small>Bộ chấm offline dựa trên quy tắc (độ dài, ý bắt buộc, từ nối, lỗi phổ biến…) nên chỉ là ước lượng ±1 điểm. Bấm <b>Chấm bằng AI</b> để có nhận xét chi tiết từng câu.</small></p>` : ""}
    </div>`;
  }

  async function gradeFlow(box, offline, aiCall, onDone) {
    if (!aiCall) { box.innerHTML = criteriaReport(offline); onDone(offline); return; }
    box.innerHTML = `<div class="report"><span class="spinner"></span> Đang gửi bài cho AI chấm… (thường mất 20–60 giây)</div>`;
    try {
      const r = await aiCall();
      box.innerHTML = criteriaReport(r);
      onDone(r);
    } catch (e) {
      const m = String(e.message || e);
      const why = e.message === "REFUSAL" ? "AI từ chối chấm nội dung này" : /quota/i.test(m) ? "gói token đã hết" : e.status === 401 ? "key không hợp lệ hoặc đã hết hạn (xem mục AI & Token)" : e.status === 429 ? "đang có quá nhiều lượt chấm, thử lại sau 1 phút" : "lỗi kết nối (" + esc(m) + ")";
      box.innerHTML = `<div class="note warn">Không chấm được bằng AI: ${why}. Dưới đây là kết quả chấm offline.</div>` + criteriaReport(offline);
      onDone(offline);
    }
    box.scrollIntoView({ behavior: "smooth" });
  }

  /* ==========================================================
     VIẾT
     ========================================================== */
  function renderWriting(task, main) {
    const draftKey = DKEY(task.id);
    main.innerHTML = `
      <div class="section-head"><div class="eyebrow">Writing Task 1 · ${esc(task.unit)} · ${task.register === "formal" ? "Email trang trọng" : "Email thân mật"} · ≥ ${task.minWords} từ</div><h2>${esc(task.title)}</h2></div>
      <div class="task-box">
        <div class="phase">Email từ ${esc(task.from)}</div>
        <div class="email">${nl2p(task.email)}</div>
        <p class="mt"><b>${esc(task.instruction)}</b></p>
        <ul class="checklist" id="cl">${task.bullets.map((b, i) => `<li data-i="${i}">${esc(b.text)}</li>`).join("")}</ul>
      </div>
      <textarea id="essay" rows="16" spellcheck="false" placeholder="${task.register === "formal" ? "Dear Sir or Madam," : "Hi " + esc(task.from) + ","}&#10;&#10;…">${esc(localStorage.getItem(draftKey) || "")}</textarea>
      <div class="wc"><span>Số từ (không tính chào/kết): <b id="wc">0</b> / ${task.minWords}</span><span id="saved"></span></div>
      <div class="toolbar">
        <span class="btns"><button class="btn ghost" id="show-model">Xem bài mẫu</button><button class="btn ghost" id="show-tips">Mẹo làm bài</button></span>
        <span class="btns"><button class="btn" id="grade-off">Chấm offline</button><button class="btn acc" id="grade-ai">Chấm bằng AI</button></span>
      </div>
      <div id="tips" class="note hide"><ul class="list-tight">${(task.tips || []).map((t) => `<li>${esc(t)}</li>`).join("")}<li>Ngôn ngữ nên dùng: ${esc((task.targets || []).map((t) => t[0]).join("; "))}</li></ul></div>
      <div id="model" class="card hide"><h4>Bài mẫu</h4><div class="passage">${nl2p(task.model)}</div></div>
      <div id="rep"></div>`;
    const ta = $("#essay", main);
    const upd = () => {
      const t = ta.value;
      const n = Grader.words(Grader.bodyOf(t).body).length;
      $("#wc", main).textContent = n;
      $("#wc", main).className = n >= task.minWords ? "ok" : "no";
      const low = t.toLowerCase().replace(/[’]/g, "'");
      task.bullets.forEach((b, i) => {
        const hits = b.keys.reduce((s, k) => s + ((low.match(new RegExp("\\b" + k + (/[a-z]$/i.test(k) ? "\\b" : ""), "gi")) || []).length), 0);
        $(`#cl li[data-i="${i}"]`, main).classList.toggle("done", hits >= (b.min || 1));
      });
      localStorage.setItem(draftKey, t);
      $("#saved", main).textContent = t ? "Đã lưu nháp" : "";
    };
    ta.addEventListener("input", upd); upd();
    $("#show-model", main).addEventListener("click", () => $("#model", main).classList.toggle("hide"));
    $("#show-tips", main).addEventListener("click", () => $("#tips", main).classList.toggle("hide"));
    const grade = (useAI) => {
      const text = ta.value.trim();
      if (Grader.words(text).length < 20) { alert("Bài viết quá ngắn để chấm (cần ít nhất 20 từ)."); return; }
      const off = Grader.gradeWriting(task, text);
      gradeFlow($("#rep", main), off, useAI ? () => AI.gradeWriting(task, text, off) : null, (r) => saveResult(task.id, "writing", task.title, r.overall, r.mode));
    };
    $("#grade-off", main).addEventListener("click", () => grade(false));
    const aiBtn = $("#grade-ai", main);
    aiBtn.addEventListener("click", () => {
      if (!window.AI) { alert("Không tải được mô-đun AI – kiểm tra kết nối mạng."); return; }
      grade(true);
    });
  }

  /* ==========================================================
     NÓI
     ========================================================== */
  let timerId = null;
  const rec = {};

  function renderSpeaking(task, main) {
    const total = task.part === 1 ? task.time * task.questions.length : task.time;
    let taskHtml = "";
    if (task.part === 1) taskHtml = `<p><b>Trả lời lần lượt ${task.questions.length} câu hỏi (≈ ${task.time} giây/câu). Mẹo: Answer → Reason → Example.</b></p><ol class="list-tight">${task.questions.map((q) => `<li>${esc(q)}</li>`).join("")}</ol>`;
    else if (task.part === 2) taskHtml = `<p class="ex" style="font-size:17px">${esc(task.situation)}</p><div class="options3">${task.options.map((o, i) => `<div><b>${i + 1}.</b> ${esc(o)}</div>`).join("")}</div><p class="mb0"><small>Chọn 1 phương án tốt nhất, đưa 2 lý do + ví dụ, giải thích vì sao KHÔNG chọn 2 phương án còn lại, kết luận.</small></p>`;
    else taskHtml = `<p class="ex" style="font-size:17px">${esc(task.situation)}</p><p class="mb0"><b>Ý gợi ý:</b> ${task.ideas.map(esc).join(" · ")} · <i>your own ideas</i></p>${task.followUp ? `<p class="mb0 mt"><b>Câu hỏi mở rộng:</b> ${task.followUp.map(esc).join(" / ")}</p>` : ""}`;

    main.innerHTML = `
      <div class="section-head"><div class="eyebrow">Speaking · Part ${task.part} · ${esc(task.unit)}</div><h2>${esc(task.title)}</h2>
        <p>Chuẩn bị ${task.prep ? task.prep + " giây" : "không có"} · Nói ${total >= 60 ? Math.round(total / 60 * 10) / 10 + " phút" : total + " giây"}</p></div>
      <div class="task-box">${taskHtml}</div>
      <div class="card">
        <div class="card-title"><div><div class="phase" id="phase">Sẵn sàng</div><div class="timer" id="timer">${fmt(task.prep || total)}</div></div>
          <div class="btns"><button class="btn acc" id="start">${task.prep ? "Bắt đầu chuẩn bị" : "● Bắt đầu nói"}</button><button class="btn ghost hide" id="skip">Bỏ qua chuẩn bị</button><button class="btn rec hide" id="stop">■ Dừng ghi</button></div></div>
        ${task.prep ? `<textarea id="notes" rows="3" placeholder="Ghi chú ý tưởng trong thời gian chuẩn bị (không được chấm)"></textarea>` : ""}
        <div id="support" class="note warn hide mt"></div>
        <audio id="playback" controls class="hide mt" style="width:100%"></audio>
        <h4 class="mt">Bản chép lời <small style="text-transform:none;letter-spacing:0">(tự động – bạn có thể sửa lỗi nhận dạng hoặc gõ lại nếu trình duyệt không hỗ trợ)</small></h4>
        <textarea id="transcript" class="transcript" spellcheck="false" placeholder="Bản chép lời sẽ hiện ở đây khi bạn nói…"></textarea>
        <div class="toolbar">
          <span class="btns"><button class="btn ghost" id="show-model">Xem bài nói mẫu</button></span>
          <span class="btns"><button class="btn" id="grade-off">Chấm offline</button><button class="btn acc" id="grade-ai">Chấm bằng AI</button></span>
        </div>
      </div>
      <div id="model" class="card hide"><h4>Bài nói mẫu</h4><div class="passage">${nl2p(task.model)}</div><button class="btn ghost sm" id="read-model">▶ Nghe bài mẫu</button></div>
      <div id="rep"></div>`;

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const sup = [];
    if (!SR) sup.push("Trình duyệt này không hỗ trợ chép lời tự động – hãy dùng Chrome/Edge, hoặc tự gõ lại bài nói vào ô chép lời.");
    if (!navigator.mediaDevices || !window.MediaRecorder) sup.push("Không ghi âm được (cần mở trang qua http://localhost hoặc https).");
    if (sup.length) { $("#support", main).innerHTML = sup.join("<br>"); $("#support", main).classList.remove("hide"); }

    let spoken = 0, confs = [];
    const phase = (t) => ($("#phase", main).textContent = t);
    const setT = (s) => ($("#timer", main).textContent = fmt(s));

    function countdown(sec, onTick, onEnd) {
      clearInterval(timerId);
      let left = sec; setT(left);
      timerId = setInterval(() => { left--; onTick && onTick(sec - left); setT(Math.max(left, 0)); if (left <= 0) { clearInterval(timerId); onEnd(); } }, 1000);
    }
    function startPrep() {
      $("#start", main).classList.add("hide"); $("#skip", main).classList.remove("hide");
      phase("Thời gian chuẩn bị"); $("#timer", main).classList.remove("run");
      countdown(task.prep, null, startSpeak);
    }
    async function startSpeak() {
      $("#skip", main).classList.add("hide"); $("#start", main).classList.add("hide"); $("#stop", main).classList.remove("hide");
      phase("Đang ghi âm – hãy nói"); $("#timer", main).classList.add("run");
      spoken = 0; confs = [];
      const out = $("#transcript", main); const base = out.value ? out.value.trim() + " " : "";
      // Ghi âm
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mr = new MediaRecorder(stream); const chunks = [];
        mr.ondataavailable = (e) => chunks.push(e.data);
        mr.onstop = () => { stream.getTracks().forEach((t) => t.stop()); const a = $("#playback", main); if (a) { a.src = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType })); a.classList.remove("hide"); } };
        mr.start(); rec.mr = mr;
      } catch (e) { $("#support", main).innerHTML = "Không truy cập được micro: " + esc(e.message) + ". Bạn vẫn có thể gõ bài nói vào ô chép lời rồi chấm."; $("#support", main).classList.remove("hide"); }
      // Chép lời
      if (SR) {
        const r = new SR(); r.lang = "en-GB"; r.continuous = true; r.interimResults = true;
        let finalText = "";
        r.onresult = (e) => {
          let interim = "";
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const res = e.results[i];
            if (res.isFinal) { finalText += res[0].transcript.trim() + ". "; if (res[0].confidence > 0) confs.push(res[0].confidence); }
            else interim += res[0].transcript;
          }
          out.value = base + finalText + interim;
        };
        r.onend = () => { if (rec.sr === r && rec.active) { try { r.start(); } catch (e) {} } };
        r.onerror = (e) => { if (e.error === "not-allowed") { rec.active = false; } };
        rec.sr = r; rec.active = true;
        try { r.start(); } catch (e) {}
      }
      countdown(total, (s) => (spoken = s), () => rec.stop());
    }
    rec.stop = (silent) => {
      clearInterval(timerId);
      rec.active = false;
      if (rec.sr) { try { rec.sr.stop(); } catch (e) {} rec.sr = null; }
      if (rec.mr && rec.mr.state !== "inactive") rec.mr.stop();
      rec.mr = null;
      if (silent === true) return;
      phase("Đã dừng – kiểm tra bản chép lời rồi bấm Chấm"); $("#timer", main).classList.remove("run");
      $("#stop", main).classList.add("hide"); $("#start", main).classList.remove("hide"); $("#start", main).textContent = "● Nói lại";
    };
    $("#start", main).addEventListener("click", () => { if (task.prep && !$("#start", main).textContent.includes("lại")) startPrep(); else { $("#transcript", main).value = ""; startSpeak(); } });
    $("#skip", main).addEventListener("click", () => { clearInterval(timerId); startSpeak(); });
    $("#stop", main).addEventListener("click", () => rec.stop());
    $("#show-model", main).addEventListener("click", () => $("#model", main).classList.toggle("hide"));
    $("#read-model", main).addEventListener("click", () => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(task.model); u.lang = "en-GB"; u.rate = 0.95; const v = voices().narrator; if (v) u.voice = v; speechSynthesis.speak(u); });

    const grade = (useAI) => {
      const t = $("#transcript", main).value.trim();
      if (Grader.words(t).length < 10) { alert("Chưa có nội dung bài nói (cần ít nhất 10 từ trong ô chép lời)."); return; }
      // Nếu gõ tay, không có thời gian → ước lượng theo tốc độ 90 từ/phút
      const sec = spoken > 3 ? spoken : Math.round(Grader.words(t).length / 90 * 60);
      const conf = confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : null;
      const off = Grader.gradeSpeaking(task, t, sec, conf);
      off.confidence = conf;
      if (spoken <= 3) off.criteria.find((c) => c.name === "Fluency").comment += " (Không có ghi âm – thời gian được ước lượng.)";
      gradeFlow($("#rep", main), off, useAI ? () => AI.gradeSpeaking(task, t, off) : null, (r) => saveResult(task.id, "speaking", task.title + " (Part " + task.part + ")", r.overall, r.mode));
    };
    $("#grade-off", main).addEventListener("click", () => grade(false));
    $("#grade-ai", main).addEventListener("click", () => {
      if (!window.AI) { alert("Không tải được mô-đun AI – kiểm tra kết nối mạng."); return; }
      grade(true);
    });
  }
  const fmt = (s) => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");

  /* ==========================================================
     KIẾN THỨC
     ========================================================== */
  function pageKnowledge(id) {
    const side = `<h4>Ngữ pháp & từ vựng</h4>${DATA.units.map((u) => `<a href="/knowledge/${u.id}" class="${u.id === id ? "active" : ""}">${esc(u.code)} · ${esc(u.title)}</a>`).join("")}
      <h4>Luyện tập</h4><a href="/knowledge/flash" class="${id === "flash" ? "active" : ""}">Thẻ từ vựng (Việt → Anh)</a>
      ${DATA.grammarSets.map((g) => `<a href="/knowledge/${g.id}" class="${g.id === id ? "active" : ""}">${esc(g.title)}${scoreTag(g.id)}</a>`).join("")}`;
    const unit = DATA.units.find((u) => u.id === id);
    const set = DATA.grammarSets.find((g) => g.id === id);
    if (unit) {
      withSide(side, `
        <div class="section-head"><div class="eyebrow">${esc(unit.code)}</div><h2>${esc(unit.title)}</h2><p>${esc(unit.lessons)}</p></div>
        ${unit.grammar.map((g) => `<div class="rule"><div class="rule-h"><h3>${esc(g.title)}</h3></div><div class="rule-b">${g.formula ? `<div class="formula">${esc(g.formula)}</div>` : ""}<ul>${g.points.map((p) => `<li>${p}</li>`).join("")}</ul></div></div>`).join("")}
        <h3 class="mt">Từ vựng (${unit.vocab.length})</h3>
        <table class="t vocab"><thead><tr><th>English</th><th>Tiếng Việt</th></tr></thead><tbody>${unit.vocab.map((v) => `<tr><td>${esc(v[0])}</td><td>${esc(v[1])}</td></tr>`).join("")}</tbody></table>
        <div class="btns mt"><a class="btn ghost" href="/knowledge/flash">Luyện thẻ từ vựng →</a>${DATA.grammarSets.filter((g) => g.unit === unit.code).map((g) => `<a class="btn" href="/knowledge/${g.id}">${esc(g.title)} →</a>`).join("")}</div>`);
    } else if (set) {
      withSide(side, `<div class="section-head"><div class="eyebrow">Grammar practice · ${esc(set.unit)}</div><h2>${esc(set.title)}</h2></div><div id="quiz">${quizHtml(set)}${quizToolbar()}</div><div id="rep"></div>`);
      const quiz = $("#quiz");
      $(".progress", quiz).textContent = "Đã làm 0/" + set.parts.reduce((n, p) => n + p.questions.length, 0) + " câu";
      bindQuiz(quiz, set, (res) => { saveResult(set.id, "grammar", set.title, res.score); $("#rep").innerHTML = mcqReport(res, set); $("#rep").scrollIntoView({ behavior: "smooth" }); });
    } else if (id === "flash") {
      withSide(side, flashHtml()); bindFlash();
    } else {
      withSide(side, `<div class="section-head"><div class="eyebrow">Knowledge</div><h1>Kiến thức trọng tâm</h1><p>Chọn Unit để xem ngữ pháp (công thức, cách dùng, lỗi hay gặp, phát âm) và bảng từ vựng; sau đó làm bài tập ngữ pháp để được chấm điểm.</p></div>
        <div class="grid c2">${DATA.units.map((u) => `<a class="tile" href="/knowledge/${u.id}"><div class="k">${esc(u.code)}</div><h3>${esc(u.title)}</h3><p>${u.grammar.map((g) => esc(g.title)).join(" · ")}</p><p class="mt mb0"><small>${u.vocab.length} từ vựng</small></p></a>`).join("")}</div>`);
    }
  }

  function flashHtml() {
    return `<div class="section-head"><div class="eyebrow">Vocabulary</div><h2>Thẻ từ vựng – gõ từ tiếng Anh</h2><p>Nhìn nghĩa tiếng Việt, gõ từ/cụm từ tiếng Anh rồi nhấn Enter. Từ sai sẽ quay lại sau.</p></div>
      <div class="btns"><label>Unit <select id="fl-unit"><option value="all">Tất cả</option>${DATA.units.map((u) => `<option value="${u.id}">${esc(u.code)}</option>`).join("")}</select></label><span class="muted" id="fl-stat"></span></div>
      <div class="flash mt"><div class="phase" id="fl-unitname"></div><div class="vn" id="fl-vn"></div>
        <input id="fl-in" type="text" autocomplete="off" spellcheck="false" placeholder="Gõ tiếng Anh…">
        <div class="btns mt" style="justify-content:center"><button class="btn" id="fl-check">Kiểm tra</button><button class="btn ghost" id="fl-show">Xem đáp án</button><button class="btn ghost" id="fl-next">Bỏ qua</button></div>
        <div class="fb" id="fl-fb"></div></div>`;
  }
  function bindFlash() {
    let deck = [], cur = null, right = 0, done = 0;
    const clean = (s) => s.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z' /-]/g, "").replace(/\s+/g, " ").trim();
    const build = () => {
      const u = $("#fl-unit").value;
      deck = DATA.units.filter((x) => u === "all" || x.id === u).flatMap((x) => x.vocab.map((v) => ({ en: v[0], vn: v[1], unit: x.code })));
      deck.sort(() => Math.random() - 0.5); right = 0; done = 0; next();
    };
    const next = () => {
      cur = deck.shift();
      if (!cur) { $("#fl-vn").textContent = "Hoàn thành!"; $("#fl-fb").textContent = `Đúng ${right}/${done}`; return; }
      $("#fl-vn").textContent = cur.vn; $("#fl-unitname").textContent = cur.unit; $("#fl-in").value = ""; $("#fl-fb").textContent = ""; $("#fl-fb").style.color = "";
      $("#fl-stat").textContent = `Còn ${deck.length + 1} thẻ · đúng ${right}/${done}`; $("#fl-in").focus();
    };
    const check = () => {
      if (!cur) return;
      const ans = clean($("#fl-in").value);
      const accepted = cur.en.split(/\s*\/\s*|\s*,\s*/).map(clean).concat([clean(cur.en)]);
      const ok = ans && accepted.some((a) => a === ans || a.replace(/^(a|an|the|to) /, "") === ans.replace(/^(a|an|the|to) /, ""));
      done++;
      if (ok) { right++; $("#fl-fb").textContent = "✓ Đúng: " + cur.en; $("#fl-fb").style.color = "var(--ok)"; setTimeout(next, 700); }
      else { $("#fl-fb").textContent = "✗ Đáp án: " + cur.en; $("#fl-fb").style.color = "var(--bad)"; deck.splice(Math.min(3, deck.length), 0, cur); setTimeout(next, 1600); }
    };
    $("#fl-unit").addEventListener("change", build);
    $("#fl-check").addEventListener("click", check);
    $("#fl-in").addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
    $("#fl-show").addEventListener("click", () => { if (cur) { $("#fl-fb").textContent = cur.en; $("#fl-fb").style.color = "var(--ink)"; deck.push(cur); } });
    $("#fl-next").addEventListener("click", () => { if (cur) deck.push(cur); next(); });
    build();
  }

  /* ==========================================================
     KẾT QUẢ
     ========================================================== */
  function pageResults() {
    const r = results();
    const rows = Object.entries(r).sort((a, b) => b[1].at - a[1].at);
    const avg = (k) => { const xs = rows.filter(([, v]) => v.skill === k).map(([, v]) => v.score); return xs.length ? Grader.round05(xs.reduce((a, b) => a + b, 0) / xs.length) : null; };
    const sk = ["listening", "reading", "writing", "speaking"];
    const avgs = sk.map(avg);
    const have = avgs.filter((x) => x != null);
    const overall = have.length === 4 ? Grader.round05(have.reduce((a, b) => a + b, 0) / 4) : null;
    const weakest = have.length ? sk[avgs.indexOf(Math.min(...have))] : null;
    view().innerHTML = `
      <div class="section-head"><div class="eyebrow">Results</div><h1>Kết quả & ước lượng bậc VSTEP</h1><p>Điểm trung bình các lần làm gần nhất theo từng kỹ năng. Điểm VSTEP tổng = trung bình 4 kỹ năng (làm tròn 0.5).</p></div>
      <div class="grid c4">${sk.map((k, i) => `<div class="tile"><div class="k">${SKILLS[k].en}</div><div class="num">${avgs[i] == null ? "–" : avgs[i].toFixed(1)}</div><div class="lbl">${avgs[i] == null ? "chưa làm" : Grader.band(avgs[i]).code}</div></div>`).join("")}</div>
      <div class="report">
        ${overall != null ? `<div class="report-head"><div><div class="phase">Ước lượng tổng</div><div class="big-score">${overall.toFixed(1)}<small>/10</small></div></div><div><span class="band">${esc(Grader.band(overall).text)}</span><p class="mt mb0" style="max-width:380px">${esc(Grader.verdict(overall))}</p></div></div>`
        : `<p class="mb0">Hãy làm ít nhất 1 bài mỗi kỹ năng để có điểm VSTEP ước lượng.</p>`}
        ${weakest ? `<p class="mt mb0"><b>Nên ưu tiên ôn:</b> ${SKILLS[weakest].name} (${avgs[sk.indexOf(weakest)].toFixed(1)}). <a href="/${weakest}">Luyện ngay →</a></p>` : ""}
      </div>
      ${rows.length ? `<table class="t"><thead><tr><th>Bài</th><th>Kỹ năng</th><th>Điểm</th><th>Cao nhất</th><th>Số lần</th><th>Thời gian</th></tr></thead><tbody>
        ${rows.map(([id, v]) => `<tr><td>${esc(v.title)}${v.extra === "ai" ? ' <span class="pill green">AI</span>' : ""}</td><td>${v.skill === "grammar" ? "Ngữ pháp" : SKILLS[v.skill].name}</td><td><b>${v.score.toFixed(1)}</b></td><td>${(v.best || v.score).toFixed(1)}</td><td>${v.tries || 1}</td><td><small>${new Date(v.at).toLocaleString("vi-VN")}</small></td></tr>`).join("")}
      </tbody></table><button class="btn ghost mt" id="clear">Xóa toàn bộ kết quả</button>` : ""}`;
    const c = $("#clear"); if (c) c.addEventListener("click", () => { if (confirm("Xóa toàn bộ kết quả của tài khoản này?")) { RESULTS = {}; pushResults(); route(); } });
  }

  /* ==========================================================
     CÀI ĐẶT
     ========================================================== */
  function pageSettings() {
    const fmtN = (n) => Number(n || 0).toLocaleString("vi-VN");
    view().innerHTML = `
      <div class="section-head"><div class="eyebrow">AI &amp; Token</div><h1>Token chấm bài AI</h1>
        <p>Chấm Viết và Nói bằng Claude <code id="tk-model">…</code> qua máy chủ của trang. Gói token <b>dùng chung</b> cho mọi tài khoản; điểm và lịch sử làm bài thì <b>riêng</b> từng tài khoản.</p></div>

      <section class="exam-head token-head">
        <div class="left">
          <div class="phase">Token còn lại của gói (dùng chung)</div>
          <div class="token-big" id="tk-left"><span class="spinner"></span></div>
          <div class="token-sub" id="tk-sub">Đang đọc hạn mức…</div>
          <div class="token-bar"><i id="tk-bar" style="width:0%"></i></div>
          <div class="meta mt" id="tk-meta"></div>
        </div>
        <div class="right">
          <div class="phase">Tài khoản ${esc(USER)} đã dùng</div>
          <table class="t mt"><tbody id="tk-me"></tbody></table>
          <div class="btns mt" style="margin-top:auto;padding-top:14px"><button class="btn" id="tk-refresh">Cập nhật</button></div>
        </div>
      </section>

      <div class="grid c2">
        <div class="card">
          <h3>Mỗi lần chấm tốn bao nhiêu?</h3>
          <p class="mb0">Một bài Viết hoặc Nói thường dùng khoảng 3.000 token đầu vào và 2.000–3.000 token đầu ra (nhận xét + sửa lỗi + bài nâng cấp), tức khoảng 40.000 “token gói” vì token đầu ra tính đắt hơn. Nghe, Đọc, Ngữ pháp chấm offline, <b>không tốn token</b>.</p>
        </div>
        <div class="card">
          <h3>Giới hạn để bảo vệ gói</h3>
          <p class="mb0" id="tk-limits">Mỗi máy tối đa <b id="tk-perhour">…</b> lượt chấm AI mỗi giờ; cả trang tối đa <b id="tk-cap">…</b> lượt mỗi ngày. Hết lượt thì bài vẫn được chấm bằng bộ chấm offline.</p>
        </div>
      </div>`;

    const load = async () => {
      $("#tk-left").innerHTML = '<span class="spinner"></span>';
      try {
        const c = await AI.config();
        const me = c.me || {};
        $("#tk-model").textContent = c.model;
        $("#tk-perhour").textContent = c.perHour;
        $("#tk-me").innerHTML = `
          <tr><td>Số lần chấm AI</td><td><b>${fmtN(me.calls)}</b></td></tr>
          <tr><td>Token đầu vào</td><td>${fmtN(me.input)}</td></tr>
          <tr><td>Token đầu ra</td><td>${fmtN(me.output)}</td></tr>
          <tr><td>Lần gần nhất</td><td>${me.last ? fmtN(me.last.input + me.last.output) + " token · " + new Date(me.last.at).toLocaleString("vi-VN") : "—"}</td></tr>`;
        if (!c.ai) { $("#tk-left").textContent = "—"; $("#tk-sub").textContent = "Máy chủ chưa cấu hình AI – đang dùng chấm offline."; return; }
        const q = await AI.quota();
        const pct = Math.round(q.ratioLeft * 1000) / 10;
        const exp = q.expires ? new Date(q.expires) : null;
        const days = exp ? Math.ceil((exp - Date.now()) / 86400000) : null;
        $("#tk-cap").textContent = q.dailyCap;
        $("#tk-left").textContent = fmtN(q.tokensLeft);
        $("#tk-sub").textContent = `trên ${fmtN(q.planTokens)} token · còn ${pct}%`;
        $("#tk-bar").style.width = pct + "%";
        $("#tk-bar").classList.toggle("low", pct < 15);
        $("#tk-meta").innerHTML = `<span><b>Đã dùng:</b> ${fmtN(q.tokensUsed)} token</span><span><b>Hôm nay:</b> ${q.gradesToday}/${q.dailyCap} lượt chấm</span>` +
          (exp ? `<span><b>Hết hạn:</b> ${exp.toLocaleDateString("vi-VN")} · ${days > 0 ? "còn " + days + " ngày" : "đã hết hạn"}</span>` : "");
      } catch (e) {
        $("#tk-left").textContent = "—";
        $("#tk-sub").textContent = e.message || "Không đọc được hạn mức.";
      }
    };
    $("#tk-refresh").addEventListener("click", load);
    load();
  }


  (async function start() {
    try {
      const me = await AI.call("GET", "/api/me");
      USER = me.user;
      $("#who").textContent = USER;
      await loadResults();
    } catch (e) { if (e.message === "AUTH") return; }
    if (location.hash.startsWith("#/")) history.replaceState(null, "", location.hash.slice(1)); // link cũ dạng #/...
    route();
  })();
})();
