// Certificates and completed training, exactly as the documents state them.
// An attendance certificate for a finished course is described as that, never
// as a professional certification, an exam result or an accreditation.
import { asset } from './profile'

export const certificates = [
  {
    id: 'iti-web-python-genai-2026',
    kind: { en: 'Training course completed', ar: 'دورة تدريبية مكتملة' },
    title: {
      en: 'Web Development using Python & Generative AI',
      ar: 'تطوير الويب باستخدام بايثون والذكاء الاصطناعي التوليدي',
    },
    provider: 'Information Technology Institute (ITI)',
    programme: { en: 'Creativa Menofia', ar: 'كريتيفا المنوفية' },
    hours: 126,
    hoursLabel: { en: 'hours', ar: 'ساعة' },
    dates: { en: '09 July 2026 — 30 August 2026', ar: '9 يوليو 2026 — 30 أغسطس 2026' },
    image: asset('img/certificate-iti.jpg'),
    thumb: asset('img/certificate-iti-thumb.jpg'),
    imageAlt: {
      en: 'ITI Creativa Menofia attendance certificate for the Web Development using Python & Generative AI course',
      ar: 'شهادة حضور من معهد تكنولوجيا المعلومات وكريتيفا المنوفية لدورة تطوير الويب باستخدام بايثون والذكاء الاصطناعي التوليدي',
    },
    note: {
      en: 'Attendance certificate for a completed training course.',
      ar: 'شهادة حضور لدورة تدريبية مكتملة.',
    },
  },
]
