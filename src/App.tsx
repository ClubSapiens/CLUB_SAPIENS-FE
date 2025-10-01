import { useEffect, useState } from 'react';
import { getSummaryMetrics } from './api/api';
import { SummaryDto } from './types';
import HomeLayout from './pages/home/HomeLayout';
import HomeHeader from './pages/home/HomeHeader';
import HeroTitle from './pages/home/HeroTitle';
import WelcomeBanner from './pages/home/WelcomBanner';
import StatBadges from './pages/home/StatBadges';
import HomeCTAs from './pages/home/HomeCTAs';

function App() {
  const [summary, setSummary] = useState<SummaryDto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const s = await getSummaryMetrics();
        setSummary(s);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <HomeLayout>
      <HomeHeader />
      <WelcomeBanner />
      <HeroTitle />
      <StatBadges loading={loading} total={summary?.totalUsers ?? 0} />
      <HomeCTAs />
      <p className="fade-up fade-up-delay-5 mt-6 text-center text-sm text-slate-500">
        프로그램 및 일정은 상황에 따라 일부 변경될 수 있습니다.
      </p>
      <p className="mt-5 text-center text-xs text-slate-400">
        Developed & Designed By :{' '}
        <a
          href="https://github.com/ChoiTheCreator"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-slate-600 transition-colors"
        >
          Choi Wonbin
        </a>
      </p>
    </HomeLayout>
  );
}

export default App;
