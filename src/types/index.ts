// 공용 타입 정의

// User 엔티티 (users 테이블)
export interface User {
  id: number;
  name: string;
  gender: string;
  check_num: number;
  created_at?: string; // ISO Timestamp
}

// Profile 엔티티 (profiles 테이블)
export interface Profile {
  user_id: number;
  nickname: string;
  mbti: string;
  description: string;
  insta_profile: string;
  created_at?: string;
}

// Match 엔티티 (matches 테이블)
export interface Match {
  id: number;
  user_id: number;
  target_id: number;
  created_at?: string;
}

// Stats 엔티티 (stats 테이블)
export interface Stats {
  id: number;
  match_count: number;
}

//Metrics 관련
export type SummaryDto = {
  totalUsers: number; // 기본 기대
  total_users?: number; // 혹시 snake_case면 여기로
};

export type PrizeDto = {
  id: number;
  code: string | null;
  name: string;
  description?: string | null;
  color?: string | null;
  displayOrder: number;
  isActive: boolean;
  isLoser: boolean;
  stock: number; // 글로벌 재고
};

export type RouletteStatusDto = {
  userId: number;
  attemptsLeft: number;
};

export type SpinRequest = {
  userId: number;
  prizeId: number; // 프론트 선택형 (현재 백엔드 방식)
};

export type SpinResponse = {
  success: boolean;
  prizeId: number | null;
  prizeCode: string | null;
  prizeName: string | null;
  attemptsLeft: number;
};

export type SpinHistoryDto = {
  prizeId: number | null; // 꽝이면 null
  won: boolean; // true=당첨, false=꽝
  createdAt: string; // ISO 문자열 (백엔드 LocalDateTime 직렬화 기준)
};

export type PrizeStockDto = {
  id: number;
  name: string;
  stock: number;
};
