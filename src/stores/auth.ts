// stores/auth.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { login as apiLogin } from '../api/api';

export type AuthUser = { id: number; name: string; gender?: string };

type AuthState = {
  user: AuthUser | null;
  loading: boolean;
  login: (p: { id: number; name: string }) => Promise<AuthUser>; // 👈 반환 타입 명시
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: false,
      async login({ id, name }) {
        set({ loading: true });
        try {
          const u = await apiLogin({ id, name });
          // 응답이 비어도 폴백
          const user: AuthUser = {
            id: u?.id ?? id,
            name: u?.name ?? name,
            gender: u?.gender,
          };
          set({ user, loading: false });
          return user; // 👈 반드시 반환
        } catch (e) {
          set({ loading: false });
          throw e;
        }
      },
      logout: () => set({ user: null }),
    }),
    {
      name: 'cow-auth',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (s) => ({ user: s.user }),
    }
  )
);
