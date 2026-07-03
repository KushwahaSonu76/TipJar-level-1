import { CheckCircle2, ExternalLink, X } from 'lucide-react';

interface TxResultProps {
  txHash: string;
  onClose: () => void;
}

export function TxResult({ txHash, onClose }: TxResultProps) {
  return (
    <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl shadow-emerald-900/20 w-full max-w-md relative overflow-hidden animate-in fade-in zoom-in duration-300">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/5 to-teal-600/5 z-0" />
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors z-10"
      >
        <X size={20} />
      </button>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 size={32} className="text-emerald-400" />
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2">Payment Successful!</h3>
        <p className="text-slate-400 text-sm mb-6">
          Your transaction has been confirmed on the Stellar Testnet.
        </p>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 w-full mb-6">
          <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Transaction Hash</p>
          <p className="text-sm font-mono text-emerald-300 break-all select-all">
            {txHash}
          </p>
        </div>

        <a
          href={`https://stellar.expert/explorer/testnet/tx/${txHash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-medium transition-colors"
        >
          View on Stellar Expert
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
}
