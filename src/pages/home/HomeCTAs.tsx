import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/auth';

export default function HomeCTAs() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  return (
    <section className="fade-up fade-up-delay-4 pt-8 md:pt-10 flex flex-col items-center gap-4 md:gap-5">
      <button
        onClick={() => navigate('/signup')}
        className="w-72 md:w-80 h-14 rounded-2xl font-bold text-lg md:text-xl bg-slate-900 text-white shadow-[0_8px_20px_rgba(15,23,42,0.15)] transition-all hover:shadow-[0_12px_24px_rgba(15,23,42,0.18)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
        aria-label="회원가입"
      >
        회원가입
      </button>

      <button
        onClick={() => navigate(user ? '/dashboard' : '/login?role=dashboard')}
        className="w-72 md:w-80 h-14 rounded-2xl font-bold text-lg md:text-xl bg-white text-slate-900 shadow-[0_6px_16px_rgba(0,0,0,0.08)] border border-slate-200 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(0,0,0,0.10)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
      >
        다른 사람 카드 보러가기
      </button>

      <button
        onClick={() => navigate(user ? '/myPage' : '/login?role=myPage')}
        className="w-72 md:w-80 h-14 rounded-2xl font-bold text-lg md:text-xl bg-white text-slate-900 shadow-[0_6px_16px_rgba(0,0,0,0.08)] border border-slate-200 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(0,0,0,0.10)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
      >
        내가 뽑은 사람 확인하기
      </button>

      <button
        onClick={() =>
          window.open(
            'https://ddingdong.mju.ac.kr/club/91',
            '_blank',
            'noopener,noreferrer'
          )
        }
        className="w-72 md:w-80 h-14 rounded-2xl font-bold text-lg md:text-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-[0_10px_24px_rgba(2,132,199,0.35)] transition-all hover:shadow-[0_14px_28px_rgba(2,132,199,0.45)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-600"
      >
        COW 지원하기
      </button>

      <button
        onClick={() => navigate('/roulette')}
        className="w-72 md:w-80 h-14 rounded-2xl font-bold text-lg md:text-xl bg-gradient-to-r from-violet-500 to-fuchsia-600 text-white shadow-[0_10px_24px_rgba(139,92,246,0.35)] transition-all hover:shadow-[0_14px_28px_rgba(139,92,246,0.45)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-violet-600"
      >
        룰렛 돌리기!
      </button>

      <button
        onClick={() =>
          window.open(
            'https://www.instagram.com/mju_cow/',
            '_blank',
            'noopener,noreferrer'
          )
        }
        className="w-72 md:w-80 h-14 rounded-2xl font-bold text-lg md:text-xl bg-white text-slate-900 shadow-[0_6px_16px_rgba(0,0,0,0.08)] border border-slate-200 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(0,0,0,0.10)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
      >
        COW 인스타그램
      </button>
    </section>
  );
}
