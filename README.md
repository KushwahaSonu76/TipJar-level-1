# Stellar Tip Jar

The **Stellar Tip Jar** is a fully functional, testnet-based payment decentralized application (dApp). It enables users to connect their browser wallet, check their real-time XLM balance, and send live XLM payments seamlessly on the Stellar Testnet. This project follows the **Tip Jar** project idea for the Level 1 - White Belt submission.

## Features

- Wallet connect/disconnect (Freighter)
- Testnet XLM balance fetch and display
- Send XLM transaction on testnet
- Transaction success/failure feedback with tx hash

## Tech Stack

- React / Vite
- TypeScript
- @stellar/stellar-sdk
- @stellar/freighter-api
- Tailwind CSS
- Stellar Testnet
- Horizon

## Prerequisites

- Freighter wallet extension installed in your browser.
- Freighter switched to Testnet (Open Freighter Settings → Preferences → Network → Select **Testnet**).
- Node.js version 18+ required.
- Testnet XLM to fund your account (You can easily get this from Friendbot: https://friendbot.stellar.org).

## Setup Instructions (Local Run)

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/tipjar.git
   ```
2. Navigate into the project directory:
   ```bash
   cd tipjar
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Set up your environment variables by copying the example file:
   ```bash
   cp .env.example .env
   ```
   *Ensure it has the Horizon URL (`https://horizon-testnet.stellar.org`) and network passphrase (`Test SDF Network ; September 2015`).*
5. Run the local development server:
   ```bash
   npm run dev
   ```
6. Open your browser and navigate to `http://localhost:5173`.

## How to Use

1. Click **Connect Wallet** on the main screen.
2. Approve the connection request in the Freighter popup.
3. View your XLM balance fetched directly from the testnet. (If you have a brand new account, use the provided "Fund with Friendbot" button to receive test XLM).
4. Enter the destination address (a valid testnet `G...` address) and the amount of XLM you wish to send.
5. Click **Send XLM**, and approve the transaction signing in the Freighter popup.
6. View the transaction result and click the provided link to view your transaction hash on Stellar Expert.

## Screenshots

### Wallet Connected
![wallet-connected](./screenshots/wallet-connected.png)

### Balance Displayed
![balance](./screenshots/balance.png)

### Successful Transaction
![transaction-success](./screenshots/tx-success.png)

## Network Info

- **Horizon URL used:** `https://horizon-testnet.stellar.org`
- **Network Passphrase:** `Test SDF Network ; September 2015`
- **Explorer link format:** `https://stellar.expert/explorer/testnet/tx/{hash}`

## Folder Structure

```text
src/
├── components/
│   ├── BalanceCard.tsx
│   ├── SendPaymentForm.tsx
│   ├── TxResult.tsx
│   └── WalletConnect.tsx
├── lib/
│   ├── freighter.ts
│   └── stellar.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Known Limitations / Notes

- **Testnet only, not for mainnet use:** This dApp is explicitly built and configured for the Stellar Testnet. Do not send real assets or connect a mainnet account.
- **Requires Freighter extension:** The application relies exclusively on the Freighter browser extension to securely sign transactions. Mobile browsers are not currently supported unless they run compatible extension wrappers.

<!-- commit iteration 2 -->