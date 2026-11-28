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

  var MODULES = [
    { id: 'welcome', label: '1. Welcome', desc: 'Dashboard overview & quick launchers' },
    { id: 'chapters', label: '2. Chapters', desc: 'Chapter 1 (Complete) & Chapter 2 (p. 39)' },
    { id: 'notes', label: '3. Study Notes', desc: 'Textbook definitions, differences & exam tips' },
    { id: 'simulations', label: '4. Simulations', desc: '8 interactive demos & practice labs' },
    { id: 'examples', label: '5. Real-Life Examples', desc: 'School, home, mobile, PC & office scenarios' },
    { id: 'dictionary', label: '6. Dictionary', desc: '23 glossary terms A–Z, by chapter & quiz' },
    { id: 'diagrams', label: '7. Diagram Labelling', desc: '4 SVG textbook diagram-labelling activities' },
    { id: 'mcqs', label: '8. MCQ Practice', desc: '18 exam-style multiple choice questions' },
    { id: 'blanks', label: '9. Fill in Blanks', desc: '14 terminology blanks with variation matching' },
    { id: 'truefalse', label: '10. True / False', desc: '12 statements with false explanations' },
    { id: 'shortquestions', label: '11. Short Questions', desc: '12 model answers & marking points' },
    { id: 'exam', label: '12. Exam & Scenarios', desc: 'Graded chapter tests & lab scenarios' },
    { id: 'progress', label: '13. My Progress', desc: 'Completion tracker & mock exam history' }
  ];

  var state = {
    activeSection: 'welcome',
    chapterFilter: 'all',
    hubChapter: 'ch1',
    activeNoteId: 'note-1-1',
    activeSimId: 'sim1-system-ipo',
    simMode: 'demo',
    activeDiagramId: 'fig1-1',
    progress: Pre9Lab.Progress.loadProgress()
  };

  function persistAndRender() {
    Pre9Lab.Progress.saveProgress(state.progress);
    renderApp();
  }

  function addUnique(arr, id) {
    if (arr.indexOf(id) === -1) arr.push(id);
  }

  function syncChrome() {
    var tabsHost = document.getElementById('module-tabs');
    if (tabsHost) {
      tabsHost.innerHTML = MODULES.map(function (m) {
        return '<button type="button" class="tab-btn ' + (state.activeSection === m.id ? 'active' : '') + '" data-tab="' + m.id + '">' + esc(m.label) + '</button>';
      }).join('');
      tabsHost.querySelectorAll('[data-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.activeSection = btn.getAttribute('data-tab');
          renderApp();
        });
      });
    }

    document.querySelectorAll('.nav-link[data-nav]').forEach(function (link) {
      var target = link.getAttribute('data-nav');
      var isLearn = ['notes', 'simulations', 'examples', 'dictionary', 'diagrams'].indexOf(state.activeSection) !== -1;
      var isPractice = ['mcqs', 'blanks', 'truefalse', 'shortquestions', 'exam'].indexOf(state.activeSection) !== -1;
      var active = (target === state.activeSection) || (target === 'notes' && isLearn) || (target === 'mcqs' && isPractice);
      link.classList.toggle('active', active);
    });

    document.querySelectorAll('#chapter-filter-group .filter-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-chapter') === state.chapterFilter);
    });
  }

  function renderWelcomeDashboard(root, ch1Sum, ch2Sum) {
    var totalU = ch1Sum.totalUnits + ch2Sum.totalUnits;
    var doneU = ch1Sum.completedUnits + ch2Sum.completedUnits;
    var overallPct = totalU ? Math.round((doneU / totalU) * 100) : 0;

    var cardsHtml = MODULES.slice(1).map(function (m) {
      return '<button type="button" class="dashboard-card" data-go-sec="' + m.id + '">' +
        '<div><div class="meta-accent" style="font-size:0.78rem;">Module</div>' +
        '<div class="h3-title" style="margin-top:4px;">' + esc(m.label) + '</div>' +
        '<p class="lead" style="font-size:0.84rem;margin-top:4px;">' + esc(m.desc) + '</p></div>' +
        '<div class="meta-accent" style="font-size:0.82rem;">Open →</div>' +
      '</button>';
    }).join('');

    root.innerHTML = '<div class="stack">' +
      '<section class="card">' +
        '<div class="row-between" style="align-items:flex-start;">' +
          '<div style="max-width:740px;">' +
            '<div class="row-wrap" style="margin-bottom:8px;">' +
              '<img src="./assets/images/lab-badge.svg" alt="" width="40" height="40" class="brand-logo" />' +
              '<span class="meta-line">Pakistani Pre-9th Computer Science · GitHub Pages Ready · Zero Login</span>' +
            '</div>' +
            '<h1 class="h1-hero">Pre-9th Computer Science Interactive Learning Lab</h1>' +
            '<p class="tagline">Understand. Explore. Practise. Achieve.</p>' +
            '<p class="lead">Master every approved concept from <strong>Chapter 1 (Complete)</strong> and <strong>Chapter 2: Importance of Troubleshooting (Page 39 only)</strong> through structured study notes, 8 interactive simulations, 4 SVG diagram-labelling activities, and auto-graded practice exams.</p>' +
          '</div>' +
          '<div class="card-muted" style="min-width:220px;">' +
            '<div class="meta-line">Overall Syllabus Progress</div>' +
            '<div class="h2-title" style="margin:4px 0;">' + overallPct + '% Completed</div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + overallPct + '%;"></div></div>' +
            '<div class="meta-line" style="margin-top:6px;">' + doneU + ' of ' + totalU + ' revision units</div>' +
          '</div>' +
        '</div>' +
        '<div class="row-wrap" style="margin-top:16px;">' +
          '<button type="button" class="btn btn-primary" data-go-sec="chapters">Open Chapter Hub</button>' +
          '<button type="button" class="btn" data-go-sec="simulations">Launch Simulations</button>' +
          '<button type="button" class="btn" data-go-sec="exam">Take Chapter Test</button>' +
        '</div>' +
      '</section>' +

      '<section class="grid-2">' +
        '<article class="card stack-sm">' +
          '<div class="meta-line">Chapter 1 · Complete Chapter · Textbook pp. 1–24</div>' +
          '<h2 class="h2-title">Introduction to Computational Systems</h2>' +
          '<p class="lead">Covers Systems &amp; IPO (1.1), Software Bridge (1.2), Von Neumann Architecture &amp; CPU Cycle (1.3), Number Systems (1.4), Data Representation &amp; 2\'s Complement (1.5), Binary Arithmetic (1.6), and ASCII/Unicode/Storage (1.7).</p>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + ch1Sum.percentage + '%;"></div></div>' +
          '<div class="row-between"><span class="meta-line">' + ch1Sum.percentage + '% (' + ch1Sum.completedUnits + '/' + ch1Sum.totalUnits + ')</span>' +
          '<button type="button" class="btn btn-primary" data-open-hub="ch1">Explore Chapter 1</button></div>' +
        '</article>' +
        '<article class="card stack-sm">' +
          '<div class="meta-line">Chapter 2 · Strictly Scoped · Textbook Page 39 Only</div>' +
          '<h2 class="h2-title">Importance of Troubleshooting</h2>' +
          '<p class="lead">Focused strictly on the six Page 39 troubleshooting benefits: Preventing Downtime, Ensuring Data Integrity, Improving Security (CIA), Enhancing Performance, Extending Equipment Life, and Saving Costs.</p>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + ch2Sum.percentage + '%;"></div></div>' +
          '<div class="row-between"><span class="meta-line">' + ch2Sum.percentage + '% (' + ch2Sum.completedUnits + '/' + ch2Sum.totalUnits + ')</span>' +
          '<button type="button" class="btn btn-primary" data-open-hub="ch2">Explore Chapter 2 (p. 39)</button></div>' +
        '</article>' +
      '</section>' +

      '<section class="stack-sm">' +
        '<h2 class="h2-title">All Learning &amp; Revision Modules</h2>' +
        '<div class="grid-4">' + cardsHtml + '</div>' +
      '</section>' +
    '</div>';

    root.querySelectorAll('[data-go-sec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeSection = btn.getAttribute('data-go-sec');
        renderApp();
      });
    });
    root.querySelectorAll('[data-open-hub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.hubChapter = btn.getAttribute('data-open-hub');
        state.chapterFilter = state.hubChapter;
        state.activeSection = 'chapters';
        renderApp();
      });
    });
  }

  function renderChapterHub(root, ch1Sum, ch2Sum) {
    var ch = state.hubChapter;
    var summary = ch === 'ch1' ? ch1Sum : ch2Sum;
    var notes = Pre9Lab.Content.STUDY_NOTES.filter(function (n) { return n.chapter === ch; });
    var terms = Pre9Lab.Content.GLOSSARY.filter(function (g) { return g.chapter === ch; });
    var examples = Pre9Lab.Content.REAL_LIFE_EXAMPLES.filter(function (e) { return e.chapter === ch; });
    var sims = Pre9Lab.Simulations.SIM_LIST.filter(function (s) { return s.chapter === ch; });
    var diags = Pre9Lab.Simulations.DIAGRAMS.filter(function (d) { return d.chapter === ch; });
    var objectives = [];
    notes.forEach(function (n) {
      n.learningObjectives.forEach(function (o) { objectives.push(o); });
    });

    root.innerHTML = '<div class="stack">' +
      '<div class="card row-between">' +
        '<div>' +
          '<div class="meta-line">' + (ch === 'ch1' ? 'Chapter 1 · Complete Chapter (pp. 1–24)' : 'Chapter 2 · Strictly Page 39 Only') + '</div>' +
          '<h2 class="h2-title">' + (ch === 'ch1' ? 'Chapter 1: Introduction to Computational Systems' : 'Chapter 2: Importance of Troubleshooting (Page 39)') + '</h2>' +
        '</div>' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn ' + (ch === 'ch1' ? 'btn-primary' : '') + '" data-hub-ch="ch1">Chapter 1</button>' +
          '<button type="button" class="btn ' + (ch === 'ch2' ? 'btn-primary' : '') + '" data-hub-ch="ch2">Chapter 2 · p. 39</button>' +
        '</div>' +
      '</div>' +

      '<div class="card stack-sm">' +
        '<div class="row-between"><strong>Chapter Completion</strong><span>' + summary.percentage + '% (' + summary.completedUnits + ' / ' + summary.totalUnits + ')</span></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + summary.percentage + '%;"></div></div>' +
      '</div>' +

      '<div class="grid-2">' +
        '<div class="card stack-sm">' +
          '<h3 class="h3-title">1. Learning Objectives</h3>' +
          '<ul style="margin:0;padding-left:18px;font-size:0.88rem;">' +
            objectives.slice(0, 6).map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') +
          '</ul>' +
        '</div>' +
        '<div class="card stack-sm">' +
          '<h3 class="h3-title">2. Study Notes (' + notes.length + ' Topics)</h3>' +
          '<div class="stack-sm">' + notes.map(function (n) {
            return '<button type="button" class="option-btn" data-hub-note="' + n.id + '"><strong>' + esc(n.sectionRef) + ':</strong> ' + esc(n.title) + '</button>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="card stack-sm">' +
          '<h3 class="h3-title">3. Key Terminology (' + terms.length + ' Terms)</h3>' +
          '<p class="lead" style="font-size:0.86rem;">' + terms.slice(0, 6).map(function (t) { return esc(t.term); }).join(' · ') + (terms.length > 6 ? ' …' : '') + '</p>' +
          '<button type="button" class="btn" data-hub-go="dictionary">Open Terminology Dictionary</button>' +
        '</div>' +
        '<div class="card stack-sm">' +
          '<h3 class="h3-title">4. Real-Life Examples (' + examples.length + ' Scenarios)</h3>' +
          '<p class="lead" style="font-size:0.86rem;">' + examples.map(function (e) { return esc(e.title); }).join(' · ') + '</p>' +
          '<button type="button" class="btn" data-hub-go="examples">Explore Everyday Examples</button>' +
        '</div>' +
        '<div class="card stack-sm">' +
          '<h3 class="h3-title">5. Interactive Activities (' + sims.length + ' Sims · ' + diags.length + ' Diagrams)</h3>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn btn-primary" data-hub-go="simulations">Open Simulations</button>' +
            '<button type="button" class="btn" data-hub-go="diagrams">Open Diagram Labelling</button>' +
          '</div>' +
        '</div>' +
        '<div class="card stack-sm">' +
          '<h3 class="h3-title">6. Practice Questions &amp; 7. Chapter Test</h3>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn" data-hub-go="mcqs">MCQs</button>' +
            '<button type="button" class="btn" data-hub-go="blanks">Blanks</button>' +
            '<button type="button" class="btn" data-hub-go="truefalse">True/False</button>' +
            '<button type="button" class="btn" data-hub-go="shortquestions">Short Qs</button>' +
            '<button type="button" class="btn btn-primary" data-hub-go="exam">Take Chapter Test</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

    root.querySelectorAll('[data-hub-ch]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.hubChapter = b.getAttribute('data-hub-ch');
        state.chapterFilter = state.hubChapter;
        renderApp();
      });
    });
    root.querySelectorAll('[data-hub-note]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.activeNoteId = b.getAttribute('data-hub-note');
        state.chapterFilter = ch;
        state.activeSection = 'notes';
        renderApp();
      });
    });
    root.querySelectorAll('[data-hub-go]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.chapterFilter = ch;
        state.activeSection = b.getAttribute('data-hub-go');
        renderApp();
      });
    });
  }

  function renderStudyNotesView(root) {
    var notes = Pre9Lab.Content.STUDY_NOTES.filter(function (n) {
      return state.chapterFilter === 'all' || n.chapter === state.chapterFilter;
    });
    var active = notes.filter(function (n) { return n.id === state.activeNoteId; })[0] || notes[0] || Pre9Lab.Content.STUDY_NOTES[0];
    var studied = state.progress.notesReadIds.indexOf(active.id) !== -1;

    var sidebar = '<aside class="card stack-sm"><div class="h3-title">Approved Topics (' + notes.length + ')</div>' +
      notes.map(function (n) {
        var read = state.progress.notesReadIds.indexOf(n.id) !== -1;
        return '<button type="button" class="sidebar-btn ' + (n.id === active.id ? 'active' : '') + '" data-note-pick="' + n.id + '">' +
          '<div class="meta-line"><span>' + esc(n.sectionRef) + '</span>' + (read ? '<span class="meta-accent">· ✓ Studied</span>' : '') + '</div>' +
          '<div style="font-weight:600;font-size:0.86rem;margin-top:2px;">' + esc(n.title) + '</div>' +
        '</button>';
      }).join('') + '</aside>';

    var diffHtml = '';
    if (active.differences) {
      diffHtml = '<div class="stack-sm"><h3 class="h3-title">' + esc(active.differences.heading) + '</h3>' +
        '<div class="table-wrap"><table><thead><tr><th>Aspect</th><th>' + esc(active.differences.leftTitle) + '</th><th>' + esc(active.differences.rightTitle) + '</th></tr></thead><tbody>' +
        active.differences.rows.map(function (r) {
          return '<tr><td><strong>' + esc(r.aspect) + '</strong></td><td>' + esc(r.left) + '</td><td>' + esc(r.right) + '</td></tr>';
        }).join('') + '</tbody></table></div></div>';
    }

    var detail = '<section class="card stack">' +
      '<div class="row-between">' +
        '<div><div class="meta-line"><span>' + esc(active.sectionRef) + '</span> · <span>' + esc(active.pageRef) + '</span></div>' +
        '<h2 class="h2-title">' + esc(active.title) + '</h2></div>' +
        '<button type="button" class="btn ' + (studied ? 'btn-success' : 'btn-primary') + '" id="mark-note-studied">' +
          (studied ? '✓ Studied' : 'Mark Topic Studied') +
        '</button>' +
      '</div>' +

      '<div class="card-muted stack-sm"><h3 class="h3-title">Learning Objectives</h3><ul style="margin:0;padding-left:18px;font-size:0.9rem;">' +
        active.learningObjectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') +
      '</ul></div>' +

      '<div class="grid-2">' +
        '<div class="card-muted"><strong>Simple Explanation</strong><p class="lead" style="margin-top:6px;">' + esc(active.simpleExplanation) + '</p></div>' +
        '<div class="card-muted"><strong>Textbook Definition</strong><p class="lead" style="margin-top:6px;">' + esc(active.textbookDefinition) + '</p></div>' +
      '</div>' +

      '<div class="notice stack-sm">' +
        '<div><strong>Concept:</strong> ' + esc(active.conceptFlow.concept) + '</div>' +
        '<div><strong>How it works:</strong> ' + esc(active.conceptFlow.howItWorks) + '</div>' +
        '<div><strong>Real-life example:</strong> ' + esc(active.conceptFlow.realLifeExample) + '</div>' +
        '<div><strong>Why it matters:</strong> ' + esc(active.conceptFlow.whyItMatters) + '</div>' +
      '</div>' +

      diffHtml +

      '<div class="grid-2">' +
        '<div class="card-muted"><strong>Important Examination Points</strong><ul style="margin:8px 0 0;padding-left:18px;font-size:0.88rem;">' +
          active.examPoints.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="notice warn"><strong>Common Student Misconceptions</strong><ul style="margin:8px 0 0;padding-left:18px;font-size:0.88rem;">' +
          active.misconceptions.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' +
      '</div>' +

      '<div class="notice correct"><strong>Revision Summary:</strong> ' + esc(active.revisionSummary) + '</div>' +
    '</section>';

    root.innerHTML = '<div class="split-layout">' + sidebar + detail + '</div>';

    root.querySelectorAll('[data-note-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.activeNoteId = b.getAttribute('data-note-pick');
        renderStudyNotesView(root);
      });
    });
    var markBtn = root.querySelector('#mark-note-studied');
    if (markBtn) {
      markBtn.addEventListener('click', function () {
        addUnique(state.progress.notesReadIds, active.id);
        persistAndRender();
      });
    }
  }

  function showFatalDiagnostic(root, title, message) {
    if (!root) return;
    root.innerHTML =
      '<div class="card stack-sm">' +
        '<h2 class="h2-title">' + esc(title) + '</h2>' +
        '<div class="notice incorrect"><strong>Diagnostic Details:</strong> ' + esc(message) + '</div>' +
        '<button type="button" class="btn btn-primary" onclick="window.location.reload()">Reload Application</button>' +
      '</div>';
  }

  function renderApp() {
    var root = document.getElementById('app-root');
    if (!root) return;

    try {
      if (!Pre9Lab.Progress || !Pre9Lab.Content || !Pre9Lab.Questions || !Pre9Lab.Simulations || !Pre9Lab.Assessments) {
        showFatalDiagnostic(root, 'Required Module Missing', 'One or more scripts (progress.js, content.js, questions.js, simulations.js, assessments.js) failed to load.');
        return;
      }

      syncChrome();

      var ch1Sum = Pre9Lab.Progress.computeChapterSummary(state.progress, 'ch1');
      var ch2Sum = Pre9Lab.Progress.computeChapterSummary(state.progress, 'ch2');

      var assessmentCallbacks = {
        onRecordMcq: function (id, ok) { state.progress.mcqResults[id] = ok; persistAndRender(); },
        onClearMcq: function (id) { delete state.progress.mcqResults[id]; persistAndRender(); },
        onRecordBlank: function (id, ok) { state.progress.blankResults[id] = ok; persistAndRender(); },
        onClearBlank: function (id) { delete state.progress.blankResults[id]; persistAndRender(); },
        onRecordTf: function (id, ok) { state.progress.tfResults[id] = ok; persistAndRender(); },
        onClearTf: function (id) { delete state.progress.tfResults[id]; persistAndRender(); },
        onMarkShort: function (id) { addUnique(state.progress.shortReviewedIds, id); persistAndRender(); },
        onRecordApp: function (id, ok) { state.progress.appResults[id] = ok; persistAndRender(); },
        onClearApp: function (id) { delete state.progress.appResults[id]; persistAndRender(); },
        onSaveExam: function (attempt) { state.progress.examHistory.push(attempt); persistAndRender(); },
        onExampleReviewed: function (id) { addUnique(state.progress.examplesReviewedIds, id); persistAndRender(); },
        onDictionaryMatched: function (count) {
          if (count > (state.progress.dictionaryMatchedCount || 0)) state.progress.dictionaryMatchedCount = count;
          persistAndRender();
        },
        onChangeChapterFilter: function (scope) {
          state.chapterFilter = scope;
          if (scope === 'ch1' || scope === 'ch2') state.hubChapter = scope;
          renderApp();
        },
        onResetCategory: function (cat) {
          if (cat === 'mcqs') state.progress.mcqResults = {};
          else if (cat === 'blanks') state.progress.blankResults = {};
          else if (cat === 'truefalse') state.progress.tfResults = {};
          else if (cat === 'shortquestions') state.progress.shortReviewedIds = [];
          persistAndRender();
        }
      };

      var sec = state.activeSection;
      if (sec === 'welcome') renderWelcomeDashboard(root, ch1Sum, ch2Sum);
      else if (sec === 'chapters') renderChapterHub(root, ch1Sum, ch2Sum);
      else if (sec === 'notes') renderStudyNotesView(root);
      else if (sec === 'simulations') {
        Pre9Lab.Simulations.renderSimulationsView(root, {
          activeSimId: state.activeSimId,
          simMode: state.simMode,
          chapterFilter: state.chapterFilter,
          exploredIds: state.progress.simsExploredIds
        }, {
          onSelectSim: function (id) { state.activeSimId = id; renderApp(); },
          onChangeMode: function (mode) { state.simMode = mode; renderApp(); },
          onSimExplored: function (id) {
            if (state.progress.simsExploredIds.indexOf(id) === -1) {
              state.progress.simsExploredIds.push(id);
              Pre9Lab.Progress.saveProgress(state.progress);
            }
          }
        });
      } else if (sec === 'diagrams') {
        Pre9Lab.Simulations.renderDiagramsView(root, {
          activeDiagramId: state.activeDiagramId,
          chapterFilter: state.chapterFilter,
          diagramScores: state.progress.diagramScores
        }, {
          onSelectDiagram: function (id) { state.activeDiagramId = id; renderApp(); },
          onDiagramScore: function (id, earned, total) {
            state.progress.diagramScores[id] = { earned: earned, total: total };
            Pre9Lab.Progress.saveProgress(state.progress);
          }
        });
      } else if (sec === 'examples') {
        Pre9Lab.Assessments.renderExamplesView(root, state.chapterFilter, state.progress, assessmentCallbacks);
      } else if (sec === 'dictionary') {
        Pre9Lab.Assessments.renderDictionaryView(root, state.chapterFilter, state.progress, assessmentCallbacks);
      } else if (sec === 'mcqs' || sec === 'blanks' || sec === 'truefalse' || sec === 'shortquestions') {
        Pre9Lab.Assessments.renderPracticeView(root, sec, state.chapterFilter, state.progress, assessmentCallbacks);
      } else if (sec === 'exam') {
        Pre9Lab.Assessments.renderExamView(root, state.chapterFilter, state.progress, assessmentCallbacks);
      } else if (sec === 'progress') {
        Pre9Lab.Assessments.renderProgressView(root, state.progress, ch1Sum, ch2Sum, function () {
          state.progress = Pre9Lab.Progress.resetProgress();
          renderApp();
        });
      }
    } catch (err) {
      if (global.console && global.console.error) global.console.error('[Pre9Lab.App]', err);
      showFatalDiagnostic(root, 'Application Render Error', err && err.message ? err.message : String(err));
    }
  }

  function init() {
    var root = document.getElementById('app-root');
    try {
      document.querySelectorAll('[data-nav]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.activeSection = el.getAttribute('data-nav');
          renderApp();
        });
      });

      document.querySelectorAll('#chapter-filter-group .filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.chapterFilter = btn.getAttribute('data-chapter');
          if (state.chapterFilter === 'ch1' || state.chapterFilter === 'ch2') {
            state.hubChapter = state.chapterFilter;
          }
          renderApp();
        });
      });

      renderApp();
      Pre9Lab.AppReady = true;
    } catch (err) {
      if (global.console && global.console.error) global.console.error('[Pre9Lab.Init]', err);
      showFatalDiagnostic(root, 'Initialization Error', err && err.message ? err.message : String(err));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
