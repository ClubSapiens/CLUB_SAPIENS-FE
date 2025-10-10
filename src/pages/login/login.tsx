import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageShell from '../shell/pageshell';
import LoginHeader from './login-header';
import LoginForm from './login-form';

export default function Login() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role');

  const subtitle = useMemo(() => {
    if (role === 'dashboard') return '상대 카드를 보려면 로그인하세요.';
    if (role === 'myPage') return '내가 선택한 지원자 목록을 보려면 로그인하세요.';
    return '학번과 이름으로 로그인하세요.';
  }, [role]);

  return (
    <PageShell>
      <div>
        <LoginHeader subtitle={subtitle} />
        <LoginForm role={role} />
      </div>
    </PageShell>
  );
}
