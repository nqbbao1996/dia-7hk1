(function () {
  "use strict";

  var SUBJECTS = [
    { id: "dia", name: "Địa lí", topic: "Châu Âu và Châu Á", bank: window.QUESTIONS },
    { id: "gdcd", name: "Giáo dục công dân", topic: "Học tập tự giác, giữ chữ tín, di sản văn hóa", bank: window.QUESTIONS_GDCD },
    { id: "su", name: "Lịch sử", topic: "Lịch sử", bank: window.QUESTIONS_SU },
    { id: "toan", name: "Toán", topic: "Toán", bank: window.QUESTIONS_TOAN }
  ].map(function (s) { s.bank = Array.isArray(s.bank) ? s.bank : []; return s; });
  var BANK = [];
  var LETTERS = ["A", "B", "C", "D", "E", "F"];

  var $ = function (sel) { return document.querySelector(sel); };
  var el = {
    subject: $("#screen-subject"), subjectList: $("#subject-list"),
    quiz: $("#screen-quiz"), result: $("#screen-result"),
    counter: $("#counter"), score: $("#score"), progress: $("#progress"),
    question: $("#question"), options: $("#options"), feedback: $("#feedback"),
    next: $("#btn-next"),
    resScore: $("#result-score"), resTotal: $("#result-total"), resMsg: $("#result-msg"),
    wrongWrap: $("#wrong-wrap"), wrongList: $("#wrong-list"),
    retryAll: $("#btn-retry-all"), retryWrong: $("#btn-retry-wrong")
  };

  var state = { round: [], index: 0, score: 0, answered: false, wrongIds: [] };

  /* ---------- Tiện ích ---------- */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Tạo một lượt làm: xáo câu hỏi, rồi xáo đáp án trong từng câu.
  function buildRound(questions) {
    return shuffle(questions).map(function (q) {
      var opts = Object.keys(q.options).map(function (k) { return { key: k, text: q.options[k] }; });
      if (q.shuffleOptions !== false) opts = shuffle(opts);
      return { id: q.id, text: q.question, options: opts, answerKey: q.answer, explanation: q.explanation };
    });
  }

  function show(screen) {
    [el.subject, el.quiz, el.result].forEach(function (s) { if (s) s.hidden = (s !== screen); });
    window.scrollTo(0, 0);
  }

  /* ---------- Luồng chính ---------- */
  function startRound(questions) {
    state.round = buildRound(questions);
    state.index = 0;
    state.score = 0;
    state.wrongIds = [];
    buildProgress();
    show(el.quiz);
    renderQuestion();
  }

  function buildProgress() {
    el.progress.innerHTML = "";
    state.round.forEach(function () { el.progress.appendChild(document.createElement("span")); });
  }

  function renderQuestion() {
    var q = state.round[state.index];
    state.answered = false;

    el.counter.textContent = "Câu " + (state.index + 1) + "/" + state.round.length;
    el.score.textContent = "Đúng " + state.score;
    el.question.textContent = q.text;
    el.feedback.textContent = "";
    el.feedback.className = "feedback";
    el.next.hidden = true;

    Array.prototype.forEach.call(el.progress.children, function (seg, i) {
      if (i === state.index) seg.classList.add("current");
      else seg.classList.remove("current");
    });

    el.options.innerHTML = "";
    q.options.forEach(function (opt, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      b.dataset.key = opt.key;
      b.innerHTML = '<span class="letter"></span><span class="text"></span><span class="mark" aria-hidden="true"></span>';
      b.querySelector(".letter").textContent = LETTERS[i];
      b.querySelector(".text").textContent = opt.text;
      b.addEventListener("click", function () { choose(i); });
      el.options.appendChild(b);
    });
  }

  function choose(i) {
    if (state.answered) return;
    state.answered = true;

    var q = state.round[state.index];
    var picked = q.options[i];
    var isCorrect = picked.key === q.answerKey;
    var buttons = el.options.children;
    var correctIndex = 0;

    q.options.forEach(function (o, idx) { if (o.key === q.answerKey) correctIndex = idx; });

    Array.prototype.forEach.call(buttons, function (b, idx) {
      b.setAttribute("aria-disabled", "true");
      if (idx === correctIndex) {
        b.classList.add("correct");
        b.querySelector(".mark").textContent = "✓";
      } else if (idx === i) {
        b.classList.add("wrong");
        b.querySelector(".mark").textContent = "✗";
      } else {
        b.classList.add("dim");
      }
    });

    if (isCorrect) {
      state.score++;
      el.feedback.className = "feedback ok";
      el.feedback.textContent = "Chính xác!";
    } else {
      state.wrongIds.push(q.id);
      el.feedback.className = "feedback bad";
      el.feedback.innerHTML = 'Chưa đúng.<span class="detail"></span>';
      el.feedback.querySelector(".detail").textContent =
        q.explanation || ("Đáp án đúng là " + LETTERS[correctIndex] + ". " + q.options[correctIndex].text);
    }

    el.score.textContent = "Đúng " + state.score;
    var seg = el.progress.children[state.index];
    seg.classList.remove("current");
    seg.classList.add(isCorrect ? "ok" : "bad");

    var last = state.index === state.round.length - 1;
    el.next.textContent = last ? "Xem kết quả" : "Câu tiếp theo";
    el.next.hidden = false;
    el.next.focus({ preventScroll: true });
    el.next.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function next() {
    if (!state.answered) return;
    if (state.index < state.round.length - 1) {
      state.index++;
      renderQuestion();
      window.scrollTo(0, 0);
    } else {
      showResult();
    }
  }

  function messageFor(pct) {
    if (pct === 100) return "Tuyệt đối! Bạn trả lời đúng tất cả các câu.";
    if (pct >= 80) return "Rất tốt! Chỉ còn vài câu cần ôn lại.";
    if (pct >= 50) return "Khá ổn. Xem lại các câu sai bên dưới rồi làm lại để nhớ lâu hơn.";
    return "Cần ôn thêm. Đọc các đáp án đúng bên dưới rồi làm lại nhé.";
  }

  function showResult() {
    var total = state.round.length;
    el.resScore.textContent = state.score;
    el.resTotal.textContent = total;
    el.resMsg.textContent = messageFor(Math.round(state.score / total * 100));

    el.wrongList.innerHTML = "";
    state.wrongIds.forEach(function (id) {
      var q = BANK.filter(function (x) { return x.id === id; })[0];
      if (!q) return;
      var li = document.createElement("li");
      li.innerHTML = '<p class="q"></p><p class="a"><span>Đáp án đúng: </span><b></b></p><p class="e"></p>';
      li.querySelector(".q").textContent = q.question;
      if (q.explanation) {
        li.querySelector(".a").hidden = true;
        li.querySelector(".e").textContent = q.explanation;
      } else {
        li.querySelector(".e").hidden = true;
        li.querySelector("b").textContent = q.options[q.answer];
      }
      el.wrongList.appendChild(li);
    });

    var hasWrong = state.wrongIds.length > 0;
    el.wrongWrap.hidden = !hasWrong;
    el.retryWrong.hidden = !hasWrong;
    show(el.result);
  }

  /* ---------- Sự kiện ---------- */
  function selectSubject(s) {
    BANK = s.bank;
    startRound(BANK);
  }
  if (window.DIRECT_SUBJECT) {
    BANK = Array.isArray(window.DIRECT_SUBJECT.bank) ? window.DIRECT_SUBJECT.bank : [];
    startRound(BANK);
  } else {
    SUBJECTS.forEach(function (s) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "subject";
      b.innerHTML = '<span class="name"></span><span class="meta"></span>';
      b.querySelector(".name").textContent = s.name;
      b.querySelector(".meta").textContent = s.topic + " · " + s.bank.length + " câu";
      b.addEventListener("click", function () { selectSubject(s); });
      el.subjectList.appendChild(b);
    });
    if ($("#btn-home")) $("#btn-home").addEventListener("click", function () { show(el.subject); });
    show(el.subject);
  }
  el.next.addEventListener("click", next);
  $("#btn-quit").addEventListener("click", function () {
    if (window.DIRECT_SUBJECT) {
      if (window.confirm("Làm lại bài từ đầu? Kết quả hiện tại sẽ không được lưu.")) startRound(BANK);
    } else if (window.confirm("Dừng bài và quay về màn hình chọn môn? Kết quả hiện tại sẽ không được lưu.")) {
      show(el.subject);
    }
  });
  el.retryAll.addEventListener("click", function () { startRound(BANK); });
  el.retryWrong.addEventListener("click", function () {
    var ids = state.wrongIds.slice();
    startRound(BANK.filter(function (q) { return ids.indexOf(q.id) !== -1; }));
  });

  // Bàn phím: A-D hoặc 1-4 để chọn đáp án; Enter để sang câu tiếp.
  document.addEventListener("keydown", function (e) {
    if (el.quiz.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key.toUpperCase();
    if (!state.answered) {
      var idx = LETTERS.indexOf(k);
      if (idx === -1 && /^[1-9]$/.test(k)) idx = Number(k) - 1;
      if (idx > -1 && idx < el.options.children.length) { e.preventDefault(); choose(idx); }
    } else if (e.key === "Enter" && document.activeElement !== el.next) {
      e.preventDefault(); next();
    }
  });
})();
