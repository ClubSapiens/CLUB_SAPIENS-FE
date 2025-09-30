import { useEffect, useMemo, useState } from 'react';
import { ChevronLeftIcon } from '@radix-ui/react-icons';
import { useNavigate } from 'react-router-dom';

import {
  getRoulettePrizes,
  getRouletteStatus,
  postRouletteSpin,
  getRouletteSpins,
  getRoulettePrizeStocks,
} from '../../api/api';

import type {
  PrizeDto,
  RouletteStatusDto,
  SpinHistoryDto,
  SpinResponse,
} from '../../types/index';

// ⚠️ 유저 ID는 로그인/전역에서 가져온다고 가정 (예: recoil/context/route param)
const USER_ID = 42;

export default function RoulettePage() {
  const navigate = useNavigate();

  // 서버 데이터 상태
  const [prizes, setPrizes] = useState<PrizeDto[]>([]);
  const [status, setStatus] = useState<RouletteStatusDto | null>(null);
  const [stocks, setStocks] = useState<Record<number, number>>({}); // prizeId -> stock
  const [spins, setSpins] = useState<SpinHistoryDto[]>([]);

  // UI 상태
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<SpinResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const attemptsLeft = status?.attemptsLeft ?? 0;

  // 초기 로드: 경품/상태/내역/재고
  useEffect(() => {
    (async () => {
      try {
        const [p, s, h, st] = await Promise.all([
          getRoulettePrizes(),
          getRouletteStatus(USER_ID),
          getRouletteSpins(USER_ID),
          getRoulettePrizeStocks(),
        ]);

        setPrizes(p);
        setStatus(s);
        setSpins(h);
        setStocks(Object.fromEntries(st.map((x) => [x.id, x.stock])));
      } catch (e: any) {
        console.error(e);
        setError(
          e?.response?.data?.message ?? '초기 데이터 로드에 실패했어요.'
        );
      }
    })();
  }, []);

  // 보기 좋게 라벨/재고를 매핑
  const prettyStocks = useMemo(() => {
    return prizes
      .filter((p) => !p.isLoser) // 꽝 제외
      .map((p) => ({
        id: p.id,
        name: p.name,
        stock: stocks[p.id] ?? p.stock ?? 0,
      }));
  }, [prizes, stocks]);

  const handleSpin = async () => {
    setError(null);
    setResult(null);
    if (!status || attemptsLeft <= 0) {
      setError('더 이상 시도할 수 없어요.');
      return;
    }

    // (전략 1) 프론트 선택형이면: 프론트에서 후보 중 하나 id를 전달
    // 여기서는 예시로 가장 앞 경품을 선택; 실제로는 룰렛 UI에서 선택한 id를 넣으세요.
    const chosenPrizeId =
      prizes.find(
        (p) => p.isActive && !p.isLoser && (stocks[p.id] ?? p.stock ?? 0) > 0
      )?.id ?? prizes.find((p) => p.isActive)?.id;

    if (!chosenPrizeId) {
      setError('현재 추첨 가능한 경품이 없어요.');
      return;
    }

    setSpinning(true);
    try {
      // 1) 스핀 실행
      const res = await postRouletteSpin({
        userId: USER_ID,
        prizeId: chosenPrizeId,
      });
      setResult(res);

      // 2) 상태/내역/재고 갱신 (최신화)
      const [s, h, st] = await Promise.all([
        getRouletteStatus(USER_ID),
        getRouletteSpins(USER_ID),
        getRoulettePrizeStocks(),
      ]);
      setStatus(s);
      setSpins(h);
      setStocks(Object.fromEntries(st.map((x) => [x.id, x.stock])));
    } catch (e: any) {
      console.error(e);
      const msg =
        e?.response?.data?.message ??
        e?.response?.data?.error ??
        '스핀에 실패했어요. 잠시 후 다시 시도해 주세요.';
      setError(msg);
    } finally {
      setSpinning(false);
    }
  };

  const msg = useMemo(() => {
    if (!result) return '';
    if (result.prizeId == null) {
      return '아쉽지만 꽝입니다… 다음 기회에! 🥲';
    }
    return `축하합니다! ${result.prizeName ?? '당첨'} 🎉`;
  }, [result]);

  return (
    <div className="min-h-dvh w-dvw bg-[radial-gradient(1200px_800px_at_20%_-10%,#f1f5f9_0%,transparent_60%),radial-gradient(1200px_800px_at_120%_10%,#e0f2fe_0%,transparent_55%)]">
      <main className="px-4 sm:px-6 py-4 sm:py-6 min-h-dvh flex items-start sm:items-center justify-center">
        <div
          className="w-full max-w-[560px] rounded-3xl bg-white/80 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-black/5 p-4 sm:p-6 md:p-8"
          style={{
            paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 16px)',
          }}
        >
          {/* 헤더 */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-lg hover:bg-slate-100 active:scale-[0.99] transition"
              aria-label="뒤로 가기"
            >
              <ChevronLeftIcon width={22} height={22} />
            </button>
            <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-900">
              COW 룰렛 이벤트
            </h1>
            <div className="w-6" />
          </div>

          {/* 남은 시도 */}
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            {status
              ? `남은 기회: ${status.attemptsLeft}회`
              : '남은 기회를 불러오는 중…'}
          </p>

          {/* 글로벌 재고 표시 (서버 값) */}
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-slate-700">
            {prettyStocks.map((p) => (
              <div
                key={p.id}
                className="rounded-xl border border-slate-200 bg-white p-3"
              >
                <div className="font-medium">{p.name} 잔여</div>
                <div className="mt-0.5 text-xl sm:text-2xl font-semibold tabular-nums">
                  {p.stock}
                </div>
              </div>
            ))}
          </div>

          {/* 결과 원 */}
          <div className="mt-6 grid place-items-center">
            <div
              className="rounded-full border-4 border-slate-200 grid place-items-center"
              style={{
                width: 'clamp(220px, 82vw, 420px)',
                height: 'clamp(220px, 82vw, 420px)',
              }}
            >
              <div className="text-center px-3">
                <div className="text-[11px] sm:text-xs text-slate-500">
                  결과
                </div>
                <div className="mt-1 text-base sm:text-lg font-semibold text-slate-900">
                  {result ? result.prizeName ?? '꽝' : '—'}
                </div>
              </div>
            </div>
          </div>

          {/* 버튼 */}
          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
            <button
              onClick={handleSpin}
              disabled={spinning || !status || attemptsLeft <= 0}
              className="h-12 w-full sm:w-auto sm:px-6 rounded-2xl font-bold text-white bg-slate-900 disabled:opacity-60
                         shadow-[0_8px_20px_rgba(15,23,42,0.18)] active:scale-[0.99] transition"
            >
              {spinning
                ? '돌리는 중…'
                : attemptsLeft > 0
                ? '룰렛 돌리기'
                : '기회 소진'}
            </button>
            <button
              onClick={() => navigate('/')}
              className="h-12 w-full sm:w-auto sm:px-6 rounded-2xl font-bold bg-white text-slate-900 border border-slate-200
                         hover:bg-slate-50 active:scale-[0.99] transition"
            >
              메인으로
            </button>
          </div>

          {/* 메시지 */}
          {error && (
            <p className="mt-4 text-center text-sm text-rose-600">{error}</p>
          )}
          {result && !error && (
            <p className="mt-4 text-center text-sm sm:text-base font-medium text-slate-800">
              {msg}
            </p>
          )}

          {/* 내 스핀 내역 */}
          <div className="mt-6">
            <h2 className="text-sm font-semibold text-slate-800">
              내 스핀 내역
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {spins.length === 0 && (
                <li className="text-slate-500">아직 내역이 없어요.</li>
              )}
              {spins.map((s, i) => (
                <li key={i} className="flex items-center justify-between">
                  <span>{s.won ? '당첨' : '꽝'}</span>
                  <span className="text-slate-500">
                    {new Date(s.createdAt).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-center text-[11px] sm:text-xs text-slate-500">
            ※ 추첨/재고/로그는 <b>서버</b>에서 관리됩니다.
          </p>
        </div>
      </main>
    </div>
  );
}
