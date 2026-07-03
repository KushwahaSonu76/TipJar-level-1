import { useState, useEffect } from 'react';
import { connectWallet, checkConnection, getWalletAddress } from '../lib/freighter';
import { Wallet } from 'lucide-react';

interface WalletConnectProps {
  onConnect: (pubKey: string) => void;
  onDisconnect: () => void;
  publicKey: string | null;
}

export function WalletConnect({ onConnect, onDisconnect, publicKey }: WalletConnectProps) {
  const [isInstalled, setIsInstalled] = useState<boolean>(true);
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function init() {
      try {
        const connected = await checkConnection();
        if (connected) {
          const address = await getWalletAddress();
          if (address) {
            onConnect(address);
          }
        }
      } catch (err) {
        setIsInstalled(false);
      }
    }
    init();
  }, [onConnect]);

  const handleConnect = async () => {
    setIsConnecting(true);
    setError(null);
    try {
      const installed = await checkConnection();
      if (!installed) {
        setIsInstalled(false);
        setIsConnecting(false);
        return;
      }
      const address = await connectWallet();
      onConnect(address);
    } catch (err: any) {
      setError(err.message || 'Failed to connect');
    } finally {
      setIsConnecting(false);
    }
  };

  const truncate = (key: string) => `${key.slice(0, 6)}...${key.slice(-4)}`;

  if (!isInstalled) {
    return (
      <div className="bg-red-900/50 border border-red-500 rounded-lg p-4 text-center w-full max-w-md mx-auto shadow-lg shadow-red-900/20">
        <p className="text-red-200 mb-3">Freighter Wallet extension is not installed.</p>
        <a 
          href="https://freighter.app/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-white bg-red-600 hover:bg-red-500 px-6 py-2 rounded-full font-medium transition-all inline-block shadow-md hover:shadow-lg"
        >
          Install Freighter
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {publicKey ? (
        <div className="flex items-center justify-between w-full max-w-md bg-slate-800/80 backdrop-blur-md p-2 pl-4 rounded-full border border-slate-700 shadow-xl">
          <div className="flex items-center gap-3 text-emerald-400">
            <Wallet size={20} />
            <span className="font-mono font-medium tracking-wide">{truncate(publicKey)}</span>
          </div>
          <button 
            onClick={onDisconnect}
            className="text-slate-300 hover:text-white transition-all text-sm px-4 py-2 rounded-full hover:bg-slate-700 font-medium"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <button
            onClick={handleConnect}
            disabled={isConnecting}
            className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-blue-900/40 transition-all active:scale-95 disabled:opacity-70 text-lg"
          >
            <Wallet size={24} />
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
          {error && <p className="text-red-400 text-sm mt-3 bg-red-950/50 px-4 py-2 rounded-lg border border-red-900/50">{error}</p>}
        </div>
      )}
    </div>
  );
}
