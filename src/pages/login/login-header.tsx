interface LoginHeaderProps {
  subtitle: string;
}

export default function LoginHeader({ subtitle }: LoginHeaderProps) {
  return (
    <header className="mb-6">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
        로그인
      </h1>
      <p className="mt-2 text-slate-600">{subtitle}</p>
    </header>
  );
}
