import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import { submitContactRequest } from '../../services/inquiriesApi';
import { getFriendlyErrorMessage } from '../../utils/errorMessages';

export const ContactPanel = ({ info }) => {
  const { t } = useSite();
  const { notifySuccess, notifyError } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    topic: '',
    message: ''
  });

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      await submitContactRequest(form);
      notifySuccess(
        t({
          en: 'Your message has been sent successfully.',
          ar: 'تم إرسال رسالتك بنجاح.'
        })
      );

      setForm({
        fullName: '',
        email: '',
        phone: '',
        topic: '',
        message: ''
      });
    } catch (error) {
      notifyError(
        getFriendlyErrorMessage(
          error,
          t({
            en: 'Could not send your message. Please try again.',
            ar: 'تعذر إرسال الرسالة. حاول مرة أخرى.'
          })
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="container contact-panel">
      <div className="glass-card contact-panel__info" data-reveal>
        <h3>{t({ en: 'Contact Channels', ar: 'قنوات التواصل' })}</h3>
        <p>{t(info?.address)}</p>
        <p>{t({ en: 'Phones', ar: 'الهواتف' })}</p>
        <ul>
          {info?.phones?.map((phone) => (
            <li key={phone}>{phone}</li>
          ))}
        </ul>
        <p>{t({ en: 'Emails', ar: 'البريد الإلكتروني' })}</p>
        <ul>
          {info?.emails?.map((email) => (
            <li key={email}>{email}</li>
          ))}
        </ul>
      </div>
      <form className="glass-card contact-panel__form" data-reveal onSubmit={onSubmit}>
        <h3>{t({ en: 'Send a Message', ar: 'أرسل رسالة' })}</h3>
        <label>
          {t({ en: 'Full Name', ar: 'الاسم الكامل' })}
          <input value={form.fullName} onChange={(e) => updateField('fullName', e.target.value)} placeholder={t({ en: 'Your name', ar: 'اسمك' })} required />
        </label>
        <label>
          {t({ en: 'Email', ar: 'البريد الإلكتروني' })}
          <input type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} placeholder="name@email.com" required />
        </label>
        <label>
          {t({ en: 'Phone', ar: 'الهاتف' })}
          <input value={form.phone} onChange={(e) => updateField('phone', e.target.value)} placeholder={t({ en: 'Optional', ar: 'اختياري' })} />
        </label>
        <label>
          {t({ en: 'Topic', ar: 'الموضوع' })}
          <input
            value={form.topic}
            onChange={(e) => updateField('topic', e.target.value)}
            placeholder={t({ en: 'Reservation / Event / Media', ar: 'حجز / فعالية / إعلام' })}
          />
        </label>
        <label>
          {t({ en: 'Message', ar: 'الرسالة' })}
          <textarea rows="4" value={form.message} onChange={(e) => updateField('message', e.target.value)} placeholder={t({ en: 'Tell us what you need...', ar: 'أخبرنا بما تحتاج...' })} required />
        </label>
        <button className="btn btn--primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? t({ en: 'Sending...', ar: 'جارٍ الإرسال...' }) : t({ en: 'Send Request', ar: 'إرسال الطلب' })}
        </button>
      </form>
    </section>
  );
};
