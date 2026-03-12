import React, { useMemo, useRef, useState } from 'react';
import { ADMIN_TABS, FAQ_CATEGORIES, GALLERY_CATEGORIES, PAGE_KEYS } from '../data/defaults';
import { THEME_PRESETS } from '../data/themePresets';
import { useSite } from '../context/SiteContext';
import { useToast } from '../context/ToastContext';
import { MotionPage } from '../components/common/MotionPage';
import { uploadImageFile } from '../services/uploadsApi';
import { getFriendlyErrorMessage } from '../utils/errorMessages';

const labels = {
  content: { en: 'Content', ar: 'المحتوى' },
  images: { en: 'Images', ar: 'الصور' },
  pages: { en: 'Pages', ar: 'الصفحات' },
  navigation: { en: 'Navigation', ar: 'التنقل' },
  faq: { en: 'FAQ', ar: 'الأسئلة' },
  testimonials: { en: 'Testimonials', ar: 'الشهادات' },
  offers: { en: 'Offers', ar: 'العروض' },
  blog: { en: 'Blog', ar: 'المدونة' },
  seo: { en: 'SEO', ar: 'SEO' },
  theme: { en: 'Theme', ar: 'الثيم' },
  animation: { en: 'Animation', ar: 'الأنيميشن' },
  data: { en: 'Data', ar: 'البيانات' }
};

const clone = (obj) => JSON.parse(JSON.stringify(obj));
const makeId = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
const UNSUPPORTED_IMAGE_EXTENSIONS = ['.heic', '.heif'];
const UNSUPPORTED_IMAGE_MIME_TYPES = new Set(['image/heic', 'image/heif']);
const HEX_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const THEME_FIELD_META = {
  charcoal: { label: { en: 'Charcoal', ar: 'فحم داكن' }, hint: { en: 'Main dark tone', ar: 'اللون الداكن الأساسي' } },
  ember: { label: { en: 'Ember', ar: 'برتقالي أساسي' }, hint: { en: 'Primary accent', ar: 'لون التمييز الرئيسي' } },
  crimson: { label: { en: 'Crimson', ar: 'أحمر ثانوي' }, hint: { en: 'Secondary accent', ar: 'لون التمييز الثانوي' } },
  copper: { label: { en: 'Copper', ar: 'نحاسي/ذهبي' }, hint: { en: 'Highlight color', ar: 'لون الإبراز' } },
  fog: { label: { en: 'Fog', ar: 'لون النص' }, hint: { en: 'Main text color', ar: 'اللون الرئيسي للنص' } },
  bgStart: { label: { en: 'Background Start', ar: 'بداية الخلفية' }, hint: { en: 'Body gradient start', ar: 'بداية تدرج الخلفية' } },
  bgMid: { label: { en: 'Background Mid', ar: 'منتصف الخلفية' }, hint: { en: 'Body gradient mid', ar: 'منتصف تدرج الخلفية' } },
  bgEnd: { label: { en: 'Background End', ar: 'نهاية الخلفية' }, hint: { en: 'Body gradient end', ar: 'نهاية تدرج الخلفية' } },
  bgSpotOne: { label: { en: 'Spotlight 1', ar: 'بقعة ضوء 1' }, hint: { en: 'Top-left glow', ar: 'وهج أعلى اليسار' } },
  bgSpotTwo: { label: { en: 'Spotlight 2', ar: 'بقعة ضوء 2' }, hint: { en: 'Top-right glow', ar: 'وهج أعلى اليمين' } },
  panelTintOne: { label: { en: 'Panel Tint 1', ar: 'صبغة البطاقات 1' }, hint: { en: 'Card overlay tone', ar: 'طبقة لون للبطاقات' } },
  panelTintTwo: { label: { en: 'Panel Tint 2', ar: 'صبغة البطاقات 2' }, hint: { en: 'Card overlay tone', ar: 'طبقة لون إضافية للبطاقات' } },
  glassDark: { label: { en: 'Glass Base', ar: 'قاعدة الزجاج' }, hint: { en: 'Card dark surface', ar: 'لون سطح الكروت' } },
  glassBorder: { label: { en: 'Glass Border', ar: 'حدود الزجاج' }, hint: { en: 'Card border tone', ar: 'لون حدود البطاقات' } },
  headerStart: { label: { en: 'Header Start', ar: 'بداية الهيدر' }, hint: { en: 'Header gradient start', ar: 'بداية تدرج الهيدر' } },
  headerEnd: { label: { en: 'Header End', ar: 'نهاية الهيدر' }, hint: { en: 'Header gradient end', ar: 'نهاية تدرج الهيدر' } },
  headerBorder: { label: { en: 'Header Border', ar: 'حدود الهيدر' }, hint: { en: 'Header bottom line', ar: 'خط الهيدر السفلي' } },
  glowOne: { label: { en: 'Glow 1', ar: 'وهج 1' }, hint: { en: 'Page floating glow', ar: 'وهج الصفحة العائم' } },
  glowTwo: { label: { en: 'Glow 2', ar: 'وهج 2' }, hint: { en: 'Page floating glow', ar: 'وهج الصفحة العائم' } },
  fieldBg: { label: { en: 'Input Surface', ar: 'خلفية الحقول' }, hint: { en: 'Forms and inputs', ar: 'خلفية النماذج والحقول' } }
};

const THEME_FIELD_GROUPS = [
  {
    id: 'core',
    title: { en: 'Brand Core', ar: 'ألوان الهوية الأساسية' },
    fields: ['charcoal', 'ember', 'crimson', 'copper', 'fog']
  },
  {
    id: 'background',
    title: { en: 'Background & Glow', ar: 'الخلفية والوهج' },
    fields: ['bgStart', 'bgMid', 'bgEnd', 'bgSpotOne', 'bgSpotTwo', 'glowOne', 'glowTwo']
  },
  {
    id: 'surfaces',
    title: { en: 'Panels & Header', ar: 'البطاقات والهيدر والحقول' },
    fields: ['panelTintOne', 'panelTintTwo', 'glassDark', 'glassBorder', 'headerStart', 'headerEnd', 'headerBorder', 'fieldBg']
  }
];

