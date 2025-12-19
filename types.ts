
export interface Ad {
  id: string;
  title: string;
  description: string;
  reward: number;
  duration: number; // in seconds
  thumbnail: string;
  category: 'Premium' | 'Standard' | 'Short';
}

export interface UserStats {
  balance: number;
  adsWatched: number;
  dailyEarnings: number;
  level: number;
  referrals: number;
}

export interface EarningHistory {
  day: string;
  amount: number;
}
