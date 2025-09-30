import { useAuthStore } from '../../stores/auth';
import { useNavigate } from 'react-router-dom';

export default function WelcomeBanner() {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <div className="fade-up fade-up-delay-1 mb-5 flex items-center justify-between rounded-2xl border border-emerald-200/60 bg-emerald-50/80 text-emerald-900 px-4 py-3">
      <p className="text-sm md:text-base">
        <span className="font-semibold">{user.name}</span> 님, 환영합니다! 🎉
      </p>
      <button
        onClick={() => navigate('/myPage')}
        className="ml-3 inline-flex items-center rounded-xl border border-emerald-300 bg-white/70 px-3 py-1.5 text-sm font-medium text-emerald-700 hover:bg-white transition-colors"
      >
        내 페이지로 이동
      </button>
    </div>
  );
}
