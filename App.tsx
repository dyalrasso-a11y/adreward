
import React, { useState, useEffect, useCallback } from 'react';
import { 
  LayoutDashboard, 
  Tv, 
  Wallet, 
  TrendingUp, 
  Users, 
  Settings, 
  LogOut,
  Bell,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  X,
  AlertCircle,
  Coins
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { MOCK_ADS, INITIAL_STATS, MOCK_HISTORY } from './constants';
import { Ad, UserStats } from './types';
import AdCard from './components/AdCard';
import { getEarningTips } from './geminiService';

type View = 'dashboard' | 'ads' | 'wallet' | 'settings';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [stats, setStats] = useState<UserStats>(INITIAL_STATS);
  const [activeAd, setActiveAd] = useState<Ad | null>(null);
  const [pendingAd, setPendingAd] = useState<Ad | null>(null); // For confirmation step
  const [adTimer, setAdTimer] = useState(0);
  const [aiTip, setAiTip] = useState<string>('جاري تحليل أرباحك للحصول على نصائح ذكية...');
  const [isWatching, setIsWatching] = useState(false);
  const [showRewardToast, setShowRewardToast] = useState(false);
  const [lastReward, setLastReward] = useState(0);

  const WITHDRAWAL_MINIMUM = 20;

  // Fetch AI tips
  useEffect(() => {
    const fetchTips = async () => {
      const tip = await getEarningTips(stats.balance, stats.adsWatched);
      setAiTip(tip || 'استمر في العمل الرائع! شاهد الإعلانات يومياً لزيادة دخلك.');
    };
    fetchTips();
  }, [stats.balance, stats.adsWatched]);

  // Ad Timer Logic
  useEffect(() => {
    let interval: any;
    if (isWatching && adTimer > 0) {
      interval = setInterval(() => {
        setAdTimer((prev) => prev - 1);
      }, 1000);
    } else if (isWatching && adTimer === 0) {
      completeAd();
    }
    return () => clearInterval(interval);
  }, [isWatching, adTimer]);

  const handleWatchRequest = (ad: Ad) => {
    setPendingAd(ad);
  };

  const startWatching = () => {
    if (!pendingAd) return;
    setActiveAd(pendingAd);
    setAdTimer(pendingAd.duration);
    setIsWatching(true);
    setPendingAd(null);
  };

  const cancelPendingAd = () => {
    setPendingAd(null);
  };

  const completeAd = () => {
    if (!activeAd) return;
    const reward = activeAd.reward;
    setStats(prev => ({
      ...prev,
      balance: prev.balance + reward,
      adsWatched: prev.adsWatched + 1,
      dailyEarnings: prev.dailyEarnings + reward
    }));
    setLastReward(reward);
    setShowRewardToast(true);
    setIsWatching(false);
    setActiveAd(null);
    setTimeout(() => setShowRewardToast(false), 3000);
  };

  const renderDashboard = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="الرصيد الكلي" value={`$${stats.balance.toFixed(2)}`} icon={<Wallet className="text-blue-400" />} sub="+$0.45 اليوم" />
        <StatCard title="إعلانات اليوم" value={stats.adsWatched.toString()} icon={<Tv className="text-purple-400" />} sub="متبقي 12 إعلان" />
        <StatCard title="أرباح اليوم" value={`$${stats.dailyEarnings.toFixed(2)}`} icon={<TrendingUp className="text-green-400" />} sub="+12% عن أمس" />
        <StatCard title="الإحالات" value={stats.referrals.toString()} icon={<Users className="text-orange-400" />} sub="إحالة جديدة اليوم" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-morphism p-6 rounded-3xl">
          <h3 className="text-xl font-bold mb-6 flex items-center">
            <TrendingUp className="ml-2 text-blue-400" /> تحليل الأرباح الأسبوعي
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_HISTORY}>
                <defs>
                  <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Area type="monotone" dataKey="amount" stroke="#3b82f6" fillOpacity={1} fill="url(#colorAmt)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-morphism p-6 rounded-3xl flex flex-col">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <Sparkles className="ml-2 text-yellow-400" /> نصائح الذكاء الاصطناعي
          </h3>
          <div className="bg-blue-600/10 border border-blue-500/20 p-4 rounded-2xl flex-grow overflow-auto">
            <p className="text-blue-100 text-sm leading-relaxed whitespace-pre-wrap">
              {aiTip}
            </p>
          </div>
          <button className="mt-4 w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-bold transition-all">
            تحديث الاستراتيجية
          </button>
        </div>
      </div>
    </div>
  );

  const renderAds = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">الإعلانات المتوفرة</h2>
        <div className="flex space-x-2 rtl:space-x-reverse">
          <span className="bg-slate-800 px-3 py-1 rounded-full text-xs font-semibold">الكل</span>
          <span className="bg-slate-800/40 text-slate-500 px-3 py-1 rounded-full text-xs font-semibold hover:bg-slate-800 hover:text-white cursor-pointer transition-colors">Premium</span>
          <span className="bg-slate-800/40 text-slate-500 px-3 py-1 rounded-full text-xs font-semibold hover:bg-slate-800 hover:text-white cursor-pointer transition-colors">فيديو قصير</span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_ADS.map((ad) => (
          <AdCard key={ad.id} ad={ad} onWatch={handleWatchRequest} />
        ))}
      </div>
    </div>
  );

  const renderWallet = () => {
    const progress = Math.min((stats.balance / WITHDRAWAL_MINIMUM) * 100, 100);
    const isEligible = stats.balance >= WITHDRAWAL_MINIMUM;

    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-fadeIn">
        <div className="p-6 bg-slate-900 rounded-full border border-slate-800 shadow-xl mb-4">
          <Wallet size={64} className="text-blue-500" />
        </div>
        <h2 className="text-3xl font-bold text-white tracking-tight">المحفظة الرقمية</h2>
        <p className="text-slate-400 max-w-md leading-relaxed">
          يمكنك سحب أرباحك عندما يصل رصيدك إلى الحد الأدنى ({WITHDRAWAL_MINIMUM}$). 
          نحن ندعم PayPal و Bitcoin و Vodafone Cash.
        </p>

        <div className="w-full max-w-xl glass-morphism p-10 rounded-[2.5rem] mt-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Coins size={120} className="text-blue-500" />
          </div>

          <div className="flex justify-between items-end mb-10 relative z-10">
            <div className="text-right">
              <p className="text-slate-400 text-sm font-medium mb-1">إجمالي الرصيد</p>
              <p className="text-5xl font-black text-white tracking-tighter">${stats.balance.toFixed(2)}</p>
            </div>
            <div className="text-left bg-blue-600/10 border border-blue-500/20 text-blue-400 px-4 py-2 rounded-xl text-sm font-bold shadow-sm">
              رتبة: فضية
            </div>
          </div>

          <div className="relative z-10 space-y-3 mb-10">
            <div className="flex justify-between items-center text-sm mb-2">
              <span className="text-slate-400 font-bold">التقدم نحو السحب</span>
              <span className="text-blue-400 font-black">{progress.toFixed(0)}%</span>
            </div>
            
            <div className="h-4 w-full bg-slate-800/50 rounded-full overflow-hidden p-1 border border-slate-700/50 shadow-inner">
              <div 
                className="h-full bg-gradient-to-l from-blue-600 to-cyan-400 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-blue-500/30"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-black text-slate-500 px-1">
              <span>$0</span>
              <span>الحد الأدنى: ${WITHDRAWAL_MINIMUM}</span>
            </div>
          </div>

          <div className="space-y-4 relative z-10">
            <button 
              disabled={!isEligible}
              className={`w-full py-4 rounded-2xl font-black text-lg transition-all transform active:scale-95 ${
                isEligible 
                ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-xl shadow-blue-600/20' 
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              }`}
            >
              {isEligible ? 'سحب الرصيد الآن' : 'سحب الأرباح (مغلق)'}
            </button>
            {!isEligible && (
              <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse text-xs text-slate-500 bg-slate-900/40 py-2 rounded-lg">
                <AlertCircle size={14} />
                <span>متبقي ${(WITHDRAWAL_MINIMUM - stats.balance).toFixed(2)} للوصول للحد الأدنى</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-200 overflow-hidden font-['Cairo']">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-slate-900 border-l border-slate-800 flex flex-col py-6">
        <div className="px-4 lg:px-8 mb-10 flex items-center">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <TrendingUp className="text-white" size={24} />
          </div>
          <span className="hidden lg:block mr-3 text-xl font-bold text-white tracking-tight">AdReward Pro</span>
        </div>

        <nav className="flex-grow px-3 space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} label="لوحة التحكم" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
          <NavItem icon={<Tv size={20} />} label="مشاهدة الإعلانات" active={currentView === 'ads'} onClick={() => setCurrentView('ads')} />
          <NavItem icon={<Wallet size={20} />} label="المحفظة" active={currentView === 'wallet'} onClick={() => setCurrentView('wallet')} />
          <NavItem icon={<Users size={20} />} label="الإحالات" />
          <NavItem icon={<Settings size={20} />} label="الإعدادات" active={currentView === 'settings'} onClick={() => setCurrentView('settings')} />
        </nav>

        <div className="px-3 pt-6 border-t border-slate-800">
          <button className="flex items-center w-full p-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all">
            <LogOut size={20} />
            <span className="hidden lg:block mr-3 font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 glass-morphism border-b border-slate-800 flex items-center justify-between px-6 lg:px-10 shrink-0">
          <h1 className="text-xl font-bold text-white">
            {currentView === 'dashboard' && 'لوحة التحكم'}
            {currentView === 'ads' && 'سوق الإعلانات'}
            {currentView === 'wallet' && 'إدارة الرصيد'}
            {currentView === 'settings' && 'الإعدادات'}
          </h1>

          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <button className="p-2 text-slate-400 hover:text-white relative">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center bg-slate-800/50 p-1 pr-4 rounded-2xl border border-slate-700">
              <div className="hidden sm:block">
                <p className="text-xs text-slate-400">مرحباً، محمد</p>
                <p className="text-sm font-bold text-white">${stats.balance.toFixed(2)}</p>
              </div>
              <div className="w-10 h-10 bg-slate-700 rounded-xl mr-3 flex items-center justify-center overflow-hidden">
                <img src="https://picsum.photos/seed/user/100" alt="User" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-grow overflow-y-auto p-6 lg:p-10">
          {currentView === 'dashboard' && renderDashboard()}
          {currentView === 'ads' && renderAds()}
          {currentView === 'wallet' && renderWallet()}
        </div>
      </main>

      {/* Confirmation Modal */}
      {pendingAd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="glass-morphism w-full max-w-md p-8 rounded-3xl border border-blue-500/30 shadow-2xl animate-scaleUp">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-4 bg-blue-500/20 rounded-full">
                <AlertCircle className="text-blue-400" size={48} />
              </div>
              <h2 className="text-2xl font-bold text-white">تأكيد المشاهدة</h2>
              <p className="text-slate-300 leading-relaxed">
                هل أنت متأكد أنك تريد قضاء <span className="text-blue-400 font-bold">{pendingAd.duration} ثانية</span> لمشاهدة هذا الإعلان مقابل <span className="text-green-400 font-bold">${pendingAd.reward.toFixed(2)}</span>؟
              </p>
              <div className="w-full pt-6 grid grid-cols-2 gap-4">
                <button 
                  onClick={cancelPendingAd}
                  className="py-3 px-6 rounded-2xl bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors"
                >
                  إلغاء
                </button>
                <button 
                  onClick={startWatching}
                  className="py-3 px-6 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20"
                >
                  تأكيد وابدأ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ad Watch Overlay */}
      {isWatching && activeAd && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col">
          <div className="h-1 bg-slate-800 w-full relative">
            <div 
              className="absolute top-0 right-0 h-full bg-blue-500 transition-all duration-1000 ease-linear"
              style={{ width: `${(adTimer / activeAd.duration) * 100}%` }}
            />
          </div>
          <div className="p-4 flex justify-between items-center glass-morphism">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center ml-4">
                <Sparkles className="text-white" size={20} />
              </div>
              <div>
                <h3 className="font-bold text-white">{activeAd.title}</h3>
                <p className="text-xs text-slate-400">شاهد الإعلان بالكامل للحصول على المكافأة</p>
              </div>
            </div>
            <div className="text-2xl font-mono font-bold text-blue-400">
              00:{adTimer < 10 ? `0${adTimer}` : adTimer}
            </div>
          </div>
          <div className="flex-grow flex items-center justify-center relative group">
             <img 
               src={activeAd.thumbnail} 
               className="max-w-4xl w-full aspect-video object-cover rounded-3xl shadow-2xl shadow-blue-500/10 border-4 border-slate-800"
               alt="Watching ad"
             />
             <div className="absolute inset-0 flex items-center justify-center bg-black/60 pointer-events-none group-hover:opacity-10 transition-opacity">
                <p className="text-white text-xl font-bold">الإعلان قيد التشغيل...</p>
             </div>
          </div>
          <div className="p-6 text-center text-slate-500 text-sm">
             يتم التحقق من المشاهدة بواسطة نظام الأمان الذكي
          </div>
        </div>
      )}

      {/* Reward Toast */}
      {showRewardToast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] animate-bounceIn">
           <div className="bg-green-600 text-white px-8 py-4 rounded-full shadow-2xl flex items-center space-x-3 rtl:space-x-reverse border border-white/10">
              <CheckCircle2 size={24} />
              <div className="text-right">
                <p className="font-bold">تمت إضافة المكافأة!</p>
                <p className="text-xs opacity-90">لقد ربحت +${lastReward.toFixed(2)}</p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

// Helper Components
interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center w-full p-3 rounded-xl transition-all duration-300 ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
    }`}
  >
    {icon}
    <span className="hidden lg:block mr-3 font-semibold">{label}</span>
  </button>
);

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  sub: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, sub }) => (
  <div className="glass-morphism p-5 rounded-3xl hover:border-blue-500/30 transition-colors group">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-slate-800 rounded-xl group-hover:bg-blue-600/20 transition-colors">{icon}</div>
      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${sub.includes('+') ? 'bg-green-500/10 text-green-400' : 'bg-slate-700 text-slate-400'}`}>
        {sub}
      </span>
    </div>
    <h4 className="text-slate-400 text-xs font-medium mb-1">{title}</h4>
    <p className="text-2xl font-black text-white tracking-tight">{value}</p>
  </div>
);

export default App;