const BilingualInput = ({ label, value, onChange, textarea = false }) => (
  <div className="admin-bilingual">
    <p>{label}</p>
    <label>
      EN
      {textarea ? (
        <textarea rows="3" value={value?.en ?? ''} onChange={(e) => onChange('en', e.target.value)} />
      ) : (
        <input value={value?.en ?? ''} onChange={(e) => onChange('en', e.target.value)} />
      )}
    </label>
    <label>
      AR
      {textarea ? (
        <textarea rows="3" value={value?.ar ?? ''} onChange={(e) => onChange('ar', e.target.value)} />
      ) : (
        <input value={value?.ar ?? ''} onChange={(e) => onChange('ar', e.target.value)} />
      )}
    </label>
  </div>
);

export const AdminPage = () => {
  const { siteData, setSiteData, setSiteDataAndSave, t, resetData, importData, syncStatus, syncError, hasPendingSync, lastSyncedAt, saveNow } = useSite();
  const { notifySuccess, notifyError, notifyInfo } = useToast();
  const [tab, setTab] = useState('content');
  const [selectedPage, setSelectedPage] = useState('home');
  const [selectedSeoPage, setSelectedSeoPage] = useState('home');
  const [imageFilter, setImageFilter] = useState('all');
  const [uploadCategory, setUploadCategory] = useState('rooms');
  const [status, setStatus] = useState('');
  const [isManualSaving, setIsManualSaving] = useState(false);
  const [rawJson, setRawJson] = useState('');
  const fileInputRef = useRef(null);
  const lastSyncErrorRef = useRef('');
  const [testimonialsDraft, setTestimonialsDraft] = useState(() => clone(siteData?.testimonials ?? []));
  const [isTestimonialsDirty, setIsTestimonialsDirty] = useState(false);

  const [newImage, setNewImage] = useState({
    src: '',
    category: 'rooms',
    title: { en: '', ar: '' },
    alt: { en: '', ar: '' },
    description: { en: '', ar: '' }
  });

  const mutate = (recipe) => {
    setSiteData((prev) => {
      const next = clone(prev);
      recipe(next);
      next.updatedAt = new Date().toISOString();
      return next;
    });
  };

  const publishStatus = (type, message) => {
    const normalized = typeof message === 'string' ? message.trim() : '';
    if (!normalized) return;
    setStatus(normalized);

    if (type === 'success') {
      notifySuccess(normalized);
      return;
    }
    if (type === 'error') {
      notifyError(normalized);
      return;
    }
    notifyInfo(normalized);
  };

  const saveNowToServer = async () => {
    if (tab === 'testimonials' && isTestimonialsDirty) {
      await saveTestimonialsTab();
      return;
    }

    const hadPending = hasPendingSync;
    setIsManualSaving(true);
    setStatus('');

    const ok = await saveNow();
    if (ok) {
      publishStatus(
        hadPending ? 'success' : 'info',
        hadPending
          ? t({ en: 'Changes saved to server.', ar: 'تم حفظ التعديلات على السيرفر.' })
          : t({ en: 'No pending changes. Data is already synced.', ar: 'لا توجد تعديلات معلقة. البيانات متزامنة بالفعل.' })
      );
    } else {
      publishStatus('error', syncError || t({ en: 'Failed to save to server.', ar: 'فشل الحفظ على السيرفر.' }));
    }

    setIsManualSaving(false);
  };

  const getLastSyncedLabel = () => {
    if (!lastSyncedAt) return '';
    const timestamp = new Date(lastSyncedAt);
    if (Number.isNaN(timestamp.getTime())) return lastSyncedAt;
    return timestamp.toLocaleString();
  };

  const hasUnsupportedImageFormat = (file) => {
    const fileType = (file?.type ?? '').toLowerCase();
    const fileName = (file?.name ?? '').toLowerCase();
    if (UNSUPPORTED_IMAGE_MIME_TYPES.has(fileType)) return true;
    return UNSUPPORTED_IMAGE_EXTENSIONS.some((extension) => fileName.endsWith(extension));
  };

  const isImageFile = (file) => {
    const fileType = (file?.type ?? '').toLowerCase();
    if (fileType.startsWith('image/')) return true;
    return /\.(jpg|jpeg|png|webp|gif|bmp|avif)$/i.test(file?.name ?? '');
  };

  const page = siteData?.pages?.[selectedPage];
  const seoConfig = siteData?.seo?.[selectedSeoPage];
  const filteredImages = useMemo(() => {
    if (imageFilter === 'all') return siteData?.gallery ?? [];
    return (siteData?.gallery ?? []).filter((img) => img.category === imageFilter);
  }, [imageFilter, siteData?.gallery]);

  React.useEffect(() => {
    if (tab !== 'testimonials' || isTestimonialsDirty) {
      return;
    }
    setTestimonialsDraft(clone(siteData?.testimonials ?? []));
  }, [isTestimonialsDirty, siteData?.testimonials, tab]);

  React.useEffect(() => {
    if (!syncError || syncStatus !== 'offline') {
      return;
    }
    if (lastSyncErrorRef.current === syncError) {
      return;
    }
    lastSyncErrorRef.current = syncError;
    notifyError(syncError);
  }, [notifyError, syncError, syncStatus]);

  const mutateTestimonialsDraft = (recipe) => {
    setTestimonialsDraft((prev) => {
      const next = clone(prev ?? []);
      recipe(next);
      return next;
    });
    setIsTestimonialsDirty(true);
  };

  const saveTestimonialsTab = async () => {
    if (!isTestimonialsDirty) {
      publishStatus('info', t({ en: 'No testimonial changes to save.', ar: 'لا توجد تعديلات شهادات للحفظ.' }));
      return;
    }

    const draftSnapshot = clone(testimonialsDraft ?? []);
    setStatus('');
    setIsManualSaving(true);

    const ok = await setSiteDataAndSave((prev) => ({
      ...prev,
      testimonials: draftSnapshot,
      updatedAt: new Date().toISOString()
    }));

    if (ok) {
      setIsTestimonialsDirty(false);
      publishStatus('success', t({ en: 'Testimonials saved to server.', ar: 'تم حفظ الشهادات على السيرفر.' }));
    } else {
      publishStatus('error', syncError || t({ en: 'Failed to save testimonials.', ar: 'فشل حفظ الشهادات.' }));
    }

    setIsManualSaving(false);
  };

  const updatePageHero = (field, lang, value) => {
    mutate((draft) => {
      draft.pages[selectedPage].hero[field][lang] = value;
    });
  };

  const updatePageHeroImage = (value) => {
    mutate((draft) => {
      if (!draft.pages?.[selectedPage]?.hero) return;
      draft.pages[selectedPage].hero.image = value;
    });
  };

  const updateSection = (sectionId, field, lang, value) => {
    mutate((draft) => {
      const section = draft.pages[selectedPage].sections.find((s) => s.id === sectionId);
      if (section) section[field][lang] = value;
    });
  };

  const renderCollection = (key, fields, defaultsFactory) => (
    <div className="admin-group glass-card">
      {(siteData?.[key] ?? []).map((item) => (
        <article className="admin-item" key={item.id}>
          {fields.map((field) => {
            if (field.type === 'bilingual') {
              return (
                <BilingualInput
                  key={field.key}
                  label={field.label}
                  value={item[field.key]}
                  onChange={(lang, value) =>
                    mutate((draft) => {
                      const target = draft[key].find((entry) => entry.id === item.id);
                      if (target) target[field.key][lang] = value;
                    })
                  }
                />
              );
            }
            if (field.type === 'bilingual-textarea') {
              return (
                <BilingualInput
                  key={field.key}
                  label={field.label}
                  value={item[field.key]}
                  textarea
                  onChange={(lang, value) =>
                    mutate((draft) => {
                      const target = draft[key].find((entry) => entry.id === item.id);
                      if (target) target[field.key][lang] = value;
                    })
                  }
                />
              );
            }
            if (field.type === 'select') {
              return (
                <label key={field.key}>
                  {field.label}
                  <select
                    value={item[field.key]}
                    onChange={(e) =>
                      mutate((draft) => {
                        const target = draft[key].find((entry) => entry.id === item.id);
                        if (target) target[field.key] = e.target.value;
                      })
                    }
                  >
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              );
            }
            return (
              <label key={field.key}>
                {field.label}
                <input
                  value={item[field.key] ?? ''}
                  onChange={(e) =>
                    mutate((draft) => {
                      const target = draft[key].find((entry) => entry.id === item.id);
                      if (target) target[field.key] = field.type === 'number' ? Number(e.target.value || 0) : e.target.value;
                    })
                  }
                />
              </label>
            );
          })}
          <button
            className="btn btn--ghost btn--compact"
            type="button"
            onClick={() => {
              mutate((draft) => {
                draft[key] = draft[key].filter((entry) => entry.id !== item.id);
              });
              publishStatus(
                'info',
                t({
                  en: 'Item deleted. Save to server to apply this change.',
                  ar: 'تم حذف العنصر. احفظ على السيرفر لتطبيق التعديل.'
                })
              );
            }}
          >
            {t({ en: 'Delete', ar: 'حذف' })}
          </button>
        </article>
      ))}
      <button
        className="btn btn--primary btn--compact"
        type="button"
        onClick={() => {
          mutate((draft) => {
            draft[key].push(defaultsFactory());
          });
          publishStatus(
            'info',
            t({
              en: 'New item added. Save to server to publish it.',
              ar: 'تمت إضافة عنصر جديد. احفظ على السيرفر لنشره.'
            })
          );
        }}
      >
        {t({ en: 'Add Item', ar: 'إضافة عنصر' })}
      </button>
      <button
        className="btn btn--ghost btn--compact"
        type="button"
        onClick={saveNowToServer}
        disabled={syncStatus === 'hydrating' || syncStatus === 'syncing' || isManualSaving}
      >
        {syncStatus === 'syncing' || isManualSaving
          ? t({ en: 'Saving...', ar: 'جارٍ الحفظ...' })
          : t({ en: 'Save to Server', ar: 'حفظ على السيرفر' })}
      </button>
    </div>
  );

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(siteData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `luxurious-inferno-data-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const onImportFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const ok = importData(parsed);
      publishStatus(
        ok ? 'success' : 'error',
        ok ? t({ en: 'Data imported successfully.', ar: 'تم استيراد البيانات بنجاح.' }) : t({ en: 'Invalid data payload.', ar: 'بيانات غير صالحة.' })
      );
    } catch {
      publishStatus('error', t({ en: 'Failed to parse JSON file.', ar: 'فشل في قراءة ملف JSON.' }));
    } finally {
      event.target.value = '';
    }
  };

  const onUploadImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (hasUnsupportedImageFormat(file)) {
      publishStatus(
        'error',
        t({
          en: 'This format is not supported by your browser. Please convert it to JPG/PNG/WebP.',
          ar: 'هذه الصيغة غير مدعومة في المتصفح. يرجى تحويلها إلى JPG أو PNG أو WebP.'
        })
      );
      event.target.value = '';
      return;
    }
    if (!isImageFile(file)) {
      publishStatus(
        'error',
        t({
          en: 'Please choose a valid image file.',
          ar: 'يرجى اختيار ملف صورة صحيح.'
        })
      );
      event.target.value = '';
      return;
    }
    try {
      const uploadResult = await uploadImageFile(file);
      const uploadedUrl = uploadResult?.publicPath || uploadResult?.url;
      if (!uploadedUrl) {
        throw new Error('Upload endpoint returned an invalid image URL.');
      }

      const nextImage = {
        id: makeId('upload'),
        category: uploadCategory,
        src: uploadedUrl,
        thumb: uploadedUrl,
        title: { en: file.name, ar: file.name },
        description: { en: 'Uploaded from admin panel.', ar: 'تم رفعها من لوحة التحكم.' },
        alt: { en: file.name, ar: file.name }
      };
      mutate((draft) => {
        draft.gallery.unshift(nextImage);
      });
      publishStatus('success', t({ en: 'Image uploaded successfully.', ar: 'تم رفع الصورة بنجاح.' }));
    } catch (error) {
      publishStatus(
        'error',
        getFriendlyErrorMessage(error, t({ en: 'Failed to upload image file.', ar: 'فشل في رفع ملف الصورة.' }))
      );
    } finally {
      event.target.value = '';
    }
  };

  const onReplaceImage = async (imageId, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (hasUnsupportedImageFormat(file)) {
      publishStatus(
        'error',
        t({
          en: 'This format is not supported by your browser. Please convert it to JPG/PNG/WebP.',
          ar: 'هذه الصيغة غير مدعومة في المتصفح. يرجى تحويلها إلى JPG أو PNG أو WebP.'
        })
      );
      event.target.value = '';
      return;
    }
    if (!isImageFile(file)) {
      publishStatus('error', t({ en: 'Please choose a valid image file.', ar: 'يرجى اختيار ملف صورة صحيح.' }));
      event.target.value = '';
      return;
    }
    try {
      const uploadResult = await uploadImageFile(file);
      const uploadedUrl = uploadResult?.publicPath || uploadResult?.url;
      if (!uploadedUrl) {
        throw new Error('Upload endpoint returned an invalid image URL.');
      }

      mutate((draft) => {
        const target = draft.gallery.find((entry) => entry.id === imageId);
        if (!target) return;
        target.src = uploadedUrl;
        target.thumb = uploadedUrl;
      });
      publishStatus('success', t({ en: 'Image replaced successfully.', ar: 'تم استبدال الصورة بنجاح.' }));
    } catch (error) {
      publishStatus(
        'error',
        getFriendlyErrorMessage(error, t({ en: 'Failed to upload image file.', ar: 'فشل في رفع ملف الصورة.' }))
      );
    } finally {
      event.target.value = '';
    }
  };

  const onUploadHeroImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (hasUnsupportedImageFormat(file)) {
      publishStatus(
        'error',
        t({
          en: 'This format is not supported by your browser. Please convert it to JPG/PNG/WebP.',
          ar: 'هذه الصيغة غير مدعومة في المتصفح. يرجى تحويلها إلى JPG أو PNG أو WebP.'
        })
      );
      event.target.value = '';
      return;
    }
    if (!isImageFile(file)) {
      publishStatus('error', t({ en: 'Please choose a valid image file.', ar: 'يرجى اختيار ملف صورة صحيح.' }));
      event.target.value = '';
      return;
    }
    try {
      const uploadResult = await uploadImageFile(file);
      const uploadedUrl = uploadResult?.publicPath || uploadResult?.url;
      if (!uploadedUrl) {
        throw new Error('Upload endpoint returned an invalid image URL.');
      }

      mutate((draft) => {
        if (!draft.pages?.[selectedPage]?.hero) return;
        draft.pages[selectedPage].hero.image = uploadedUrl;
      });
      publishStatus('success', t({ en: 'Hero banner updated successfully.', ar: 'تم تحديث صورة البنر بنجاح.' }));
    } catch (error) {
      publishStatus(
        'error',
        getFriendlyErrorMessage(error, t({ en: 'Failed to upload hero banner.', ar: 'فشل في رفع صورة البنر.' }))
      );
    } finally {
      event.target.value = '';
    }
  };

  const renderContentTab = () => (
    <div className="admin-panel">
      <div className="admin-row">
        <label>
          {t({ en: 'Select Page', ar: 'اختر الصفحة' })}
          <select value={selectedPage} onChange={(e) => setSelectedPage(e.target.value)}>
            {PAGE_KEYS.map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
        </label>
        <button
          className="btn btn--ghost btn--compact"
          type="button"
          onClick={() =>
            mutate((draft) => {
              draft.pages[selectedPage].sections.push({
                id: makeId('section'),
                title: { en: 'New section', ar: 'قسم جديد' },
                body: { en: 'Section body', ar: 'نص القسم' }
              });
            })
          }
        >
          {t({ en: 'Add Section', ar: 'إضافة قسم' })}
        </button>
      </div>

      <div className="admin-group glass-card">
        <h3>{t({ en: 'Hero Fields', ar: 'بيانات الهيرو' })}</h3>
        <BilingualInput label="Kicker" value={page?.hero?.kicker} onChange={(lang, value) => updatePageHero('kicker', lang, value)} />
        <BilingualInput label="Title" value={page?.hero?.title} onChange={(lang, value) => updatePageHero('title', lang, value)} textarea />
        <BilingualInput label="Subtitle" value={page?.hero?.subtitle} onChange={(lang, value) => updatePageHero('subtitle', lang, value)} textarea />
        <BilingualInput
          label="Description"
          value={page?.hero?.description}
          onChange={(lang, value) => updatePageHero('description', lang, value)}
          textarea
        />
        <label>
          {t({ en: 'Hero Banner URL', ar: 'رابط صورة البنر' })}
          <input value={page?.hero?.image ?? ''} onChange={(e) => updatePageHeroImage(e.target.value)} />
        </label>
        <label>
          {t({ en: 'Upload Hero Banner (Device)', ar: 'رفع صورة البنر (من الجهاز)' })}
          <input type="file" accept="image/*" onChange={onUploadHeroImage} />
        </label>
        {page?.hero?.image && <img className="admin-image-preview" src={page.hero.image} alt={`${selectedPage} hero`} loading="lazy" />}
      </div>

      <div className="admin-group glass-card">
        <h3>{t({ en: 'Page Sections', ar: 'أقسام الصفحة' })}</h3>
        {(page?.sections ?? []).map((section) => (
          <article className="admin-item" key={section.id}>
            <div className="admin-item__head">
              <strong>{section.id}</strong>
              <button
                className="btn btn--ghost btn--compact"
                type="button"
                onClick={() =>
                  mutate((draft) => {
                    draft.pages[selectedPage].sections = draft.pages[selectedPage].sections.filter((entry) => entry.id !== section.id);
                  })
                }
              >
                {t({ en: 'Delete', ar: 'حذف' })}
              </button>
            </div>
            <BilingualInput label="Section Title" value={section.title} onChange={(lang, value) => updateSection(section.id, 'title', lang, value)} />
            <BilingualInput
              label="Section Body"
              value={section.body}
              textarea
              onChange={(lang, value) => updateSection(section.id, 'body', lang, value)}
            />
          </article>
        ))}
      </div>
    </div>
  );

  const updateImage = (id, field, value, lang) => {
    mutate((draft) => {
      const image = draft.gallery.find((entry) => entry.id === id);
      if (!image) return;
      if (lang) image[field][lang] = value;
      else image[field] = value;
    });
  };

  const renderImagesTab = () => (
    <div className="admin-panel">
      <div className="admin-row">
        <label>
          {t({ en: 'Filter Category', ar: 'تصفية الفئة' })}
          <select value={imageFilter} onChange={(e) => setImageFilter(e.target.value)}>
            <option value="all">{t({ en: 'All', ar: 'الكل' })}</option>
            {GALLERY_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t({ en: 'Category', ar: 'الفئة' })}
          <select value={uploadCategory} onChange={(e) => setUploadCategory(e.target.value)}>
            {GALLERY_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t({ en: 'Upload Image (Device)', ar: 'رفع صورة (من الجهاز)' })}
          <input type="file" accept="image/*" onChange={onUploadImage} />
        </label>
      </div>

      <div className="admin-group glass-card">
        <h3>{t({ en: 'Add Image via URL', ar: 'إضافة صورة عبر رابط' })}</h3>
        <label>
          URL
          <input value={newImage.src} onChange={(e) => setNewImage((prev) => ({ ...prev, src: e.target.value }))} />
        </label>
        <label>
          {t({ en: 'Category', ar: 'الفئة' })}
          <select value={newImage.category} onChange={(e) => setNewImage((prev) => ({ ...prev, category: e.target.value }))}>
            {GALLERY_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <BilingualInput
          label="Title"
          value={newImage.title}
          onChange={(lang, value) => setNewImage((prev) => ({ ...prev, title: { ...prev.title, [lang]: value } }))}
        />
        <BilingualInput
          label="Alt"
          value={newImage.alt}
          onChange={(lang, value) => setNewImage((prev) => ({ ...prev, alt: { ...prev.alt, [lang]: value } }))}
        />
        <button
          className="btn btn--primary btn--compact"
          type="button"
          onClick={() => {
            if (!newImage.src.trim()) return;
            mutate((draft) => {
              draft.gallery.unshift({
                id: makeId('img'),
                category: newImage.category,
                src: newImage.src,
                thumb: newImage.src,
                title: newImage.title,
                alt: newImage.alt,
                description: newImage.description
              });
            });
            setNewImage({
              src: '',
              category: 'rooms',
              title: { en: '', ar: '' },
              alt: { en: '', ar: '' },
              description: { en: '', ar: '' }
            });
          }}
        >
          {t({ en: 'Add Image', ar: 'إضافة صورة' })}
        </button>
      </div>

      <div className="admin-group glass-card">
        <h3>{t({ en: 'Images Library', ar: 'مكتبة الصور' })}</h3>
        {filteredImages.map((img) => (
          <article className="admin-item" key={img.id}>
            <img className="admin-image-preview" src={img.thumb || img.src} alt={img.id} loading="lazy" />
            <label>
              URL
              <input value={img.src} onChange={(e) => updateImage(img.id, 'src', e.target.value)} />
            </label>
            <label>
              Category
              <select value={img.category} onChange={(e) => updateImage(img.id, 'category', e.target.value)}>
                {GALLERY_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
            <BilingualInput label="Title" value={img.title} onChange={(lang, value) => updateImage(img.id, 'title', value, lang)} />
            <BilingualInput label="Alt" value={img.alt} onChange={(lang, value) => updateImage(img.id, 'alt', value, lang)} />
            <label>
              {t({ en: 'Replace from Device', ar: 'استبدال من الجهاز' })}
              <input type="file" accept="image/*" onChange={(event) => onReplaceImage(img.id, event)} />
            </label>
            <button
              className="btn btn--ghost btn--compact"
              type="button"
              onClick={() =>
                mutate((draft) => {
                  draft.gallery = draft.gallery.filter((entry) => entry.id !== img.id);
                })
              }
            >
              {t({ en: 'Delete Image', ar: 'حذف الصورة' })}
            </button>
          </article>
        ))}
      </div>
    </div>
  );

  const renderPagesTab = () => (
    <div className="admin-panel">
      <div className="admin-group glass-card">
        <h3>{t({ en: 'Page Visibility & Order', ar: 'إظهار الصفحات وترتيبها' })}</h3>
        {PAGE_KEYS.map((key) => {
          const nav = siteData?.navLinks?.find((entry) => entry.pageKey === key);
          return (
            <div className="admin-line" key={key}>
              <strong>{key}</strong>
              <label>
                {t({ en: 'Visible', ar: 'ظاهر' })}
                <input
                  type="checkbox"
                  checked={siteData?.pageVisibility?.[key] !== false}
                  onChange={(e) =>
                    mutate((draft) => {
                      draft.pageVisibility[key] = e.target.checked;
                    })
                  }
                />
              </label>
              <label>
                {t({ en: 'Order', ar: 'الترتيب' })}
                <input
                  type="number"
                  value={nav?.order ?? 0}
                  onChange={(e) =>
                    mutate((draft) => {
                      const target = draft.navLinks.find((entry) => entry.pageKey === key);
                      if (target) target.order = Number(e.target.value || 0);
                    })
                  }
                />
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderNavigationTab = () => (
    <div className="admin-panel">
      <div className="admin-group glass-card">
        <h3>{t({ en: 'Navigation Links', ar: 'روابط التنقل' })}</h3>
        {(siteData?.navLinks ?? []).map((item) => (
          <article className="admin-item" key={item.id}>
            <label>
              Path
              <input
                value={item.path}
                onChange={(e) =>
                  mutate((draft) => {
                    const nav = draft.navLinks.find((entry) => entry.id === item.id);
                    if (nav) nav.path = e.target.value;
                  })
                }
              />
            </label>
            <label>
              Page Key
              <input
                value={item.pageKey}
                onChange={(e) =>
                  mutate((draft) => {
                    const nav = draft.navLinks.find((entry) => entry.id === item.id);
                    if (nav) nav.pageKey = e.target.value;
                  })
                }
              />
            </label>
            <label>
              Visible
              <input
                type="checkbox"
                checked={item.visible}
                onChange={(e) =>
                  mutate((draft) => {
                    const nav = draft.navLinks.find((entry) => entry.id === item.id);
                    if (nav) nav.visible = e.target.checked;
                  })
                }
              />
            </label>
            <label>
              Order
              <input
                type="number"
                value={item.order}
                onChange={(e) =>
                  mutate((draft) => {
                    const nav = draft.navLinks.find((entry) => entry.id === item.id);
                    if (nav) nav.order = Number(e.target.value || 0);
                  })
                }
              />
            </label>
            <BilingualInput
              label="Label"
              value={item.label}
              onChange={(lang, value) =>
                mutate((draft) => {
                  const nav = draft.navLinks.find((entry) => entry.id === item.id);
                  if (nav) nav.label[lang] = value;
                })
              }
            />
            <button
              className="btn btn--ghost btn--compact"
              type="button"
              onClick={() =>
                mutate((draft) => {
                  draft.navLinks = draft.navLinks.filter((entry) => entry.id !== item.id);
                })
              }
            >
              {t({ en: 'Delete', ar: 'حذف' })}
            </button>
          </article>
        ))}
        <button
          className="btn btn--primary btn--compact"
          type="button"
          onClick={() =>
            mutate((draft) => {
              draft.navLinks.push({
                id: makeId('nav'),
                pageKey: 'home',
                path: '/',
                label: { en: 'New Link', ar: 'رابط جديد' },
                visible: true,
                order: draft.navLinks.length + 1
              });
            })
          }
        >
          {t({ en: 'Add Nav Link', ar: 'إضافة رابط' })}
        </button>
      </div>
      <div className="admin-group glass-card">
        <h3>{t({ en: 'CTA Buttons', ar: 'أزرار CTA' })}</h3>
        {(siteData?.ctaButtons ?? []).map((cta) => (
          <article className="admin-item" key={cta.id}>
            <label>
              Path
              <input
                value={cta.path}
                onChange={(e) =>
                  mutate((draft) => {
                    const target = draft.ctaButtons.find((entry) => entry.id === cta.id);
                    if (target) target.path = e.target.value;
                  })
                }
              />
            </label>
            <label>
              Style
              <select
                value={cta.style}
                onChange={(e) =>
                  mutate((draft) => {
                    const target = draft.ctaButtons.find((entry) => entry.id === cta.id);
                    if (target) target.style = e.target.value;
                  })
                }
              >
                <option value="primary">primary</option>
                <option value="ghost">ghost</option>
              </select>
            </label>
            <label>
              Visible
              <input
                type="checkbox"
                checked={cta.visible}
                onChange={(e) =>
                  mutate((draft) => {
                    const target = draft.ctaButtons.find((entry) => entry.id === cta.id);
                    if (target) target.visible = e.target.checked;
                  })
                }
              />
            </label>
            <BilingualInput
              label="Text"
              value={cta.text}
              onChange={(lang, value) =>
                mutate((draft) => {
                  const target = draft.ctaButtons.find((entry) => entry.id === cta.id);
                  if (target) target.text[lang] = value;
                })
              }
            />
            <button
              className="btn btn--ghost btn--compact"
              type="button"
              onClick={() =>
                mutate((draft) => {
                  draft.ctaButtons = draft.ctaButtons.filter((entry) => entry.id !== cta.id);
                })
              }
            >
              {t({ en: 'Delete', ar: 'حذف' })}
            </button>
          </article>
        ))}
        <button
          className="btn btn--primary btn--compact"
          type="button"
          onClick={() =>
            mutate((draft) => {
              draft.ctaButtons.push({
                id: makeId('cta'),
                text: { en: 'New CTA', ar: 'زر جديد' },
                path: '/',
                visible: true,
                style: 'primary'
              });
            })
          }
        >
          {t({ en: 'Add CTA', ar: 'إضافة زر' })}
        </button>
      </div>
    </div>
  );

  const renderFaqTab = () =>
    renderCollection(
      'faq',
      [
        { key: 'category', label: 'Category', type: 'select', options: FAQ_CATEGORIES },
        { key: 'question', label: 'Question', type: 'bilingual' },
        { key: 'answer', label: 'Answer', type: 'bilingual-textarea' }
      ],
      () => ({
        id: makeId('faq'),
        category: 'booking',
        question: { en: 'New question', ar: 'سؤال جديد' },
        answer: { en: 'New answer', ar: 'إجابة جديدة' }
      })
    );

  const renderTestimonialsTab = () => (
    <div className="admin-group glass-card">
      {(testimonialsDraft ?? []).map((item) => (
        <article className="admin-item" key={item.id}>
          <BilingualInput
            label="Name"
            value={item.name}
            onChange={(lang, value) =>
              mutateTestimonialsDraft((draft) => {
                const target = draft.find((entry) => entry.id === item.id);
                if (target) target.name[lang] = value;
              })
            }
          />
          <BilingualInput
            label="Role"
            value={item.role}
            onChange={(lang, value) =>
              mutateTestimonialsDraft((draft) => {
                const target = draft.find((entry) => entry.id === item.id);
                if (target) target.role[lang] = value;
              })
            }
          />
          <BilingualInput
            label="Quote"
            value={item.quote}
            textarea
            onChange={(lang, value) =>
              mutateTestimonialsDraft((draft) => {
                const target = draft.find((entry) => entry.id === item.id);
                if (target) target.quote[lang] = value;
              })
            }
          />
          <label>
            Rating
            <input
              type="number"
              value={item.rating ?? 5}
              onChange={(e) =>
                mutateTestimonialsDraft((draft) => {
                  const target = draft.find((entry) => entry.id === item.id);
                  if (target) target.rating = Number(e.target.value || 0);
                })
              }
            />
          </label>
          <button
            className="btn btn--ghost btn--compact"
            type="button"
            onClick={() => {
              mutateTestimonialsDraft((draft) => {
                const next = draft.filter((entry) => entry.id !== item.id);
                draft.splice(0, draft.length, ...next);
              });
              publishStatus(
                'info',
                t({
                  en: 'Testimonial removed from draft. Save to server to apply.',
                  ar: 'تم حذف الشهادة من المسودة. احفظ على السيرفر لتطبيق التعديل.'
                })
              );
            }}
          >
            {t({ en: 'Delete', ar: 'حذف' })}
          </button>
        </article>
      ))}
      <div className="admin-row">
        <button
          className="btn btn--primary btn--compact"
          type="button"
          onClick={() => {
            mutateTestimonialsDraft((draft) => {
              draft.unshift({
                id: makeId('tm'),
                name: { en: 'New guest', ar: 'ضيف جديد' },
                role: { en: 'Role', ar: 'الصفة' },
                quote: { en: 'Quote', ar: 'نص الشهادة' },
                rating: 5
              });
            });
            publishStatus(
              'info',
              t({
                en: 'New testimonial added. Save to server to publish it.',
                ar: 'تمت إضافة شهادة جديدة. احفظ على السيرفر لنشرها.'
              })
            );
          }}
        >
          {t({ en: 'Add Item', ar: 'إضافة عنصر' })}
        </button>
        <button className="btn btn--ghost btn--compact" type="button" onClick={saveTestimonialsTab} disabled={isManualSaving}>
          {isManualSaving ? t({ en: 'Saving...', ar: 'جارٍ الحفظ...' }) : t({ en: 'Save Testimonials', ar: 'حفظ الشهادات' })}
        </button>
        <button
          className="btn btn--ghost btn--compact"
          type="button"
          onClick={() => {
            setTestimonialsDraft(clone(siteData?.testimonials ?? []));
            setIsTestimonialsDirty(false);
            publishStatus('info', t({ en: 'Draft changes discarded.', ar: 'تم تجاهل التعديلات غير المحفوظة.' }));
          }}
          disabled={isManualSaving || !isTestimonialsDirty}
        >
          {t({ en: 'Discard Draft', ar: 'إلغاء المسودة' })}
        </button>
      </div>
    </div>
  );

  const renderOffersTab = () =>
    renderCollection(
      'offers',
      [
        { key: 'tag', label: 'Tag', type: 'bilingual' },
        { key: 'title', label: 'Title', type: 'bilingual' },
        { key: 'description', label: 'Description', type: 'bilingual-textarea' },
        { key: 'price', label: 'Price', type: 'text' },
        { key: 'cta', label: 'CTA', type: 'bilingual' }
      ],
      () => ({
        id: makeId('offer'),
        tag: { en: 'Tag', ar: 'وسم' },
        title: { en: 'Offer title', ar: 'عنوان العرض' },
        description: { en: 'Offer description', ar: 'وصف العرض' },
        price: '$0',
        cta: { en: 'Read more', ar: 'اعرف المزيد' }
      })
    );

  const renderBlogTab = () =>
    renderCollection(
      'blog',
      [
        { key: 'title', label: 'Title', type: 'bilingual' },
        { key: 'excerpt', label: 'Excerpt', type: 'bilingual-textarea' },
        { key: 'date', label: 'Date', type: 'text' },
        { key: 'category', label: 'Category', type: 'text' }
      ],
      () => ({
        id: makeId('blog'),
        title: { en: 'New Post', ar: 'مقال جديد' },
        excerpt: { en: 'Excerpt', ar: 'مقتطف' },
        date: '2026-03-08',
        category: 'insights'
      })
    );

  const renderSeoTab = () => (
    <div className="admin-panel">
      <div className="admin-row">
        <label>
          {t({ en: 'Select SEO Page', ar: 'اختر صفحة SEO' })}
          <select value={selectedSeoPage} onChange={(e) => setSelectedSeoPage(e.target.value)}>
            {[...PAGE_KEYS, 'admin'].map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="admin-group glass-card">
        <BilingualInput
          label="Meta Title"
          value={seoConfig?.title}
          onChange={(lang, value) =>
            mutate((draft) => {
              draft.seo[selectedSeoPage].title[lang] = value;
            })
          }
        />
        <BilingualInput
          label="Meta Description"
          value={seoConfig?.description}
          textarea
          onChange={(lang, value) =>
            mutate((draft) => {
              draft.seo[selectedSeoPage].description[lang] = value;
            })
          }
        />
        <label>
          Keywords
          <input
            value={seoConfig?.keywords ?? ''}
            onChange={(e) =>
              mutate((draft) => {
                draft.seo[selectedSeoPage].keywords = e.target.value;
              })
            }
          />
        </label>
      </div>
    </div>
  );

  const renderThemeTab = () => {
    const theme = siteData?.settings?.theme ?? {};

    const applyPresetToTheme = (preset) => {
      mutate((draft) => {
        draft.settings.theme = {
          ...draft.settings.theme,
          ...preset.colors
        };
      });
      publishStatus(
        'info',
        t({
          en: `${preset.name.en} preset applied. Save to server to publish.`,
          ar: `تم تطبيق ثيم ${preset.name.ar}. احفظ على السيرفر لنشر التعديل.`
        })
      );
    };

    const updateThemeColor = (fieldKey, value) => {
      if (!HEX_COLOR_PATTERN.test(value)) {
        return;
      }
      mutate((draft) => {
        draft.settings.theme[fieldKey] = value;
      });
    };

    return (
      <div className="admin-panel">
        <div className="admin-group glass-card">
          <h3>{t({ en: 'Theme Presets', ar: 'ثيمات جاهزة' })}</h3>
          <p>{t({ en: 'Choose a base style then customize each color below.', ar: 'اختر ستايل جاهز ثم عدّل كل لون كما تريد.' })}</p>
          <div className="admin-theme-presets">
            {THEME_PRESETS.map((preset) => (
              <button key={preset.id} className="admin-theme-preset" type="button" onClick={() => applyPresetToTheme(preset)}>
                <strong>{t(preset.name)}</strong>
                <small>{t(preset.description)}</small>
                <span className="admin-theme-preset__swatches" aria-hidden="true">
                  <i style={{ backgroundColor: preset.colors.ember }} />
                  <i style={{ backgroundColor: preset.colors.crimson }} />
                  <i style={{ backgroundColor: preset.colors.copper }} />
                  <i style={{ backgroundColor: preset.colors.bgMid }} />
                </span>
              </button>
            ))}
          </div>
        </div>

        {THEME_FIELD_GROUPS.map((group) => (
          <div className="admin-group glass-card" key={group.id}>
            <h3>{t(group.title)}</h3>
            <div className="admin-theme-grid">
              {group.fields.map((fieldKey) => {
                const meta = THEME_FIELD_META[fieldKey] ?? {
                  label: { en: fieldKey, ar: fieldKey },
                  hint: { en: '', ar: '' }
                };
                const currentValue = HEX_COLOR_PATTERN.test(theme[fieldKey] ?? '') ? theme[fieldKey] : '#000000';

                return (
                  <article className="admin-theme-card" key={fieldKey}>
                    <div className="admin-theme-card__head">
                      <strong>{t(meta.label)}</strong>
                      <small>{t(meta.hint)}</small>
                    </div>
                    <div className="admin-theme-card__controls">
                      <input type="color" value={currentValue} onChange={(event) => updateThemeColor(fieldKey, event.target.value)} />
                      <code>{(theme[fieldKey] ?? '').toUpperCase()}</code>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}

        <div className="admin-group glass-card">
          <BilingualInput
            label="Site Name"
            value={siteData?.siteName}
            onChange={(lang, value) =>
              mutate((draft) => {
                draft.siteName[lang] = value;
              })
            }
          />
          <BilingualInput
            label="Tagline"
            value={siteData?.siteTagline}
            textarea
            onChange={(lang, value) =>
              mutate((draft) => {
                draft.siteTagline[lang] = value;
              })
            }
          />
        </div>
      </div>
    );
  };

  const renderAnimationTab = () => (
    <div className="admin-panel">
      <div className="admin-group glass-card">
        {['enabled', 'pageTransitions', 'parallax', 'reveal'].map((key) => (
          <label key={key}>
            {key}
            <input
              type="checkbox"
              checked={Boolean(siteData?.settings?.animation?.[key])}
              onChange={(e) =>
                mutate((draft) => {
                  draft.settings.animation[key] = e.target.checked;
                })
              }
            />
          </label>
        ))}
        <label>
          Intensity ({Number(siteData?.settings?.animation?.intensity ?? 0).toFixed(2)})
          <input
            type="range"
            min="0.2"
            max="1.2"
            step="0.01"
            value={siteData?.settings?.animation?.intensity ?? 0.8}
            onChange={(e) =>
              mutate((draft) => {
                draft.settings.animation.intensity = Number(e.target.value);
              })
            }
          />
        </label>
      </div>
    </div>
  );

  const renderDataTab = () => (
    <div className="admin-panel">
      <div className="admin-row">
        <button className="btn btn--primary btn--compact" type="button" onClick={exportJson}>
          {t({ en: 'Export JSON', ar: 'تصدير JSON' })}
        </button>
        <button className="btn btn--ghost btn--compact" type="button" onClick={() => fileInputRef.current?.click()}>
          {t({ en: 'Import JSON', ar: 'استيراد JSON' })}
        </button>
        <button
          className="btn btn--ghost btn--compact"
          type="button"
          onClick={() => {
            resetData();
            publishStatus('success', t({ en: 'Defaults restored.', ar: 'تمت استعادة البيانات الافتراضية.' }));
          }}
        >
          {t({ en: 'Reset Defaults', ar: 'استعادة الافتراضي' })}
        </button>
        <input hidden ref={fileInputRef} type="file" accept="application/json" onChange={onImportFile} />
      </div>
      <div className="admin-group glass-card">
        <p>{t({ en: 'Raw JSON Editor', ar: 'محرر JSON مباشر' })}</p>
        <button className="btn btn--ghost btn--compact" type="button" onClick={() => setRawJson(JSON.stringify(siteData, null, 2))}>
          {t({ en: 'Load Current JSON', ar: 'تحميل JSON الحالي' })}
        </button>
        <textarea rows="14" value={rawJson} onChange={(e) => setRawJson(e.target.value)} />
        <button
          className="btn btn--primary btn--compact"
          type="button"
          onClick={() => {
            try {
              const parsed = JSON.parse(rawJson);
              const ok = importData(parsed);
              publishStatus(
                ok ? 'success' : 'error',
                ok ? t({ en: 'JSON applied.', ar: 'تم تطبيق JSON.' }) : t({ en: 'Invalid JSON payload.', ar: 'بيانات JSON غير صالحة.' })
              );
            } catch {
              publishStatus('error', t({ en: 'Invalid JSON syntax.', ar: 'صيغة JSON غير صحيحة.' }));
            }
          }}
        >
          {t({ en: 'Apply JSON', ar: 'تطبيق JSON' })}
        </button>
      </div>
    </div>
  );

  return (
    <MotionPage>
      <section className="admin-page container">
        <header className="admin-header glass-card">
          <div>
            <p>{t({ en: 'Admin Console', ar: 'لوحة التحكم' })}</p>
            <h1>{t({ en: 'Website Content Management', ar: 'إدارة محتوى الموقع' })}</h1>
          </div>
          <small>
            {syncStatus === 'syncing'
              ? t({ en: 'Syncing changes to backend...', ar: 'جارٍ مزامنة التعديلات مع الباك اند...' })
              : syncStatus === 'offline'
              ? t({ en: 'Backend offline. Changes are kept locally.', ar: 'الباك اند غير متاح. التعديلات محفوظة محليًا.' })
              : syncStatus === 'hydrating'
              ? t({ en: 'Loading data from backend...', ar: 'جارٍ تحميل البيانات من الباك اند...' })
              : hasPendingSync
              ? t({ en: 'Pending changes are waiting to sync.', ar: 'هناك تعديلات معلقة بانتظار المزامنة.' })
              : t({ en: 'All changes are synced to backend.', ar: 'كل التعديلات متزامنة مع الباك إند.' })}
          </small>
          <div className="admin-row">
            <button
              className="btn btn--primary btn--compact"
              type="button"
              onClick={saveNowToServer}
              disabled={syncStatus === 'hydrating' || syncStatus === 'syncing' || isManualSaving}
            >
              {syncStatus === 'syncing' || isManualSaving
                ? t({ en: 'Saving...', ar: 'جارٍ الحفظ...' })
                : t({ en: 'Save Now', ar: 'حفظ الآن' })}
            </button>
            {lastSyncedAt && (
              <small>{t({ en: `Last sync: ${getLastSyncedLabel()}`, ar: `آخر مزامنة: ${getLastSyncedLabel()}` })}</small>
            )}
          </div>
          {syncError && <p className="admin-status">{syncError}</p>}
          {status && <p className="admin-status">{status}</p>}
        </header>

        <div className="admin-tabs">
          {ADMIN_TABS.map((tabId) => (
            <button key={tabId} className={`chip ${tab === tabId ? 'chip--active' : ''}`} type="button" onClick={() => setTab(tabId)}>
              {t(labels[tabId])}
            </button>
          ))}
        </div>

        {tab === 'content' && renderContentTab()}
        {tab === 'images' && renderImagesTab()}
        {tab === 'pages' && renderPagesTab()}
        {tab === 'navigation' && renderNavigationTab()}
        {tab === 'faq' && renderFaqTab()}
        {tab === 'testimonials' && renderTestimonialsTab()}
        {tab === 'offers' && renderOffersTab()}
        {tab === 'blog' && renderBlogTab()}
        {tab === 'seo' && renderSeoTab()}
        {tab === 'theme' && renderThemeTab()}
        {tab === 'animation' && renderAnimationTab()}
        {tab === 'data' && renderDataTab()}
      </section>
    </MotionPage>
  );
};



