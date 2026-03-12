import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import { submitPublicTestimonial } from '../../services/testimonialsApi';
import { getFriendlyErrorMessage } from '../../utils/errorMessages';

const STAR_VALUES = [1, 2, 3, 4, 5];

export const GuestReviewSection = () => {
  const { t, appendServerTestimonial } = useSite();
  const { notifySuccess, notifyError } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    comment: '',
    rating: 5
  });

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const testimonial = await submitPublicTestimonial({
        fullName: form.fullName,
        comment: form.comment,
        rating: Number(form.rating)
      });

      appendServerTestimonial?.(testimonial);

      setForm({
        fullName: '',
        comment: '',
        rating: 5
      });

      notifySuccess(
        t({
          en: 'Thank you. Your review was added successfully.',
          ar: 'شكرًا لك. تمت إضافة تقييمك بنجاح.'
        })
      );
    } catch (error) {
      notifyError(
        getFriendlyErrorMessage(
          error,
          t({
            en: 'Could not submit your review. Please try again.',
            ar: 'تعذر إرسال تقييمك. حاول مرة أخرى.'
          })
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="container guest-review" data-reveal>
      <div className="glass-card guest-review__intro">
        <h3 className="section-subtitle">{t({ en: 'Share Your Real Experience', ar: 'شاركنا تجربتك الحقيقية' })}</h3>
        <p>
          {t({
            en: 'Stayed with us recently? Write your comment and star rating to help other guests.',
            ar: 'هل أقمت لدينا مؤخرًا؟ اكتب تعليقك وتقييمك بالنجوم لمساعدة الضيوف الآخرين.'
          })}
        </p>
      </div>

      <form className="glass-card guest-review__form" onSubmit={onSubmit}>
        <label>
          {t({ en: 'Your Name', ar: 'اسمك' })}
          <input
            value={form.fullName}
            onChange={(event) => updateField('fullName', event.target.value)}
            placeholder={t({ en: 'Enter your full name', ar: 'اكتب اسمك الكامل' })}
            required
          />
        </label>

        <label>
          {t({ en: 'Your Review', ar: 'تقييمك' })}
          <textarea
            rows="4"
            value={form.comment}
            onChange={(event) => updateField('comment', event.target.value)}
            placeholder={t({ en: 'Tell us about your stay...', ar: 'احكِ لنا عن تجربتك في الفندق...' })}
            required
          />
        </label>

        <div className="guest-review__rating">
          <p>{t({ en: 'Star Rating', ar: 'عدد النجوم' })}</p>
          <div className="guest-review__stars" role="group" aria-label={t({ en: 'Rating', ar: 'التقييم' })}>
            {STAR_VALUES.map((value) => (
              <button
                key={value}
                className={`guest-review__star ${value <= form.rating ? 'guest-review__star--active' : ''}`}
                type="button"
                onClick={() => updateField('rating', value)}
                aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
              >
                {'\u2605'}
              </button>
            ))}
          </div>
        </div>

        <button className="btn btn--primary" type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? t({ en: 'Submitting...', ar: 'جارٍ الإرسال...' })
            : t({ en: 'Submit Review', ar: 'إرسال التقييم' })}
        </button>
      </form>
    </section>
  );
};
