import { Horizon, TransactionBuilder, Networks, StrKey, Operation, Asset } from '@stellar/stellar-sdk';
import { signTx } from './freighter';

const HORIZON_URL = import.meta.env.VITE_STELLAR_HORIZON_URL || 'https://horizon-testnet.stellar.org';
const NETWORK_PASSPHRASE = import.meta.env.VITE_STELLAR_NETWORK_PASSPHRASE || Networks.TESTNET;

export const server = new Horizon.Server(HORIZON_URL);

/**
 * Fetch balance for a given public key
 * @returns string balance in XLM, or null if account doesn't exist
 */
export async function getBalance(publicKey: string): Promise<string | null> {
  try {
    const account = await server.loadAccount(publicKey);
    const xlmBalance = account.balances.find((b: any) => b.asset_type === 'native');
    return xlmBalance ? xlmBalance.balance : '0';
  } catch (error: any) {
    if (error.response && error.response.status === 404) {
      return null;
    }
    throw error;
  }
}

/**
 * Fund the given testnet account using Friendbot
 */
export async function fundWithFriendbot(publicKey: string): Promise<void> {
  const res = await fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(publicKey)}`);
  if (!res.ok) {
    throw new Error(`Friendbot funding failed: ${res.statusText}`);
  }
}

/**
 * Send an XLM payment to a destination address
 * @returns the transaction hash on success
 */
export async function sendPayment(
  senderPublicKey: string,
  destinationPublicKey: string,
  amount: string
): Promise<string> {
  if (!StrKey.isValidEd25519PublicKey(destinationPublicKey)) {
    throw new Error("Invalid destination public key.");
  }
  
  if (isNaN(Number(amount)) || Number(amount) <= 0) {
    throw new Error("Invalid amount.");
  }

  try {
    // 1. Load account to get sequence number
    const account = await server.loadAccount(senderPublicKey);
    // 2. Fetch current base fee from network
    const fee = await server.fetchBaseFee();

    // 3. Build the transaction
    const transaction = new TransactionBuilder(account, {
      fee: fee.toString(),
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .addOperation(
        Operation.payment({
          destination: destinationPublicKey,
          asset: Asset.native(),
          amount: amount,
        })
      )
      .setTimeout(30)
      .build();

    // 4. Convert tx to XDR string and request Freighter signature
    const txXdr = transaction.toXDR();
    let signedTxXdr;
    try {
      signedTxXdr = await signTx(txXdr, NETWORK_PASSPHRASE);
    } catch (e: any) {
      throw new Error(`Wallet signing failed: ${e.message || "User declined"}`);
    }

    // 5. Build transaction from signed XDR and submit
    const signedTx = TransactionBuilder.fromXDR(signedTxXdr, NETWORK_PASSPHRASE);
    const response = await server.submitTransaction(signedTx as any);
    
    if (response.successful) {
      return response.hash;
    } else {
      throw new Error("Transaction failed on network.");
    }
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.extras && error.response.data.extras.result_codes) {
      const resultCodes = error.response.data.extras.result_codes;
      throw new Error(`Horizon Error: tx_failed (${resultCodes.transaction || ''}, op: ${resultCodes.operations?.join(', ') || ''})`);
    }
    throw error;
  }
}
