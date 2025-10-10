// pages/home/HomeHeader.tsx
import CowSvg from '../../assets/cow-logo.svg?react';

export default function HomeHeader() {
  return (
    <div className="fade-up fade-up-delay-1 flex items-center gap-3 mb-4">
      <CowSvg className="h-9 w-9 shrink-0 transition-transform will-change-transform hover:-translate-y-0.5" />
      <div className="text-sm font-medium text-slate-500">
        COW — 명지대학교 IT 서비스 개발 중앙동아리
      </div>
    </div>
  );
}
