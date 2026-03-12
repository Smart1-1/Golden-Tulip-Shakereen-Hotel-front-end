import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import { submitBookingRequest } from '../../services/inquiriesApi';
import { getFriendlyErrorMessage } from '../../utils/errorMessages';

export const BookingForm = ({ bookingSettings, roomPrices = [] }) => {
  const { t } = useSite();
  const { notifySuccess, notifyError } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    checkIn: bookingSettings?.checkInDefault ?? '2026-04-10',
    checkOut: bookingSettings?.checkOutDefault ?? '2026-04-13',
    adults: bookingSettings?.adultsDefault ?? 2,
    children: bookingSettings?.childrenDefault ?? 0,
    roomType: bookingSettings?.roomTypes?.[0]?.id ?? '',
    notes: ''
  });

  const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      await submitBookingRequest({
        ...form,
        adults: Number(form.adults),
        children: Number(form.children)
      });

      notifySuccess(
        t({
          en: 'Your booking request has been sent successfully.',
          ar: 'تم إرسال طلب الحجز بنجاح.'
        })
      );

      setForm((prev) => ({
        ...prev,
        notes: ''
      }));
    } catch (error) {
      notifyError(
        getFriendlyErrorMessage(
          error,
          t({
            en: 'Could not send booking request. Please try again.',
            ar: 'تعذر إرسال طلب الحجز. حاول مرة أخرى.'
          })
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="container booking-wrap">
      <form className="glass-card booking-form" data-reveal onSubmit={onSubmit}>
        <h3>{t({ en: 'Build Your Stay', ar: 'ابنِ إقامتك' })}</h3>
        <div className="booking-grid">
          <label className="booking-grid__full">
            {t({ en: 'Full Name', ar: 'الاسم الكامل' })}
            <input value={form.fullName} onChange={(e) => updateField('fullName', e.target.value)} required />
          </label>
          <label>
            {t({ en: 'Email', ar: 'البريد الإلكتروني' })}
            <input type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} required />
          </label>
          <label>
            {t({ en: 'Phone', ar: 'الهاتف' })}
            <input value={form.phone} onChange={(e) => updateField('phone', e.target.value)} />
          </label>
          <label>
            {t({ en: 'Check-in', ar: 'تاريخ الوصول' })}
            <input type="date" value={form.checkIn} onChange={(e) => updateField('checkIn', e.target.value)} required />
          </label>
          <label>
            {t({ en: 'Check-out', ar: 'تاريخ المغادرة' })}
            <input type="date" value={form.checkOut} onChange={(e) => updateField('checkOut', e.target.value)} required />
          </label>
          <label>
            {t({ en: 'Adults', ar: 'البالغون' })}
            <input type="number" min="1" max="8" value={form.adults} onChange={(e) => updateField('adults', e.target.value)} required />
          </label>
          <label>
            {t({ en: 'Children', ar: 'الأطفال' })}
            <input type="number" min="0" max="8" value={form.children} onChange={(e) => updateField('children', e.target.value)} required />
          </label>
          <label className="booking-grid__full">
            {t({ en: 'Room Type', ar: 'نوع الغرفة' })}
            <select value={form.roomType} onChange={(e) => updateField('roomType', e.target.value)} required>
              {bookingSettings?.roomTypes?.map((room) => (
                <option key={room.id} value={room.id}>
                  {t(room.label)}
                </option>
              ))}
            </select>
          </label>
          <label className="booking-grid__full">
            {t({ en: 'Special Notes', ar: 'ملاحظات خاصة' })}
            <textarea rows="3" value={form.notes} onChange={(e) => updateField('notes', e.target.value)} />
          </label>
        </div>
        <button className="btn btn--primary" type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? t({ en: 'Sending...', ar: 'جارٍ الإرسال...' })
            : t({ en: 'Confirm Booking Request', ar: 'تأكيد طلب الحجز' })}
        </button>
      </form>

      <div className="glass-card booking-summary" data-reveal>
        <h3>{t({ en: 'Quick Rate Reference', ar: 'مرجع أسعار سريع' })}</h3>
        <ul>
          {roomPrices.map((row) => (
            <li key={row.id}>
              <span>{t(row.name)}</span>
              <strong>{row.price}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
