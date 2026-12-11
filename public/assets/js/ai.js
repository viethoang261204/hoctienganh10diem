/* ==========================================================
   CHẤM BẰNG AI – gọi máy chủ của trang (/api/grade/...).
   Trình duyệt KHÔNG giữ API key; máy chủ dựng prompt từ mã đề và gọi Claude.
   Lỗi (hết lượt, hết token, mất mạng…) → app tự dùng bộ chấm offline (grader.js).
   ========================================================== */
(function () {
  async function call(method, url, body) {
    const res = await fetch(url, {
      method, credentials: "same-origin",
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined
    });
    let data = null;
    try { data = await res.json(); } catch (e) { /* không phải JSON */ }
    if (res.status === 401 && data && data.code === "AUTH") { location.href = "/login"; throw new Error("AUTH"); }
    if (!res.ok) throw Object.assign(new Error((data && data.error) || "HTTP " + res.status), { status: res.status, code: data && data.code });
    return data;
  }

  function normalize(j, names) {
    const R = window.Grader;
    const crit = (j.criteria || []).map((c, i) => ({
      name: c.name, vn: (names && names[i]) || "", score: R.round05(Math.max(0, Math.min(10, Number(c.score) || 0))), comment: c.comment
    }));
    const overall = crit.length ? R.round05(crit.reduce((s, c) => s + c.score, 0) / crit.length) : R.round05(j.overall || 0);
    return {
      mode: "ai", overall, band: R.band(overall), verdict: j.summary || R.verdict(overall), criteria: crit,
      strengths: j.strengths || [], improvements: j.improvements || [], corrections: j.corrections || [], upgraded: j.upgraded_version || ""
    };
  }

  async function gradeWriting(task, text, offline) {
    const out = await call("POST", "/api/grade/writing", { taskId: task.id, text, words: offline.stats.words });
    return normalize(out.result, ["Hoàn thành yêu cầu", "Bố cục & liên kết", "Từ vựng", "Ngữ pháp"]);
  }

  async function gradeSpeaking(task, transcript, offline) {
    const out = await call("POST", "/api/grade/speaking", {
      taskId: task.id, transcript, seconds: offline.stats.seconds, wpm: offline.stats.wpm, confidence: offline.confidence || null
    });
    return normalize(out.result, ["Ngữ pháp", "Từ vựng", "Phát âm (ước lượng)", "Độ trôi chảy", "Tổ chức ý"]);
  }

  window.AI = {
    hasKey: () => true,
    gradeWriting, gradeSpeaking,
    quota: () => call("GET", "/api/quota"),
    config: () => call("GET", "/api/config"),
    call
  };
})();
