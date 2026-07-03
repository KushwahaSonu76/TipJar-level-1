import { useState, useEffect, useCallback } from 'react';
import { getBalance, fundWithFriendbot } from '../lib/stellar';
import { RefreshCw, Coins, Zap } from 'lucide-react';

interface BalanceCardProps {
  publicKey: string;
}

export function BalanceCard({ publicKey }: BalanceCardProps) {
  const [balance, setBalance] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isFunding, setIsFunding] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [needsFunding, setNeedsFunding] = useState<boolean>(false);

  const fetchBalance = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setNeedsFunding(false);
    try {
      const bal = await getBalance(publicKey);
      if (bal === null) {
        setNeedsFunding(true);
        setBalance(null);
      } else {
        setBalance(bal);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch balance');
    } finally {
      setIsLoading(false);
    }
  }, [publicKey]);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  const handleFund = async () => {
    setIsFunding(true);
    setError(null);
    try {
      await fundWithFriendbot(publicKey);
      // Re-fetch balance after funding
      await fetchBalance();
    } catch (err: any) {
      setError(err.message || 'Failed to fund account');
      setIsFunding(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl w-full max-w-md relative overflow-hidden group transition-all hover:border-slate-700 hover:shadow-blue-900/10 hover:shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 z-0" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-200 flex items-center gap-2">
            <Coins className="text-blue-400" /> Testnet Balance
          </h2>
          <button 
            onClick={fetchBalance}
            disabled={isLoading || isFunding}
            className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-all disabled:opacity-50"
            title="Refresh Balance"
          >
            <RefreshCw size={20} className={isLoading || isFunding ? "animate-spin" : ""} />
          </button>
        </div>

        {isLoading ? (
          <div className="h-20 flex items-center justify-center">
            <div className="animate-pulse flex gap-2 items-center text-slate-400">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" />
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        ) : needsFunding ? (
          <div className="text-center p-4 bg-blue-950/30 rounded-xl border border-blue-900/50">
            <p className="text-slate-300 mb-4 text-sm">This testnet account doesn't exist yet.</p>
            <button
              onClick={handleFund}
              disabled={isFunding}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-all disabled:opacity-70 shadow-lg shadow-blue-900/30"
            >
              <Zap size={18} />
              {isFunding ? 'Funding from Friendbot...' : 'Fund with Friendbot'}
            </button>
          </div>
        ) : balance !== null ? (
          <div className="text-center py-4">
            <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 drop-shadow-sm">
              {Number(balance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-2xl text-slate-500">XLM</span>
            </div>
          </div>
        ) : null}

        {error && (
          <div className="mt-4 text-sm text-red-400 bg-red-950/40 p-3 rounded-lg border border-red-900/50">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
