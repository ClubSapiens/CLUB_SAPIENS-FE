export default function HeroTitle() {
  return (
    <>
      <h1 className="fade-up fade-up-delay-2 text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
          COW 6기 모집중
        </span>{' '}
        <span className="align-middle">🔍</span>
      </h1>

      <p className="fade-up fade-up-delay-3 mt-4 text-lg md:text-xl text-slate-700 leading-relaxed">
        우리와 함께 더 나은 명지를 만들어갈 <br className="hidden md:block" />
        인재를 기다립니다.
      </p>

      <div className="fade-up fade-up-delay-3 mt-3 text-slate-600 font-medium">
        2025.08.24 ~ 2025.09.06
      </div>
    </>
  );
}
