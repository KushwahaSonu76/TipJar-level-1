import { useState } from 'react';
import { WalletConnect } from './components/WalletConnect';
import { BalanceCard } from './components/BalanceCard';
import { SendPaymentForm } from './components/SendPaymentForm';
import { TxResult } from './components/TxResult';
import { Sparkles } from 'lucide-react';

function App() {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  // Clear state on disconnect
  const handleDisconnect = () => {
    setPublicKey(null);
    setTxHash(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-3 bg-slate-900/50 backdrop-blur-sm border border-slate-800 px-6 py-2 rounded-full mb-6 shadow-xl">
            <Sparkles className="text-emerald-400" size={20} />
            <span className="font-semibold tracking-wide text-slate-200">Stellar Testnet</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-emerald-400 to-teal-400">
            Stellar Tip Jar
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Connect your Freighter wallet to send and receive real XLM on the Stellar Testnet. Fast, secure, and beautiful.
          </p>
        </div>

        {/* Main Content Area */}
        <div className="w-full flex flex-col items-center gap-8">
          
          <WalletConnect 
            onConnect={setPublicKey} 
            onDisconnect={handleDisconnect} 
            publicKey={publicKey}
          />

          {publicKey && (
            <div className="w-full flex flex-col items-center gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              <BalanceCard publicKey={publicKey} />
              
              {txHash ? (
                <TxResult txHash={txHash} onClose={() => setTxHash(null)} />
              ) : (
                <SendPaymentForm 
                  senderPublicKey={publicKey} 
                  onSuccess={setTxHash} 
                />
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;
