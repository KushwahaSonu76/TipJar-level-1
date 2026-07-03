import { useState } from 'react';
import { sendPayment } from '../lib/stellar';
import { Send, AlertCircle } from 'lucide-react';
import { StrKey } from '@stellar/stellar-sdk';

interface SendPaymentFormProps {
  senderPublicKey: string;
  onSuccess: (txHash: string) => void;
}

export function SendPaymentForm({ senderPublicKey, onSuccess }: SendPaymentFormProps) {
  const [destination, setDestination] = useState('');
  const [amount, setAmount] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!StrKey.isValidEd25519PublicKey(destination)) {
      setError("Invalid destination public key");
      return;
    }

    if (isNaN(Number(amount)) || Number(amount) <= 0) {
      setError("Amount must be greater than 0");
      return;
    }

    setIsSending(true);
    try {
      const txHash = await sendPayment(senderPublicKey, destination, amount);
      onSuccess(txHash);
      setDestination('');
      setAmount('');
    } catch (err: any) {
      setError(err.message || "An unknown error occurred during the transaction");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl w-full max-w-md">
      <h2 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
        <Send className="text-emerald-400" /> Send Tip
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">Destination Address</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="G..."
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-mono text-sm"
            disabled={isSending}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">Amount (XLM)</label>
          <div className="relative">
            <input
              type="number"
              step="0.0000001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-lg"
              disabled={isSending}
              required
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">XLM</span>
          </div>
        </div>

        {error && (
          <div className="flex items-start gap-2 text-sm text-red-400 bg-red-950/40 p-3 rounded-lg border border-red-900/50">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span className="break-words">{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSending || !destination || !amount}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-emerald-900/30 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 mt-2"
        >
          {isSending ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            'Send XLM'
          )}
        </button>
      </form>
    </div>
  );
}
