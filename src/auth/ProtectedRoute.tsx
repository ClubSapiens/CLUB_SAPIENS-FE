import { Navigate, useLocation } from 'react-router-dom';
import { PropsWithChildren } from 'react';
import { useAuthStore } from '../store/authStore';

/**
 * 로그인 필요 페이지를 보호하는 래퍼.
 * - user가 없으면 /login 으로 리다이렉트
 * - role을 주면 /login?role=... 형태로 보내서 UX 유지
 * - redirectTo가 있으면 로그인 성공 후 돌아올 경로를 search로 넘겨둘 수도 있음
 */
type ProtectedRouteProps = PropsWithChildren<{
  role?: 'dashboard' | 'myPage' | string;
  redirectTo?: string;
  children: React.ReactNode; //로그인이 성공했을 경우.
}>;

export default function ProtectedRoute({
  role,
  redirectTo,
  children, //children 주목.
}: ProtectedRouteProps) {
  const user = useAuthStore((s) => s.user);
  const location = useLocation();

  if (!user) {
    const target = redirectTo ?? location.pathname + location.search;
    const loginPath = role
      ? `/login?role=${encodeURIComponent(role)}&next=${encodeURIComponent(
          target
        )}`
      : `/login?next=${encodeURIComponent(target)}`;

    return <Navigate to={loginPath} state={{ toast: 'auth_required' }} />; //로그인이 되어있지 않다면
  }

  return children; //로그인이 되어있다면 ProtectedRoute 컴포넌트의 자식인 우리가 움직여야할 페이지 컴포넌트로 이동.
}
