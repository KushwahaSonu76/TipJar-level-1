import { isConnected, requestAccess, getAddress, signTransaction } from '@stellar/freighter-api';

export async function checkConnection(): Promise<boolean> {
  const res = await isConnected();
  return res.isConnected;
}

export async function connectWallet(): Promise<string> {
  try {
    const res = await requestAccess();
    if (res.error) throw new Error(res.error);
    return res.address;
  } catch (e: any) {
    throw new Error(e.message || "Failed to connect to Freighter");
  }
}

export async function getWalletAddress(): Promise<string> {
  try {
    const res = await getAddress();
    if (res.error) return '';
    return res.address;
  } catch (e) {
    return '';
  }
}

export async function signTx(transactionXdr: string, networkPassphrase: string): Promise<string> {
  const res = await signTransaction(transactionXdr, { networkPassphrase });
  if (res.error) throw new Error(res.error);
  return res.signedTxXdr;
}
