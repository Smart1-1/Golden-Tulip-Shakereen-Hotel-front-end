const includesText = (source, fragment) => source.includes(fragment);

export const getFriendlyErrorMessage = (error, fallbackMessage) => {
  const fallback =
    typeof fallbackMessage === 'string' && fallbackMessage.trim()
      ? fallbackMessage.trim()
      : 'حدث خطأ غير متوقع. حاول مرة أخرى.';

  const rawMessage = typeof error?.message === 'string' ? error.message.trim() : '';
  if (!rawMessage) return fallback;

  const lower = rawMessage.toLowerCase();

  if (
    includesText(lower, 'network request failed') ||
    includesText(lower, 'failed to fetch') ||
    includesText(lower, 'proxy could not reach backend') ||
    includesText(lower, 'econnrefused') ||
    includesText(lower, 'econnreset')
  ) {
    return 'تعذر الاتصال بالخادم. تأكد من تشغيل الباك اند ثم أعد المحاولة.';
  }

  if (includesText(lower, 'route not found')) {
    return 'الخدمة المطلوبة غير متاحة حالياً. حاول مرة أخرى بعد لحظات.';
  }

  if (includesText(lower, 'unauthorized') || includesText(lower, 'forbidden')) {
    return 'غير مصرح لك بتنفيذ هذا الإجراء.';
  }

  if (includesText(lower, 'invalid fullname')) {
    return 'الاسم غير صالح. يرجى كتابة الاسم الكامل بشكل صحيح.';
  }

  if (includesText(lower, 'invalid email')) {
    return 'البريد الإلكتروني غير صالح.';
  }

  if (includesText(lower, 'invalid comment')) {
    return 'التعليق غير صالح. اكتب تعليقًا أوضح ثم أعد المحاولة.';
  }

  if (includesText(lower, 'invalid rating')) {
    return 'التقييم غير صالح. اختر من نجمة إلى خمس نجوم.';
  }

  if (includesText(lower, 'invalid checkin') || includesText(lower, 'invalid checkout')) {
    return 'تواريخ الحجز غير صحيحة.';
  }

  if (includesText(lower, 'checkout must be after checkin')) {
    return 'تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول.';
  }

  if (includesText(lower, 'invalid message')) {
    return 'الرسالة غير صالحة. يرجى كتابة رسالة أوضح.';
  }

  if (includesText(lower, 'please wait a few seconds before submitting another review')) {
    return 'تم إرسال تقييم قبل لحظات. انتظر قليلًا ثم أعد الإرسال.';
  }

  if (includesText(lower, 'no image file was provided')) {
    return 'لم يتم اختيار صورة للرفع.';
  }

  if (includesText(lower, 'limit_file_size') || includesText(lower, 'file too large')) {
    return 'حجم الصورة أكبر من المسموح. اختر صورة بحجم أصغر.';
  }

  if (includesText(lower, 'internal server error')) {
    return 'حدث خطأ داخلي في الخادم. حاول مرة أخرى بعد قليل.';
  }

  return fallback;
};

