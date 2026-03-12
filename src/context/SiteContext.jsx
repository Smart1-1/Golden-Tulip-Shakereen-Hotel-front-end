/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_SITE_DATA, cloneDefaultSiteData } from '../data/defaults';
import { normalizeSiteData } from '../data/siteDataModel';
import { THEME_PRESETS, getThemePresetById } from '../data/themePresets.js';
import { fetchSiteData, updateSiteData } from '../services/siteDataApi';

const STORAGE_KEY = 'luxurious-inferno-site-data-v1';
const STORAGE_PENDING_KEY = 'luxurious-inferno-site-data-pending-v1';
const THEME_PRESET_STORAGE_KEY = 'luxurious-inferno-theme-preset-v1';
const AUTOSAVE_DEBOUNCE_MS = 650;
const OFFLINE_RETRY_MS = 5000;
const HEX_COLOR_PATTERN = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const API_SYNC_ERROR_AR = 'تعذر مزامنة البيانات مع الخادم.';
const API_LOAD_ERROR_AR = 'تعذر تحميل بيانات الموقع من الخادم.';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
const UPLOADS_PATH_PATTERN = /\/uploads\/[^?#\s]+/i;

const toAssetBaseUrl = (baseUrl) => {
  if (!baseUrl) return '';
  const sanitized = baseUrl.replace(/\/+$/, '');
  return sanitized.endsWith('/api') ? sanitized.slice(0, -4) : sanitized;
};

const ASSET_BASE_URL = toAssetBaseUrl(API_BASE_URL);

const SiteContext = createContext(null);

const safeJsonParse = (value) => {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

const normalizeHexColor = (value, fallback) => {
  const normalized = typeof value === 'string' ? value.trim() : '';
  return HEX_COLOR_PATTERN.test(normalized) ? normalized : fallback;
};

const normalizeUploadUrl = (value) => {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  if (!trimmed || !UPLOADS_PATH_PATTERN.test(trimmed)) return value;

  const uploadPath = trimmed.match(UPLOADS_PATH_PATTERN)?.[0] ?? '';
  if (!uploadPath) return value;

  if (ASSET_BASE_URL) {
    return `${ASSET_BASE_URL}${uploadPath}`;
  }

  if (/^https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?\/uploads\//i.test(trimmed)) {
    return uploadPath;
  }

  return value;
};

const normalizeMediaUrlsDeep = (value) => {
  if (Array.isArray(value)) {
    return value.map((entry) => normalizeMediaUrlsDeep(entry));
  }

  if (value && typeof value === 'object') {
    const output = {};
    Object.entries(value).forEach(([key, entry]) => {
      output[key] = normalizeMediaUrlsDeep(entry);
    });
    return output;
  }

  return normalizeUploadUrl(value);
};

const normalizeSiteDataForUi = (payload) => normalizeMediaUrlsDeep(normalizeSiteData(payload));

const toRgb = (hexColor) => {
  const sanitized = hexColor.replace('#', '');
  const expanded = sanitized.length === 3 ? sanitized.split('').map((char) => `${char}${char}`).join('') : sanitized;
  const numeric = Number.parseInt(expanded, 16);
  if (!Number.isInteger(numeric)) return null;
  return {
    r: (numeric >> 16) & 255,
    g: (numeric >> 8) & 255,
    b: numeric & 255
  };
};

const withAlpha = (hexColor, alpha, fallback) => {
  const rgb = toRgb(hexColor);
  if (!rgb) return fallback;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
};

const applyThemeVars = (theme) => {
  const defaults = DEFAULT_SITE_DATA.settings.theme;
  const palette = { ...defaults, ...(theme ?? {}) };
  const root = document.documentElement;

  const charcoal = normalizeHexColor(palette.charcoal, defaults.charcoal);
  const ember = normalizeHexColor(palette.ember, defaults.ember);
  const crimson = normalizeHexColor(palette.crimson, defaults.crimson);
  const copper = normalizeHexColor(palette.copper, defaults.copper);
  const fog = normalizeHexColor(palette.fog, defaults.fog);
  const bgStart = normalizeHexColor(palette.bgStart, defaults.bgStart);
  const bgMid = normalizeHexColor(palette.bgMid, defaults.bgMid);
  const bgEnd = normalizeHexColor(palette.bgEnd, defaults.bgEnd);
  const bgSpotOne = normalizeHexColor(palette.bgSpotOne, defaults.bgSpotOne);
  const bgSpotTwo = normalizeHexColor(palette.bgSpotTwo, defaults.bgSpotTwo);
  const panelTintOne = normalizeHexColor(palette.panelTintOne, defaults.panelTintOne);
  const panelTintTwo = normalizeHexColor(palette.panelTintTwo, defaults.panelTintTwo);
  const glassDark = normalizeHexColor(palette.glassDark, defaults.glassDark);
  const glassBorder = normalizeHexColor(palette.glassBorder, defaults.glassBorder);
  const headerStart = normalizeHexColor(palette.headerStart, defaults.headerStart);
  const headerEnd = normalizeHexColor(palette.headerEnd, defaults.headerEnd);
  const headerBorder = normalizeHexColor(palette.headerBorder, defaults.headerBorder);
  const glowOne = normalizeHexColor(palette.glowOne, defaults.glowOne);
  const glowTwo = normalizeHexColor(palette.glowTwo, defaults.glowTwo);
  const fieldBg = normalizeHexColor(palette.fieldBg, defaults.fieldBg);

  root.style.setProperty('--color-charcoal', charcoal);
  root.style.setProperty('--color-ember', ember);
  root.style.setProperty('--color-crimson', crimson);
  root.style.setProperty('--color-copper', copper);
  root.style.setProperty('--color-fog', fog);
  root.style.setProperty('--bg-start', bgStart);
  root.style.setProperty('--bg-mid', bgMid);
  root.style.setProperty('--bg-end', bgEnd);
  root.style.setProperty('--bg-spot-one', withAlpha(bgSpotOne, 0.25, 'rgba(255, 90, 31, 0.25)'));
  root.style.setProperty('--bg-spot-two', withAlpha(bgSpotTwo, 0.36, 'rgba(143, 14, 31, 0.36)'));
  root.style.setProperty('--panel-tint-one', withAlpha(panelTintOne, 0.1, 'rgba(255, 126, 62, 0.1)'));
  root.style.setProperty('--panel-tint-two', withAlpha(panelTintTwo, 0.12, 'rgba(201, 138, 65, 0.12)'));
  root.style.setProperty('--glass-dark', withAlpha(glassDark, 0.66, 'rgba(6, 6, 8, 0.66)'));
  root.style.setProperty('--glass-border', withAlpha(glassBorder, 0.2, 'rgba(255, 162, 93, 0.2)'));
  root.style.setProperty('--header-start', withAlpha(headerStart, 0.9, 'rgba(4, 5, 8, 0.9)'));
  root.style.setProperty('--header-end', withAlpha(headerEnd, 0.6, 'rgba(4, 5, 8, 0.6)'));
  root.style.setProperty('--header-border', withAlpha(headerBorder, 0.22, 'rgba(255, 147, 74, 0.22)'));
  root.style.setProperty('--glow-one', withAlpha(glowOne, 0.3, 'rgba(255, 90, 31, 0.3)'));
  root.style.setProperty('--glow-two', withAlpha(glowTwo, 0.36, 'rgba(143, 14, 31, 0.36)'));
  root.style.setProperty('--field-bg', withAlpha(fieldBg, 0.72, 'rgba(8, 9, 12, 0.72)'));
};

const loadInitialData = () => {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return cloneDefaultSiteData();
  }
  if (!raw) {
    return cloneDefaultSiteData();
  }

  const parsed = safeJsonParse(raw);
  if (!parsed || typeof parsed !== 'object') {
    return cloneDefaultSiteData();
  }

  return normalizeSiteDataForUi(parsed);
};

const loadPendingFlag = () => {
  try {
    return localStorage.getItem(STORAGE_PENDING_KEY) === '1';
  } catch {
    return false;
  }
};

const loadThemePresetId = () => {
  try {
    const saved = localStorage.getItem(THEME_PRESET_STORAGE_KEY);
    return getThemePresetById(saved) ? saved : '';
  } catch {
    return '';
  }
};

export const SiteProvider = ({ children }) => {
  const initialPendingSyncRef = useRef(loadPendingFlag());
  const initialDirtyVersion = initialPendingSyncRef.current ? 1 : 0;
  const [siteData, setSiteDataState] = useState(loadInitialData);
  const [syncStatus, setSyncStatus] = useState('hydrating');
  const [syncError, setSyncError] = useState('');
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [hasPendingSync, setHasPendingSync] = useState(initialPendingSyncRef.current);
  const [themePresetId, setThemePresetIdState] = useState(loadThemePresetId);
  const dirtyVersionRef = useRef(initialDirtyVersion);
  const [dirtyVersion, setDirtyVersion] = useState(initialDirtyVersion);
  const lastSyncedVersionRef = useRef(0);
  const latestSiteDataRef = useRef(siteData);
  const activeSyncPromiseRef = useRef(null);
  const activeThemePreset = useMemo(() => getThemePresetById(themePresetId), [themePresetId]);
  const effectiveTheme = activeThemePreset?.colors ?? siteData?.settings?.theme ?? DEFAULT_SITE_DATA.settings.theme;

  useEffect(() => {
    latestSiteDataRef.current = siteData;
  }, [siteData]);

  const markDirty = useCallback(() => {
    dirtyVersionRef.current += 1;
    setDirtyVersion(dirtyVersionRef.current);
    setHasPendingSync(true);
  }, []);

  const setSiteData = useCallback(
    (updater) => {
      const base = latestSiteDataRef.current;
      const next = normalizeSiteDataForUi(typeof updater === 'function' ? updater(base) : updater);
      latestSiteDataRef.current = next;
      setSiteDataState(next);
      markDirty();
    },
    [markDirty]
  );

  const appendServerTestimonial = useCallback((testimonial) => {
    if (!testimonial || typeof testimonial !== 'object') return;

    setSiteDataState((prev) => {
      const next = normalizeSiteData(prev);
      const current = Array.isArray(next.testimonials) ? next.testimonials : [];
      if (testimonial.id && current.some((entry) => entry.id === testimonial.id)) {
        return next;
      }
      next.testimonials = [testimonial, ...current];
      next.updatedAt = new Date().toISOString();
      latestSiteDataRef.current = next;
      return next;
    });

    setSyncStatus('ready');
    setSyncError('');
    setLastSyncedAt(new Date().toISOString());
  }, []);

  const runSyncLoop = useCallback(() => {
    if (!isHydrated) {
      return Promise.resolve(false);
    }

    if (activeSyncPromiseRef.current) {
      return activeSyncPromiseRef.current;
    }

    const task = (async () => {
      if (dirtyVersionRef.current <= lastSyncedVersionRef.current) {
        setHasPendingSync(false);
        return true;
      }

      try {
        setSyncStatus('syncing');
        while (lastSyncedVersionRef.current < dirtyVersionRef.current) {
          const targetVersion = dirtyVersionRef.current;
          const payload = latestSiteDataRef.current;
          await updateSiteData(payload);
          lastSyncedVersionRef.current = targetVersion;
          setLastSyncedAt(new Date().toISOString());
          setSyncError('');
        }
        setHasPendingSync(false);
        setSyncStatus('ready');
        return true;
      } catch {
        setSyncStatus('offline');
        setSyncError(API_SYNC_ERROR_AR);
        setHasPendingSync(true);
        return false;
      }
    })();

    activeSyncPromiseRef.current = task.finally(() => {
      activeSyncPromiseRef.current = null;
    });

    return activeSyncPromiseRef.current;
  }, [isHydrated]);

  const saveNow = useCallback(async () => {
    if (!isHydrated) {
      return false;
    }
    if (dirtyVersionRef.current > lastSyncedVersionRef.current) {
      setHasPendingSync(true);
    }
    return runSyncLoop();
  }, [isHydrated, runSyncLoop]);

  const setSiteDataAndSave = useCallback(
    async (updater) => {
      setSiteData(updater);
      return runSyncLoop();
    },
    [runSyncLoop, setSiteData]
  );

  useEffect(() => {
    let active = true;

    const hydrateFromApi = async () => {
      try {
        const remote = await fetchSiteData();
        if (!active) return;

        if (remote && !initialPendingSyncRef.current && dirtyVersionRef.current === 0) {
          const normalizedRemote = normalizeSiteDataForUi(remote);
          setSiteDataState(normalizedRemote);
          latestSiteDataRef.current = normalizedRemote;
          lastSyncedVersionRef.current = 0;
          setHasPendingSync(false);
          setLastSyncedAt(new Date().toISOString());
        } else if (remote) {
          setHasPendingSync(true);
        }

        setSyncStatus('ready');
        setSyncError('');
      } catch {
        if (!active) return;
        setSyncStatus('offline');
        setSyncError(API_LOAD_ERROR_AR);
      } finally {
        if (active) {
          setIsHydrated(true);
        }
      }
    };

    hydrateFromApi();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData));
    } catch (error) {
      console.error('Failed to persist site data to localStorage.', error);
    }
  }, [siteData]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PENDING_KEY, hasPendingSync ? '1' : '0');
    } catch (error) {
      console.error('Failed to persist sync-pending flag to localStorage.', error);
    }
  }, [hasPendingSync]);

  useEffect(() => {
    try {
      if (themePresetId) {
        localStorage.setItem(THEME_PRESET_STORAGE_KEY, themePresetId);
      } else {
        localStorage.removeItem(THEME_PRESET_STORAGE_KEY);
      }
    } catch (error) {
      console.error('Failed to persist theme preset to localStorage.', error);
    }
  }, [themePresetId]);

  useEffect(() => {
    const language = siteData?.settings?.language ?? 'en';
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [siteData?.settings?.language]);

  useEffect(() => {
    applyThemeVars(effectiveTheme);
  }, [effectiveTheme]);

  useEffect(() => {
    if (!isHydrated || dirtyVersion === 0) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      void runSyncLoop();
    }, AUTOSAVE_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [dirtyVersion, isHydrated, runSyncLoop]);

  useEffect(() => {
    if (!isHydrated || !hasPendingSync || syncStatus !== 'offline') {
      return undefined;
    }

    const timer = window.setInterval(() => {
      void runSyncLoop();
    }, OFFLINE_RETRY_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [hasPendingSync, isHydrated, runSyncLoop, syncStatus]);

  const value = useMemo(() => {
    const setLanguage = (language) => {
      setSiteData((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          language
        }
      }));
    };

    const resetData = () => {
      const fresh = cloneDefaultSiteData();
      fresh.updatedAt = new Date().toISOString();
      setSiteData(fresh);
    };

    const importData = (payload) => {
      if (!payload || typeof payload !== 'object') {
        return false;
      }
      const next = normalizeSiteDataForUi(payload);
      next.updatedAt = new Date().toISOString();
      setSiteData(next);
      return true;
    };

    const setThemePreset = (presetId) => {
      if (!presetId) {
        setThemePresetIdState('');
        return true;
      }

      const preset = getThemePresetById(presetId);
      if (!preset) {
        return false;
      }

      setThemePresetIdState(preset.id);
      return true;
    };

    return {
      siteData,
      setSiteData,
      language: siteData?.settings?.language ?? 'en',
      syncStatus,
      syncError,
      lastSyncedAt,
      hasPendingSync,
      t: (entry) => {
        if (entry == null) return '';
        if (typeof entry === 'string') return entry;
        if (typeof entry !== 'object') return String(entry);
        const language = siteData?.settings?.language ?? 'en';
        return entry[language] ?? entry.en ?? Object.values(entry)[0] ?? '';
      },
      setLanguage,
      resetData,
      importData,
      themePresets: THEME_PRESETS,
      themePresetId,
      activeThemePreset,
      setThemePreset,
      saveNow,
      setSiteDataAndSave,
      appendServerTestimonial
    };
  }, [
    siteData,
    setSiteData,
    syncStatus,
    syncError,
    lastSyncedAt,
    hasPendingSync,
    themePresetId,
    activeThemePreset,
    saveNow,
    setSiteDataAndSave,
    appendServerTestimonial
  ]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSite must be used inside SiteProvider.');
  }
  return context;
};

