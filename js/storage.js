window.EcoAwareStorage = (() => {
  const QUIZ_KEY = "ecoaware_quiz_attempts";
  const REPORT_KEY = "ecoaware_reports";

  const generateId = () => {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `report-${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
  };

  const safeJSONParse = (value, fallback = []) => {
    try {
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  };

  const persist = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  const getQuizAttempts = () => {
    return safeJSONParse(localStorage.getItem(QUIZ_KEY));
  };

  const saveQuizAttempt = (attempt) => {
    const list = getQuizAttempts();
    list.unshift({ ...attempt, savedAt: new Date().toISOString() });
    persist(QUIZ_KEY, list);
    return list[0];
  };

  const clearQuizAttempts = () => {
    localStorage.removeItem(QUIZ_KEY);
  };

  const getReports = () => {
    return safeJSONParse(localStorage.getItem(REPORT_KEY));
  };

  const saveReport = (report) => {
    const list = getReports();
    const entry = {
      id: generateId(),
      ...report,
      savedAt: new Date().toISOString()
    };
    list.unshift(entry);
    persist(REPORT_KEY, list);
    return entry;
  };

  const deleteReport = (id) => {
    const list = getReports().filter((item) => item.id !== id);
    persist(REPORT_KEY, list);
    return list;
  };

  const clearReports = () => {
    localStorage.removeItem(REPORT_KEY);
  };

  const clearAll = () => {
    clearQuizAttempts();
    clearReports();
  };

  return {
    getQuizAttempts,
    saveQuizAttempt,
    clearQuizAttempts,
    getReports,
    saveReport,
    deleteReport,
    clearReports,
    clearAll
  };
})();

