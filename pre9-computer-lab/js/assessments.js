(function (global) {
  'use strict';
  var Pre9Lab = global.Pre9Lab || (global.Pre9Lab = {});

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normText(s) {
    return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
  }

  var uiState = {
    diffFilter: 'All',
    mcqChoices: {},
    blankInputs: {},
    tfChoices: {},
    shortAnswers: {},
    shortShown: {},
    examTab: 'exam',
    examScope: 'all',
    examSubmitted: false,
    examMcq: {},
    examBlank: {},
    examTf: {},
    appChoices: {},
    dictView: 'az',
    dictSearch: '',
    dictQuizSel: '',
    dictMatchAns: {},
    dictExtraWord: '',
    dictQuizChecked: false,
    exContext: 'All',
    exChoices: {},
    confirmReset: false
  };

  function filterByChapterAndDiff(list, chapterFilter, diffFilter) {
    return list.filter(function (item) {
      var chOk = chapterFilter === 'all' || item.chapter === chapterFilter;
      var dfOk = !diffFilter || diffFilter === 'All' || item.difficulty === diffFilter;
      return chOk && dfOk;
    });
  }

  function renderPracticeView(container, category, chapterFilter, progress, callbacks) {
    var qBank = Pre9Lab.Questions;
    var titles = {
      mcqs: 'Multiple Choice Questions (MCQs)',
      blanks: 'Fill in the Blanks',
      truefalse: 'True / False Practice',
      shortquestions: 'Short Questions & Marking Points'
    };

    var diffControls = '<div class="row-wrap">' +
      ['All', 'Easy', 'Medium', 'Hard'].map(function (d) {
        return '<button type="button" class="btn ' + (uiState.diffFilter === d ? 'btn-primary' : '') + '" style="min-height:36px;padding:6px 12px;" data-prac-diff="' + d + '">' + d + '</button>';
      }).join('') +
      '<button type="button" class="btn" style="min-height:36px;padding:6px 12px;" data-prac-reset="1">Reset Section</button>' +
      '</div>';

    var body = '';
    if (category === 'mcqs') {
      var items = filterByChapterAndDiff(qBank.MCQS, chapterFilter, uiState.diffFilter);
      var correct = items.filter(function (q) { return progress.mcqResults[q.id] === true; }).length;
      body = '<div class="meta-line"><span>Showing ' + items.length + ' MCQs</span> · <span class="meta-accent">Correct: ' + correct + ' / ' + items.length + '</span></div>';
      items.forEach(function (q, idx) {
        var hasAns = Object.prototype.hasOwnProperty.call(progress.mcqResults, q.id);
        var chosen = uiState.mcqChoices[q.id];
        body += '<article class="card stack-sm">' +
          '<div class="meta-line"><span>Q' + (idx + 1) + '</span> · <span>' + (q.chapter === 'ch1' ? 'Chapter 1' : 'Ch 2 · p. 39') + '</span> · <span>' + esc(q.topic) + '</span> · <span>' + esc(q.difficulty) + ' · ' + esc(q.questionType) + '</span></div>' +
          '<div style="font-weight:600;">' + esc(q.question) + '</div>' +
          '<div class="grid-2">' +
            q.options.map(function (opt, oIdx) {
              var cls = '';
              if (hasAns) {
                if (oIdx === q.correctIndex) cls = 'correct';
                else if (chosen === oIdx) cls = 'incorrect';
              }
              return '<button type="button" class="option-btn ' + cls + '" data-mcq-opt="' + q.id + '|' + oIdx + '">' + String.fromCharCode(65 + oIdx) + '. ' + esc(opt) + '</button>';
            }).join('') +
          '</div>' +
          (hasAns ? '<div class="notice ' + (progress.mcqResults[q.id] ? 'correct' : 'incorrect') + '">' +
            '<div class="row-between"><strong>' + (progress.mcqResults[q.id] ? '✓ Correct!' : '✕ Incorrect — Correct answer: ' + String.fromCharCode(65 + q.correctIndex)) + '</strong>' +
            '<button type="button" class="btn" style="min-height:32px;padding:4px 10px;" data-mcq-retry="' + q.id + '">Retry</button></div>' +
            '<div style="margin-top:6px;">' + esc(q.explanation) + '</div></div>' : '') +
        '</article>';
      });
    } else if (category === 'blanks') {
      var bItems = filterByChapterAndDiff(qBank.BLANKS, chapterFilter, uiState.diffFilter);
      var bOk = bItems.filter(function (b) { return progress.blankResults[b.id] === true; }).length;
      body = '<div class="meta-line"><span>Showing ' + bItems.length + ' Fill-in-the-Blanks</span> · <span class="meta-accent">Correct: ' + bOk + ' / ' + bItems.length + '</span></div>';
      bItems.forEach(function (b, idx) {
        var checked = Object.prototype.hasOwnProperty.call(progress.blankResults, b.id);
        var val = uiState.blankInputs[b.id] || '';
        body += '<article class="card stack-sm">' +
          '<div class="meta-line"><span>Q' + (idx + 1) + '</span> · <span>' + (b.chapter === 'ch1' ? 'Chapter 1' : 'Ch 2 · p. 39') + '</span> · <span>' + esc(b.topic) + '</span> · <span>' + esc(b.difficulty) + '</span></div>' +
          '<div style="font-weight:600;">' + esc(b.promptBefore) + ' _______ ' + esc(b.promptAfter) + '</div>' +
          '<div class="row-wrap">' +
            '<input type="text" class="input-field" style="max-width:340px;" placeholder="Type missing term..." data-blk-inp="' + b.id + '" value="' + esc(val) + '" />' +
            '<button type="button" class="btn btn-primary" data-blk-check="' + b.id + '">Check Answer</button>' +
            (checked ? '<button type="button" class="btn" data-blk-retry="' + b.id + '">Retry</button>' : '') +
          '</div>' +
          (checked ? '<div class="notice ' + (progress.blankResults[b.id] ? 'correct' : 'incorrect') + '">' +
            '<strong>' + (progress.blankResults[b.id] ? '✓ Correct! ' : '✕ Expected: ' + esc(b.answer) + '. ') + '</strong>' + esc(b.explanation) + '</div>' : '') +
        '</article>';
      });
    } else if (category === 'truefalse') {
      var tItems = filterByChapterAndDiff(qBank.TRUE_FALSE, chapterFilter, uiState.diffFilter);
      var tOk = tItems.filter(function (t) { return progress.tfResults[t.id] === true; }).length;
      body = '<div class="meta-line"><span>Showing ' + tItems.length + ' True/False statements</span> · <span class="meta-accent">Correct: ' + tOk + ' / ' + tItems.length + '</span></div>';
      tItems.forEach(function (t, idx) {
        var checked = Object.prototype.hasOwnProperty.call(progress.tfResults, t.id);
        var chosen = uiState.tfChoices[t.id];
        body += '<article class="card stack-sm">' +
          '<div class="meta-line"><span>Q' + (idx + 1) + '</span> · <span>' + (t.chapter === 'ch1' ? 'Chapter 1' : 'Ch 2 · p. 39') + '</span> · <span>' + esc(t.topic) + '</span> · <span>' + esc(t.difficulty) + '</span></div>' +
          '<div style="font-weight:600;">' + esc(t.statement) + '</div>' +
          '<div class="row-wrap">' +
            [true, false].map(function (flag) {
              var cls = '';
              if (checked) {
                if (flag === t.isTrue) cls = 'correct';
                else if (chosen === flag) cls = 'incorrect';
              }
              return '<button type="button" class="btn ' + cls + '" data-tf-opt="' + t.id + '|' + flag + '">' + (flag ? 'True' : 'False') + '</button>';
            }).join('') +
            (checked ? '<button type="button" class="btn" data-tf-retry="' + t.id + '">Retry</button>' : '') +
          '</div>' +
          (checked ? '<div class="notice ' + (progress.tfResults[t.id] ? 'correct' : 'incorrect') + '">' +
            '<strong>' + (progress.tfResults[t.id] ? '✓ Correct! ' : '✕ Incorrect. ') + '</strong>' + esc(t.explanation) + '</div>' : '') +
        '</article>';
      });
    } else {
      var sItems = filterByChapterAndDiff(qBank.SHORT_QUESTIONS, chapterFilter, uiState.diffFilter);
      var doneCount = sItems.filter(function (s) { return progress.shortReviewedIds.indexOf(s.id) !== -1; }).length;
      body = '<div class="meta-line"><span>Showing ' + sItems.length + ' Short Questions</span> · <span class="meta-accent">Practised: ' + doneCount + ' / ' + sItems.length + '</span></div>';
      sItems.forEach(function (sq, idx) {
        var shown = !!uiState.shortShown[sq.id];
        var done = progress.shortReviewedIds.indexOf(sq.id) !== -1;
        body += '<article class="card stack-sm">' +
          '<div class="meta-line"><span>Q' + (idx + 1) + '</span> · <span>' + (sq.chapter === 'ch1' ? 'Chapter 1' : 'Ch 2 · p. 39') + '</span> · <span>' + esc(sq.topic) + '</span> · <span>' + sq.marks + ' Marks · ' + esc(sq.difficulty) + '</span></div>' +
          '<div style="font-weight:600;">' + esc(sq.question) + '</div>' +
          '<textarea class="textarea-field" rows="3" placeholder="Draft your answer here before checking the model answer..." data-sq-text="' + sq.id + '">' + esc(uiState.shortAnswers[sq.id] || '') + '</textarea>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn" data-sq-toggle="' + sq.id + '">' + (shown ? 'Hide Model Answer' : 'Show Model Answer &amp; Marking Points') + '</button>' +
            '<button type="button" class="btn ' + (done ? 'btn-success' : 'btn-primary') + '" data-sq-done="' + sq.id + '">' + (done ? '✓ Practised' : 'Mark as Practised') + '</button>' +
          '</div>' +
          (shown ? '<div class="notice"><strong>Model Answer:</strong> ' + esc(sq.modelAnswer) +
            '<ul style="margin:8px 0 0;padding-left:18px;">' + sq.markingPoints.map(function (mp) { return '<li>' + esc(mp) + '</li>'; }).join('') + '</ul></div>' : '') +
        '</article>';
      });
    }

    container.innerHTML = '<div class="stack">' +
      '<div class="card row-between"><div><div class="meta-line">Practice Bank</div><h2 class="h2-title">' + esc(titles[category]) + '</h2></div>' + diffControls + '</div>' +
      body + '</div>';

    container.querySelectorAll('[data-prac-diff]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        uiState.diffFilter = btn.getAttribute('data-prac-diff');
        renderPracticeView(container, category, chapterFilter, progress, callbacks);
      });
    });
    container.querySelectorAll('[data-prac-reset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (category === 'mcqs') { uiState.mcqChoices = {}; callbacks.onResetCategory('mcqs'); }
        else if (category === 'blanks') { uiState.blankInputs = {}; callbacks.onResetCategory('blanks'); }
        else if (category === 'truefalse') { uiState.tfChoices = {}; callbacks.onResetCategory('truefalse'); }
        else { uiState.shortAnswers = {}; uiState.shortShown = {}; callbacks.onResetCategory('shortquestions'); }
      });
    });

    container.querySelectorAll('[data-mcq-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-mcq-opt').split('|');
        var qId = parts[0];
        var idx = Number(parts[1]);
        var q = qBank.MCQS.filter(function (item) { return item.id === qId; })[0];
        uiState.mcqChoices[qId] = idx;
        callbacks.onRecordMcq(qId, q && idx === q.correctIndex);
      });
    });
    container.querySelectorAll('[data-mcq-retry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qId = btn.getAttribute('data-mcq-retry');
        delete uiState.mcqChoices[qId];
        callbacks.onClearMcq(qId);
      });
    });

    container.querySelectorAll('[data-blk-inp]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        uiState.blankInputs[inp.getAttribute('data-blk-inp')] = inp.value;
      });
    });
    container.querySelectorAll('[data-blk-check]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bId = btn.getAttribute('data-blk-check');
        var b = qBank.BLANKS.filter(function (item) { return item.id === bId; })[0];
        var userVal = normText(uiState.blankInputs[bId]);
        var ok = !!b && b.acceptedVariations.some(function (v) { return normText(v) === userVal; });
        callbacks.onRecordBlank(bId, ok);
      });
    });
    container.querySelectorAll('[data-blk-retry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bId = btn.getAttribute('data-blk-retry');
        uiState.blankInputs[bId] = '';
        callbacks.onClearBlank(bId);
      });
    });

    container.querySelectorAll('[data-tf-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-tf-opt').split('|');
        var tId = parts[0];
        var val = parts[1] === 'true';
        var item = qBank.TRUE_FALSE.filter(function (x) { return x.id === tId; })[0];
        uiState.tfChoices[tId] = val;
        callbacks.onRecordTf(tId, item && item.isTrue === val);
      });
    });
    container.querySelectorAll('[data-tf-retry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tId = btn.getAttribute('data-tf-retry');
        delete uiState.tfChoices[tId];
        callbacks.onClearTf(tId);
      });
    });

    container.querySelectorAll('[data-sq-text]').forEach(function (ta) {
      ta.addEventListener('input', function () {
        uiState.shortAnswers[ta.getAttribute('data-sq-text')] = ta.value;
      });
    });
    container.querySelectorAll('[data-sq-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-sq-toggle');
        uiState.shortShown[id] = !uiState.shortShown[id];
        renderPracticeView(container, category, chapterFilter, progress, callbacks);
      });
    });
    container.querySelectorAll('[data-sq-done]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        callbacks.onMarkShort(btn.getAttribute('data-sq-done'));
      });
    });
  }

  function renderExamView(container, chapterFilter, progress, callbacks) {
    var qBank = Pre9Lab.Questions;
    var activeScope = (chapterFilter === 'ch1' || chapterFilter === 'ch2') ? chapterFilter : uiState.examScope;

    var tabs = '<div class="row-wrap">' +
      '<button type="button" class="btn ' + (uiState.examTab === 'exam' ? 'btn-primary' : '') + '" data-ex-tab="exam">Mock Chapter / Full Exam</button>' +
      '<button type="button" class="btn ' + (uiState.examTab === 'apps' ? 'btn-primary' : '') + '" data-ex-tab="apps">Application-Based Scenarios (' + qBank.APPLICATIONS.filter(function (a) { return chapterFilter === 'all' || a.chapter === chapterFilter; }).length + ')</button>' +
    '</div>';

    var body = '';
    if (uiState.examTab === 'apps') {
      var apps = qBank.APPLICATIONS.filter(function (a) { return chapterFilter === 'all' || a.chapter === chapterFilter; });
      body = '<div class="stack">';
      apps.forEach(function (a, idx) {
        var answered = Object.prototype.hasOwnProperty.call(progress.appResults, a.id);
        var chosen = uiState.appChoices[a.id];
        body += '<article class="card stack-sm">' +
          '<div class="meta-line"><span>Scenario ' + (idx + 1) + '</span> · <span>' + (a.chapter === 'ch1' ? 'Chapter 1' : 'Ch 2 · p. 39') + '</span> · <span>' + esc(a.context) + '</span> · <span>' + esc(a.topic) + '</span></div>' +
          '<div class="notice">' + esc(a.scenario) + '</div>' +
          '<div style="font-weight:600;">' + esc(a.problemQuestion) + '</div>' +
          '<div class="stack-sm">' + a.options.map(function (o, oIdx) {
            var cls = '';
            if (answered) {
              if (o === a.correctOption) cls = 'correct';
              else if (chosen === o) cls = 'incorrect';
            }
            return '<button type="button" class="option-btn ' + cls + '" data-app-opt="' + a.id + '|' + oIdx + '">' + esc(o) + '</button>';
          }).join('') + '</div>' +
          (answered ? '<div class="notice ' + (progress.appResults[a.id] ? 'correct' : 'incorrect') + '">' +
            '<div class="row-between"><strong>' + (progress.appResults[a.id] ? '✓ Correct!' : '✕ Incorrect') + '</strong>' +
            '<button type="button" class="btn" style="min-height:32px;padding:4px 10px;" data-app-retry="' + a.id + '">Retry</button></div>' +
            '<div style="margin-top:6px;">' + esc(a.solutionExplanation) + '</div></div>' : '') +
        '</article>';
      });
      body += '</div>';
    } else {
      var mcqs = qBank.MCQS.filter(function (m) { return activeScope === 'all' || m.chapter === activeScope; }).slice(0, 8);
      var blanks = qBank.BLANKS.filter(function (b) { return activeScope === 'all' || b.chapter === activeScope; }).slice(0, 4);
      var tfs = qBank.TRUE_FALSE.filter(function (t) { return activeScope === 'all' || t.chapter === activeScope; }).slice(0, 4);
      var total = mcqs.length + blanks.length + tfs.length;
      var earned = 0;

      if (uiState.examSubmitted) {
        mcqs.forEach(function (m) { if (uiState.examMcq[m.id] === m.correctIndex) earned++; });
        blanks.forEach(function (b) {
          var v = normText(uiState.examBlank[b.id]);
          if (b.acceptedVariations.some(function (a) { return normText(a) === v; })) earned++;
        });
        tfs.forEach(function (t) { if (uiState.examTf[t.id] === t.isTrue) earned++; });
      }
      var pct = total > 0 ? Math.round((earned / total) * 100) : 0;

      body = '<div class="card stack-sm">' +
        '<div class="row-between"><strong>Select Exam Paper Scope:</strong>' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn ' + (activeScope === 'all' ? 'btn-primary' : '') + '" data-ex-scope="all">Full Syllabus (Ch 1 + Ch 2 p. 39)</button>' +
          '<button type="button" class="btn ' + (activeScope === 'ch1' ? 'btn-primary' : '') + '" data-ex-scope="ch1">Chapter 1 Test</button>' +
          '<button type="button" class="btn ' + (activeScope === 'ch2' ? 'btn-primary' : '') + '" data-ex-scope="ch2">Chapter 2 (p. 39) Test</button>' +
        '</div></div>' +
        (uiState.examSubmitted ? '<div class="notice ' + (pct >= 60 ? 'correct' : 'warn') + '">' +
          '<strong>Result: ' + earned + ' / ' + total + ' (' + pct + '%)</strong> — Recorded in My Progress.' +
          ' <button type="button" class="btn" style="margin-left:10px;" data-ex-retake="1">Retake Exam</button></div>' : '') +
      '</div>';

      body += '<div class="card stack-sm"><h3 class="h3-title">Part A: MCQs (' + mcqs.length + ' Marks)</h3>';
      mcqs.forEach(function (m, i) {
        var ch = uiState.examMcq[m.id];
        body += '<div class="card-muted"><div style="font-weight:600;">' + (i + 1) + '. ' + esc(m.question) + '</div><div class="grid-2" style="margin-top:8px;">' +
          m.options.map(function (o, oi) {
            var cl = ch === oi ? 'selected' : '';
            if (uiState.examSubmitted) {
              if (oi === m.correctIndex) cl = 'correct';
              else if (ch === oi) cl = 'incorrect';
            }
            return '<button type="button" class="option-btn ' + cl + '" data-ex-mcq="' + m.id + '|' + oi + '">' + String.fromCharCode(65 + oi) + '. ' + esc(o) + '</button>';
          }).join('') + '</div>' +
          (uiState.examSubmitted ? '<div class="meta-line" style="margin-top:6px;">' + esc(m.explanation) + '</div>' : '') +
        '</div>';
      });
      body += '</div>';

      body += '<div class="card stack-sm"><h3 class="h3-title">Part B: Fill in the Blanks (' + blanks.length + ' Marks)</h3>';
      blanks.forEach(function (b, i) {
        var val = uiState.examBlank[b.id] || '';
        var ok = b.acceptedVariations.some(function (a) { return normText(a) === normText(val); });
        body += '<div class="card-muted"><div style="font-weight:600;">' + (i + 1) + '. ' + esc(b.promptBefore) + ' _______ ' + esc(b.promptAfter) + '</div>' +
          '<input type="text" class="input-field" style="max-width:340px;margin-top:8px;" data-ex-blk="' + b.id + '" value="' + esc(val) + '" placeholder="Type answer..." />' +
          (uiState.examSubmitted ? '<div class="notice ' + (ok ? 'correct' : 'incorrect') + '" style="margin-top:8px;">' + (ok ? '✓ Correct' : '✕ Answer: ' + esc(b.answer)) + '</div>' : '') +
        '</div>';
      });
      body += '</div>';

      body += '<div class="card stack-sm"><h3 class="h3-title">Part C: True / False (' + tfs.length + ' Marks)</h3>';
      tfs.forEach(function (t, i) {
        var ch = uiState.examTf[t.id];
        body += '<div class="card-muted"><div style="font-weight:600;">' + (i + 1) + '. ' + esc(t.statement) + '</div><div class="row-wrap" style="margin-top:8px;">' +
          [true, false].map(function (fl) {
            var cl = ch === fl ? 'selected' : '';
            if (uiState.examSubmitted) {
              if (fl === t.isTrue) cl = 'correct';
              else if (ch === fl) cl = 'incorrect';
            }
            return '<button type="button" class="btn ' + cl + '" data-ex-tf="' + t.id + '|' + fl + '">' + (fl ? 'True' : 'False') + '</button>';
          }).join('') + '</div>' +
          (uiState.examSubmitted ? '<div class="meta-line" style="margin-top:6px;">' + esc(t.explanation) + '</div>' : '') +
        '</div>';
      });
      body += '</div>';

      if (!uiState.examSubmitted) {
        body += '<div class="row-wrap"><button type="button" class="btn btn-primary" data-ex-submit="1">Submit &amp; Grade Exam (' + total + ' Marks)</button></div>';
      }
    }

    container.innerHTML = '<div class="stack"><div class="card row-between"><div><div class="meta-line">Graded Assessment</div><h2 class="h2-title">Examination Practice &amp; Applications</h2></div>' + tabs + '</div>' + body + '</div>';

    container.querySelectorAll('[data-ex-tab]').forEach(function (b) { b.addEventListener('click', function () { uiState.examTab = b.getAttribute('data-ex-tab'); renderExamView(container, chapterFilter, progress, callbacks); }); });
    container.querySelectorAll('[data-ex-scope]').forEach(function (b) {
      b.addEventListener('click', function () {
        var newScope = b.getAttribute('data-ex-scope');
        uiState.examScope = newScope;
        uiState.examSubmitted = false; uiState.examMcq = {}; uiState.examBlank = {}; uiState.examTf = {};
        if (callbacks.onChangeChapterFilter) {
          callbacks.onChangeChapterFilter(newScope);
        } else {
          renderExamView(container, newScope, progress, callbacks);
        }
      });
    });
    container.querySelectorAll('[data-ex-mcq]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (uiState.examSubmitted) return;
        var p = b.getAttribute('data-ex-mcq').split('|');
        uiState.examMcq[p[0]] = Number(p[1]);
        renderExamView(container, chapterFilter, progress, callbacks);
      });
    });
    container.querySelectorAll('[data-ex-blk]').forEach(function (inp) {
      inp.addEventListener('input', function () { uiState.examBlank[inp.getAttribute('data-ex-blk')] = inp.value; });
    });
    container.querySelectorAll('[data-ex-tf]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (uiState.examSubmitted) return;
        var p = b.getAttribute('data-ex-tf').split('|');
        uiState.examTf[p[0]] = p[1] === 'true';
        renderExamView(container, chapterFilter, progress, callbacks);
      });
    });
    container.querySelectorAll('[data-ex-submit]').forEach(function (b) {
      b.addEventListener('click', function () {
        uiState.examSubmitted = true;
        var mcqs = qBank.MCQS.filter(function (m) { return activeScope === 'all' || m.chapter === activeScope; }).slice(0, 8);
        var blanks = qBank.BLANKS.filter(function (bl) { return activeScope === 'all' || bl.chapter === activeScope; }).slice(0, 4);
        var tfs = qBank.TRUE_FALSE.filter(function (t) { return activeScope === 'all' || t.chapter === activeScope; }).slice(0, 4);
        var sc = 0;
        mcqs.forEach(function (m) { if (uiState.examMcq[m.id] === m.correctIndex) sc++; });
        blanks.forEach(function (bl) { if (bl.acceptedVariations.some(function (a) { return normText(a) === normText(uiState.examBlank[bl.id]); })) sc++; });
        tfs.forEach(function (t) { if (uiState.examTf[t.id] === t.isTrue) sc++; });
        var tot = mcqs.length + blanks.length + tfs.length;
        var scopeLabel = activeScope === 'ch1' ? 'Chapter 1 Test' : (activeScope === 'ch2' ? 'Chapter 2 (p. 39) Test' : 'Full Syllabus Exam');
        callbacks.onSaveExam({ scopeLabel: scopeLabel, score: sc, total: tot, percentage: tot ? Math.round((sc / tot) * 100) : 0, timestamp: new Date().toLocaleDateString() });
      });
    });
    container.querySelectorAll('[data-ex-retake]').forEach(function (b) {
      b.addEventListener('click', function () {
        uiState.examSubmitted = false; uiState.examMcq = {}; uiState.examBlank = {}; uiState.examTf = {};
        renderExamView(container, chapterFilter, progress, callbacks);
      });
    });
    container.querySelectorAll('[data-app-opt]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-app-opt').split('|');
        var id = parts[0];
        var optIdx = Number(parts[1]);
        var item = qBank.APPLICATIONS.filter(function (a) { return a.id === id; })[0];
        var opt = item && item.options[optIdx];
        if (!opt) return;
        uiState.appChoices[id] = opt;
        callbacks.onRecordApp(id, item.correctOption === opt);
      });
    });
    container.querySelectorAll('[data-app-retry]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-app-retry');
        delete uiState.appChoices[id];
        callbacks.onClearApp(id);
      });
    });
  }

  function renderDictionaryView(container, chapterFilter, progress, callbacks) {
    var glossary = Pre9Lab.Content.GLOSSARY.filter(function (g) {
      var chOk = chapterFilter === 'all' || g.chapter === chapterFilter;
      var q = normText(uiState.dictSearch);
      var sOk = !q || normText(g.term).indexOf(q) !== -1 || normText(g.simpleDefinition).indexOf(q) !== -1 || normText(g.practicalExample).indexOf(q) !== -1;
      return chOk && sOk;
    });
    var pairs = Pre9Lab.Questions.DICT_QUIZ_PAIRS;

    var tabs = '<div class="row-wrap">' +
      '<button type="button" class="btn ' + (uiState.dictView === 'az' ? 'btn-primary' : '') + '" data-dict-view="az">Alphabetical (A–Z)</button>' +
      '<button type="button" class="btn ' + (uiState.dictView === 'chapter' ? 'btn-primary' : '') + '" data-dict-view="chapter">By Chapter</button>' +
      '<button type="button" class="btn ' + (uiState.dictView === 'quiz' ? 'btn-primary' : '') + '" data-dict-view="quiz">Test Your Knowledge</button>' +
    '</div>';

    var body = '';
    if (uiState.dictView === 'quiz') {
      var mScore = 0;
      pairs.forEach(function (p) { if (uiState.dictMatchAns[p.id] === p.term) mScore++; });
      var wordOk = normText(uiState.dictExtraWord) === 'program counter' || normText(uiState.dictExtraWord) === 'pc';
      body = '<div class="card stack-sm"><h3 class="h3-title">1. Match Technical Terms with Definitions</h3>' +
        '<div class="row-wrap">' + pairs.map(function (p) {
          return '<button type="button" class="btn ' + (uiState.dictQuizSel === p.term ? 'btn-primary' : '') + '" data-dq-term="' + esc(p.term) + '">' + esc(p.term) + '</button>';
        }).join('') + '</div><div class="stack-sm">';
      pairs.forEach(function (p) {
        var cur = uiState.dictMatchAns[p.id] || '';
        var ok = uiState.dictQuizChecked && cur === p.term;
        body += '<div class="card-muted row-between"><span>' + esc(p.definition) + '</span>' +
          '<button type="button" class="btn ' + (uiState.dictQuizChecked ? (ok ? 'btn-success' : 'btn-danger') : '') + '" data-dq-slot="' + p.id + '">' +
          (cur ? esc(cur) : 'Assign Selected Term') + '</button></div>';
      });
      body += '</div><div class="card-muted"><label style="font-weight:600;">2. Fill in the missing term: During Fetching, the _______ holds the memory address of the next instruction.' +
        '<input type="text" class="input-field" style="max-width:300px;margin-top:6px;" id="dq-extra-word" value="' + esc(uiState.dictExtraWord) + '" placeholder="Type term..." /></label>' +
        (uiState.dictQuizChecked ? '<div class="notice ' + (wordOk ? 'correct' : 'incorrect') + '" style="margin-top:8px;">' + (wordOk ? '✓ Program Counter (PC)!' : '✕ Answer: Program Counter (PC)') + '</div>' : '') +
        '</div><div class="row-wrap">' +
          '<button type="button" class="btn btn-primary" data-dq-check="1">Check Quiz</button>' +
          '<button type="button" class="btn" data-dq-reset="1">Reset</button>' +
          (uiState.dictQuizChecked ? '<span class="meta-accent">Score: ' + (mScore + (wordOk ? 1 : 0)) + ' / ' + (pairs.length + 1) + '</span>' : '') +
        '</div></div>';
    } else {
      var list = glossary.slice();
      if (uiState.dictView === 'az') list.sort(function (a, b) { return a.term.localeCompare(b.term); });
      else list.sort(function (a, b) { return a.chapter.localeCompare(b.chapter) || a.term.localeCompare(b.term); });

      body = '<div class="card"><input type="search" class="input-field" id="dict-search-input" value="' + esc(uiState.dictSearch) + '" placeholder="Search term, definition, or example..." /></div>' +
        '<div class="grid-2">' + list.map(function (item) {
          return '<article class="card stack-sm">' +
            '<div class="meta-line"><span>' + (item.chapter === 'ch1' ? 'Chapter 1' : 'Ch 2 · p. 39') + '</span> · <span>' + esc(item.sectionRef) + '</span></div>' +
            '<h3 class="h3-title">' + esc(item.term) + '</h3>' +
            '<div style="font-size:0.9rem;"><strong>Simple Definition:</strong> ' + esc(item.simpleDefinition) + '</div>' +
            '<div style="font-size:0.86rem;color:var(--text-muted);"><strong>Technical:</strong> ' + esc(item.technicalExplanation) + '</div>' +
            '<div class="notice"><strong>Example:</strong> ' + esc(item.practicalExample) + '<br><strong>Related:</strong> ' + esc(item.relatedTerm) + '</div>' +
          '</article>';
        }).join('') + '</div>';
    }

    container.innerHTML = '<div class="stack"><div class="card row-between"><div><div class="meta-line">' + glossary.length + ' Approved Glossary Terms · Best Quiz Score: ' + (progress.dictionaryMatchedCount || 0) + '</div><h2 class="h2-title">Terminology Dictionary</h2></div>' + tabs + '</div>' + body + '</div>';

    container.querySelectorAll('[data-dict-view]').forEach(function (b) { b.addEventListener('click', function () { uiState.dictView = b.getAttribute('data-dict-view'); renderDictionaryView(container, chapterFilter, progress, callbacks); }); });
    var search = container.querySelector('#dict-search-input');
    if (search) {
      search.addEventListener('input', function () {
        uiState.dictSearch = search.value;
        renderDictionaryView(container, chapterFilter, progress, callbacks);
        var nextSearch = container.querySelector('#dict-search-input');
        if (nextSearch) { nextSearch.focus(); nextSearch.setSelectionRange(nextSearch.value.length, nextSearch.value.length); }
      });
    }
    container.querySelectorAll('[data-dq-term]').forEach(function (b) { b.addEventListener('click', function () { uiState.dictQuizSel = b.getAttribute('data-dq-term'); renderDictionaryView(container, chapterFilter, progress, callbacks); }); });
    container.querySelectorAll('[data-dq-slot]').forEach(function (b) { b.addEventListener('click', function () { if (uiState.dictQuizSel) { uiState.dictMatchAns[b.getAttribute('data-dq-slot')] = uiState.dictQuizSel; uiState.dictQuizChecked = false; renderDictionaryView(container, chapterFilter, progress, callbacks); } }); });
    var extra = container.querySelector('#dq-extra-word');
    if (extra) extra.addEventListener('input', function () { uiState.dictExtraWord = extra.value; uiState.dictQuizChecked = false; });
    container.querySelectorAll('[data-dq-check]').forEach(function (b) {
      b.addEventListener('click', function () {
        uiState.dictQuizChecked = true;
        var mScore = 0;
        pairs.forEach(function (p) { if (uiState.dictMatchAns[p.id] === p.term) mScore++; });
        callbacks.onDictionaryMatched(mScore);
      });
    });
    container.querySelectorAll('[data-dq-reset]').forEach(function (b) {
      b.addEventListener('click', function () { uiState.dictMatchAns = {}; uiState.dictQuizSel = ''; uiState.dictExtraWord = ''; uiState.dictQuizChecked = false; renderDictionaryView(container, chapterFilter, progress, callbacks); });
    });
  }

  function renderExamplesView(container, chapterFilter, progress, callbacks) {
    var contexts = ['All', 'School', 'Home', 'Mobile Phones', 'Computers', 'Offices'];
    var list = Pre9Lab.Content.REAL_LIFE_EXAMPLES.filter(function (ex) {
      var chOk = chapterFilter === 'all' || ex.chapter === chapterFilter;
      var ctxOk = uiState.exContext === 'All' || ex.context === uiState.exContext;
      return chOk && ctxOk;
    });

    var filters = '<div class="row-wrap">' + contexts.map(function (c) {
      return '<button type="button" class="btn ' + (uiState.exContext === c ? 'btn-primary' : '') + '" style="min-height:36px;padding:6px 12px;" data-ex-ctx="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('') + '</div>';

    var cards = '<div class="grid-2">' + list.map(function (ex) {
      var chosen = uiState.exChoices[ex.id];
      var reviewed = progress.examplesReviewedIds.indexOf(ex.id) !== -1;
      return '<article class="card stack-sm">' +
        '<div class="meta-line"><span>' + (ex.chapter === 'ch1' ? 'Chapter 1' : 'Ch 2 · p. 39') + '</span> · <span>' + esc(ex.context) + '</span> · <span>' + esc(ex.topic) + '</span>' +
        (reviewed ? '<span class="meta-accent">· ✓ Checked</span>' : '') + '</div>' +
        '<h3 class="h3-title">' + esc(ex.title) + '</h3>' +
        '<p class="lead">' + esc(ex.scenario) + '</p>' +
        '<div class="notice"><strong>Textbook Link:</strong> ' + esc(ex.explanation) + '</div>' +
        '<div style="font-weight:600;font-size:0.88rem;">Quick Check: ' + esc(ex.quickCheckPrompt) + '</div>' +
        '<div class="stack-sm">' + ex.quickCheckOptions.map(function (opt, oIdx) {
          var cls = '';
          if (chosen) {
            if (opt === ex.quickCheckAnswer) cls = 'correct';
            else if (chosen === opt) cls = 'incorrect';
          }
          return '<button type="button" class="option-btn ' + cls + '" data-ex-ans="' + ex.id + '|' + oIdx + '">' + esc(opt) + '</button>';
        }).join('') + '</div>' +
      '</article>';
    }).join('') + '</div>';

    container.innerHTML = '<div class="stack"><div class="card row-between"><div><div class="meta-line">Everyday Contexts</div><h2 class="h2-title">Real-Life Examples</h2></div>' + filters + '</div>' + cards + '</div>';

    container.querySelectorAll('[data-ex-ctx]').forEach(function (b) { b.addEventListener('click', function () { uiState.exContext = b.getAttribute('data-ex-ctx'); renderExamplesView(container, chapterFilter, progress, callbacks); }); });
    container.querySelectorAll('[data-ex-ans]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-ex-ans').split('|');
        var exId = parts[0];
        var optIdx = Number(parts[1]);
        var exItem = Pre9Lab.Content.REAL_LIFE_EXAMPLES.filter(function (item) { return item.id === exId; })[0];
        if (!exItem || !exItem.quickCheckOptions[optIdx]) return;
        uiState.exChoices[exId] = exItem.quickCheckOptions[optIdx];
        callbacks.onExampleReviewed(exId);
      });
    });
  }

  function renderProgressView(container, progress, ch1Summary, ch2Summary, onResetAll) {
    var content = Pre9Lab.Content;
    var qBank = Pre9Lab.Questions;
    var sims = Pre9Lab.Simulations;
    var storageWarn = Pre9Lab.Progress.getStorageStatus ? Pre9Lab.Progress.getStorageStatus() : '';
    var totalUnits = ch1Summary.totalUnits + ch2Summary.totalUnits;
    var doneUnits = ch1Summary.completedUnits + ch2Summary.completedUnits;
    var overallPct = totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0;

    function rowBar(label, done, tot) {
      var p = tot ? Math.round((done / tot) * 100) : 0;
      return '<div class="card-muted">' +
        '<div class="row-between" style="font-size:0.88rem;font-weight:600;"><span>' + esc(label) + '</span><span>' + done + ' / ' + tot + ' (' + p + '%)</span></div>' +
        '<div class="progress-track" style="margin-top:8px;"><div class="progress-fill ' + (p === 100 ? 'success' : '') + '" style="width:' + p + '%;"></div></div>' +
      '</div>';
    }

    var diagDone = Object.keys(progress.diagramScores || {}).filter(function (id) { return progress.diagramScores[id].earned > 0; }).length;
    var mcqDone = Object.keys(progress.mcqResults || {}).length;
    var blkDone = Object.keys(progress.blankResults || {}).length;
    var tfDone = Object.keys(progress.tfResults || {}).length;
    var appDone = Object.keys(progress.appResults || {}).length;

    var historyHtml = progress.examHistory && progress.examHistory.length
      ? '<div class="table-wrap"><table><thead><tr><th>Exam Scope</th><th>Score</th><th>Percentage</th><th>Date</th></tr></thead><tbody>' +
        progress.examHistory.slice().reverse().map(function (h) {
          return '<tr><td>' + esc(h.scopeLabel) + '</td><td>' + h.score + ' / ' + h.total + '</td><td><strong>' + h.percentage + '%</strong></td><td>' + esc(h.timestamp) + '</td></tr>';
        }).join('') + '</tbody></table></div>'
      : '<div class="notice">No graded mock exams submitted yet. Use Examination Practice to record your score!</div>';

    container.innerHTML = '<div class="stack">' +
      (storageWarn ? '<div class="notice warn"><strong>Storage Warning:</strong> ' + esc(storageWarn) + '</div>' : '') +
      '<div class="card row-between"><div><div class="meta-line">Saved Automatically in Browser Storage</div><h2 class="h2-title">My Learning Progress</h2></div>' +
      (uiState.confirmReset
        ? '<div class="row-wrap"><span class="meta-line">Clear all saved progress?</span><button type="button" class="btn btn-danger" id="prog-confirm-reset">Yes, Reset Everything</button><button type="button" class="btn" id="prog-cancel-reset">Cancel</button></div>'
        : '<button type="button" class="btn" id="prog-ask-reset">Reset Progress</button>') +
      '</div>' +
      '<div class="grid-3">' +
        '<div class="card"><div class="meta-line">Overall Syllabus</div><div class="h2-title">' + overallPct + '%</div><div class="progress-track" style="margin-top:8px;"><div class="progress-fill" style="width:' + overallPct + '%;"></div></div></div>' +
        '<div class="card"><div class="meta-line">Chapter 1 (Complete)</div><div class="h2-title">' + ch1Summary.percentage + '%</div><div class="progress-track" style="margin-top:8px;"><div class="progress-fill" style="width:' + ch1Summary.percentage + '%;"></div></div></div>' +
        '<div class="card"><div class="meta-line">Chapter 2 (Page 39 Only)</div><div class="h2-title">' + ch2Summary.percentage + '%</div><div class="progress-track" style="margin-top:8px;"><div class="progress-fill" style="width:' + ch2Summary.percentage + '%;"></div></div></div>' +
      '</div>' +
      '<div class="card stack-sm"><h3 class="h3-title">Activity Breakdown</h3><div class="grid-2">' +
        rowBar('Study Notes Read', progress.notesReadIds.length, content.STUDY_NOTES.length) +
        rowBar('Interactive Simulations Explored', progress.simsExploredIds.length, sims.SIM_LIST.length) +
        rowBar('Diagram Labelling Activities', diagDone, sims.DIAGRAMS.length) +
        rowBar('MCQs Answered', mcqDone, qBank.MCQS.length) +
        rowBar('Fill in the Blanks Answered', blkDone, qBank.BLANKS.length) +
        rowBar('True / False Answered', tfDone, qBank.TRUE_FALSE.length) +
        rowBar('Short Questions Practised', progress.shortReviewedIds.length, qBank.SHORT_QUESTIONS.length) +
        rowBar('Application Scenarios Solved', appDone, qBank.APPLICATIONS.length) +
      '</div></div>' +
      '<div class="card stack-sm"><h3 class="h3-title">Mock Exam Attempt History</h3>' + historyHtml + '</div>' +
    '</div>';

    var askBtn = container.querySelector('#prog-ask-reset');
    if (askBtn) askBtn.addEventListener('click', function () { uiState.confirmReset = true; renderProgressView(container, progress, ch1Summary, ch2Summary, onResetAll); });
    var cancelBtn = container.querySelector('#prog-cancel-reset');
    if (cancelBtn) cancelBtn.addEventListener('click', function () { uiState.confirmReset = false; renderProgressView(container, progress, ch1Summary, ch2Summary, onResetAll); });
    var confirmBtn = container.querySelector('#prog-confirm-reset');
    if (confirmBtn) confirmBtn.addEventListener('click', function () { uiState.confirmReset = false; onResetAll(); });
  }

  Pre9Lab.Assessments = {
    renderPracticeView: renderPracticeView,
    renderExamView: renderExamView,
    renderDictionaryView: renderDictionaryView,
    renderExamplesView: renderExamplesView,
    renderProgressView: renderProgressView
  };
})(window);
