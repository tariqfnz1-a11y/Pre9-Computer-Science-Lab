(function (global) {
  'use strict';

  var STORAGE_KEY = 'pre9th_cs_lab_static_v1';
  var Pre9Lab = global.Pre9Lab || (global.Pre9Lab = {});

  function createEmptyProgress() {
    return {
      notesReadIds: [],
      simsExploredIds: [],
      examplesReviewedIds: [],
      dictionaryMatchedCount: 0,
      diagramScores: {},
      mcqResults: {},
      blankResults: {},
      tfResults: {},
      shortReviewedIds: [],
      appResults: {},
      examHistory: []
    };
  }

  var storageWarning = '';

  function getStorageStatus() {
    return storageWarning;
  }

  function loadProgress() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyProgress();
      var parsed = JSON.parse(raw);
      var base = createEmptyProgress();
      return {
        notesReadIds: Array.isArray(parsed.notesReadIds) ? parsed.notesReadIds : base.notesReadIds,
        simsExploredIds: Array.isArray(parsed.simsExploredIds) ? parsed.simsExploredIds : base.simsExploredIds,
        examplesReviewedIds: Array.isArray(parsed.examplesReviewedIds) ? parsed.examplesReviewedIds : base.examplesReviewedIds,
        dictionaryMatchedCount: typeof parsed.dictionaryMatchedCount === 'number' ? parsed.dictionaryMatchedCount : 0,
        diagramScores: parsed.diagramScores || {},
        mcqResults: parsed.mcqResults || {},
        blankResults: parsed.blankResults || {},
        tfResults: parsed.tfResults || {},
        shortReviewedIds: Array.isArray(parsed.shortReviewedIds) ? parsed.shortReviewedIds : base.shortReviewedIds,
        appResults: parsed.appResults || {},
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : base.examHistory
      };
    } catch (e) {
      storageWarning = 'Saved progress could not be loaded from browser storage (' + (e && e.message ? e.message : 'unavailable') + '). Using a fresh session.';
      if (global.console && global.console.warn) global.console.warn('[Pre9Lab.Progress]', storageWarning);
      return createEmptyProgress();
    }
  }

  function saveProgress(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageWarning = '';
    } catch (e) {
      storageWarning = 'Progress could not be saved to browser storage (' + (e && e.message ? e.message : 'blocked') + ').';
      if (global.console && global.console.warn) global.console.warn('[Pre9Lab.Progress]', storageWarning);
    }
  }

  function resetProgress() {
    var fresh = createEmptyProgress();
    try {
      global.localStorage.removeItem(STORAGE_KEY);
      storageWarning = '';
    } catch (e) {
      storageWarning = 'Saved progress could not be cleared from browser storage (' + (e && e.message ? e.message : 'blocked') + ').';
      if (global.console && global.console.warn) global.console.warn('[Pre9Lab.Progress]', storageWarning);
    }
    return fresh;
  }

  function computeChapterSummary(progress, chapter) {
    var content = Pre9Lab.Content;
    var qBank = Pre9Lab.Questions;
    var sims = Pre9Lab.Simulations;

    var noteIds = content.STUDY_NOTES.filter(function (n) { return n.chapter === chapter; }).map(function (n) { return n.id; });
    var simIds = sims.SIM_LIST.filter(function (s) { return s.chapter === chapter; }).map(function (s) { return s.id; });
    var diagramIds = sims.DIAGRAMS.filter(function (d) { return d.chapter === chapter; }).map(function (d) { return d.id; });

    var mcqIds = qBank.MCQS.filter(function (q) { return q.chapter === chapter; }).map(function (q) { return q.id; });
    var blankIds = qBank.BLANKS.filter(function (q) { return q.chapter === chapter; }).map(function (q) { return q.id; });
    var tfIds = qBank.TRUE_FALSE.filter(function (q) { return q.chapter === chapter; }).map(function (q) { return q.id; });
    var shortIds = qBank.SHORT_QUESTIONS.filter(function (q) { return q.chapter === chapter; }).map(function (q) { return q.id; });
    var appIds = qBank.APPLICATIONS.filter(function (q) { return q.chapter === chapter; }).map(function (q) { return q.id; });

    var notesRead = noteIds.filter(function (id) { return progress.notesReadIds.indexOf(id) !== -1; }).length;
    var simsDone = simIds.filter(function (id) { return progress.simsExploredIds.indexOf(id) !== -1; }).length;
    var diagramsDone = diagramIds.filter(function (id) {
      return progress.diagramScores[id] && progress.diagramScores[id].earned > 0;
    }).length;

    var mcqAnswered = mcqIds.filter(function (id) { return Object.prototype.hasOwnProperty.call(progress.mcqResults, id); }).length;
    var mcqCorrect = mcqIds.filter(function (id) { return progress.mcqResults[id] === true; }).length;

    var blankAnswered = blankIds.filter(function (id) { return Object.prototype.hasOwnProperty.call(progress.blankResults, id); }).length;
    var blankCorrect = blankIds.filter(function (id) { return progress.blankResults[id] === true; }).length;

    var tfAnswered = tfIds.filter(function (id) { return Object.prototype.hasOwnProperty.call(progress.tfResults, id); }).length;
    var tfCorrect = tfIds.filter(function (id) { return progress.tfResults[id] === true; }).length;

    var shortDone = shortIds.filter(function (id) { return progress.shortReviewedIds.indexOf(id) !== -1; }).length;

    var appAnswered = appIds.filter(function (id) { return Object.prototype.hasOwnProperty.call(progress.appResults, id); }).length;
    var appCorrect = appIds.filter(function (id) { return progress.appResults[id] === true; }).length;

    var questionsTotal = mcqIds.length + blankIds.length + tfIds.length + shortIds.length + appIds.length;
    var questionsAnswered = mcqAnswered + blankAnswered + tfAnswered + shortDone + appAnswered;
    var questionsCorrect = mcqCorrect + blankCorrect + tfCorrect + shortDone + appCorrect;

    var totalUnits = noteIds.length + simIds.length + diagramIds.length + questionsTotal;
    var completedUnits = notesRead + simsDone + diagramsDone + questionsAnswered;
    var percentage = totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;

    return {
      completedUnits: completedUnits,
      totalUnits: totalUnits,
      percentage: percentage,
      notesRead: notesRead,
      notesTotal: noteIds.length,
      simsDone: simsDone,
      simsTotal: simIds.length,
      diagramsDone: diagramsDone,
      diagramsTotal: diagramIds.length,
      questionsAnswered: questionsAnswered,
      questionsTotal: questionsTotal,
      questionsCorrect: questionsCorrect
    };
  }

  Pre9Lab.Progress = {
    loadProgress: loadProgress,
    saveProgress: saveProgress,
    resetProgress: resetProgress,
    computeChapterSummary: computeChapterSummary,
    getStorageStatus: getStorageStatus
  };
})(window);
