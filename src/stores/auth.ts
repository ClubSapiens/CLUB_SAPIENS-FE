import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { login as apiLogin } from '../api/api';

export type AuthUser = { id: number; name: string; gender?: string };

type AuthState = {
  //이게 전역 상태의 타입들
  user: AuthUser | null;
  loading: boolean;
  login: (p: { id: number; name: string }) => Promise<void>;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      //전역상태설계 구축한 부분임.
      user: null,
      loading: false,
      login: async ({ id, name }) => {
        set({ loading: true });
        try {
          const u = await apiLogin({ id, name }); // 서버가 검증/생성해서 돌려줌 가정
          set({
            user: { id: u?.id ?? id, name: u?.name ?? name, gender: u?.gender },
            loading: false,
          });
        } catch (e) {
          set({ loading: false });
          throw e;
        }
      },
      logout: () => set({ user: null }),
    }),
    {
      name: 'cow-auth',
      storage: createJSONStorage(() => sessionStorage), // 탭 단위
      partialize: (s) => ({ user: s.user }),
    }
  )
);
