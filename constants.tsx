
import { Ad, EarningHistory } from './types';

export const MOCK_ADS: Ad[] = [
  {
    id: '1',
    title: 'تطبيق التداول الجديد',
    description: 'شاهد مميزات أسرع تطبيق تداول في الشرق الأوسط.',
    reward: 0.50,
    duration: 30,
    thumbnail: 'https://picsum.photos/seed/trading/400/225',
    category: 'Premium'
  },
  {
    id: '2',
    title: 'عالم السيارات الكهربائية',
    description: 'تعرف على أحدث موديلات تسلا لعام 2024.',
    reward: 0.15,
    duration: 15,
    thumbnail: 'https://picsum.photos/seed/cars/400/225',
    category: 'Standard'
  },
  {
    id: '3',
    title: 'دورة البرمجة الشاملة',
    description: 'ابدأ رحلتك في تعلم React و TypeScript اليوم.',
    reward: 0.25,
    duration: 20,
    thumbnail: 'https://picsum.photos/seed/coding/400/225',
    category: 'Standard'
  },
  {
    id: '4',
    title: 'أفضل وجهات السفر',
    description: 'اكتشف جمال جزر المالديف في دقيقة واحدة.',
    reward: 0.10,
    duration: 10,
    thumbnail: 'https://picsum.photos/seed/travel/400/225',
    category: 'Short'
  },
  {
    id: '5',
    title: 'مستقبل الذكاء الاصطناعي',
    description: 'كيف يغير Gemini حياتنا اليومية؟',
    reward: 0.75,
    duration: 45,
    thumbnail: 'https://picsum.photos/seed/ai/400/225',
    category: 'Premium'
  }
];

export const INITIAL_STATS = {
  balance: 12.45,
  adsWatched: 142,
  dailyEarnings: 1.20,
  level: 5,
  referrals: 8
};

export const MOCK_HISTORY: EarningHistory[] = [
  { day: 'السبت', amount: 0.8 },
  { day: 'الأحد', amount: 1.2 },
  { day: 'الاثنين', amount: 1.5 },
  { day: 'الثلاثاء', amount: 0.9 },
  { day: 'الأربعاء', amount: 2.1 },
  { day: 'الخميس', amount: 1.8 },
  { day: 'الجمعة', amount: 1.2 },
];
