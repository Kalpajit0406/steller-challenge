# StellarPay Testnet

A production-ready, highly polished Stellar Testnet payment portal built for the **Stellar Journey to Mastery - Level 1 White Belt** challenge.

StellarPay Testnet enables users to authenticate securely via the Freighter browser wallet, check their live Testnet XLM balance, claim faucet funds via Friendbot, and execute validated XLM transfers on the Stellar Testnet with instant receipt feedback.

## Features

*   **Freighter Wallet Connection**: Seamlessly connects to the Freighter browser extension, requesting account access without exposing private keys. Handles installation detection and connection rejections gracefully.
*   **Active Balance Fetching**: Connects to the official Stellar Horizon Testnet nodes to query native asset (XLM) balances, featuring real-time loading indicators and refresh functions.
*   **Friendbot Faucet Integration**: Detects inactive or unfunded testnet accounts (which return 404 from the Horizon API) and provides a one-click mechanism to claim 10,000 testnet XLM from the official Friendbot faucet.
*   **Secure & Validated Transfers**: Builds, signs, and submits payment transactions using the `@stellar/stellar-sdk` and `@stellar/freighter-api`. Includes full client-side address verification (via `StrKey`) and amount-vs-balance checks.
*   **Detailed Receipt Diagnostics**: Displays an interactive receipt card after transaction submission detailing the ledger sequence number, timestamp, transaction hash, and clickable links to the **Stellar.Expert Testnet Explorer**.

## Tech Stack

*   **Frontend Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Blockchain Integration**: 
    *   [`@stellar/stellar-sdk` (v16)](https://github.com/stellar/js-stellar-sdk)
    *   [`@stellar/freighter-api` (v6)](https://docs.freighter.app/)
*   **Deployment**: [Vercel](https://vercel.com/)

## Project Structure

```
/src
  ├── app/
  │   ├── globals.css      # Core style definitions
  │   ├── layout.tsx       # Root metadata and HTML wrap
  │   └── page.tsx         # Page coordinator (landing / dashboard toggles)
  ├── components/
  │   ├── Navbar.tsx       # Header navigation and connect button
  │   ├── HeroSection.tsx  # Landing header marketing section
  │   ├── FeaturesList.tsx # Glassmorphic feature grid
  │   ├── Dashboard.tsx    # Payment form, cards, and receipts
  │   └── Footer.tsx       # External resource links
  ├── hooks/
  │   └── useStellar.ts    # Custom hook wrapping Freighter & Horizon APIs
  └── lib/
      └── utils.ts         # Utility class-merger (cn) helper
```

## Installation

Follow these steps to run the application locally:

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/stellarpay-testnet.git
cd stellarpay-testnet
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to interact with the application.

## Environment Variables

This application connects to the Stellar Testnet using the public Horizon API and the client-side Freighter extension. It is pre-configured out-of-the-box and does not strictly require environment variables to run.

However, if you want to override the default endpoints, you can create a `.env.local` file:

```env
# Optional: Override default Horizon Testnet API endpoint
NEXT_PUBLIC_HORIZON_URL=https://horizon-testnet.stellar.org
```

---

## Stellar Testnet Setup

To fully test the application, you need to set up a Freighter wallet and a funded Stellar Testnet account.

### 1. Install Freighter Wallet
*   Download and install the extension from the official site: [Freighter Wallet](https://www.freighter.app/).
*   Create a new password and back up your 12-word seed phrase safely.

### 2. Configure Freighter for Testnet
*   Open the Freighter extension.
*   Click the network dropdown (top right) and switch from **Public** to **Testnet**.
*   In the settings, ensure that standard connections are allowed.

### 3. Create a Test Account
*   Within Freighter, click on **Create Account** to generate a new public key (starting with `G`).
*   This address is initially inactive on the Stellar network (not registered on the ledger).

### 4. Fund Your Account
*   **Via StellarPay**: Once you connect your Freighter wallet on StellarPay, the application will detect the inactive account and show a **Fund 10,000 XLM with Friendbot** warning banner. Clicking it will automatically activate and fund your account.
*   **Via Web Faucet**: Alternatively, you can paste your address into the [Stellar Laboratory Friendbot](https://laboratory.stellar.org/#account-creator?network=testnet) or call the endpoint directly:
    ```
    https://friendbot.stellar.org/?addr=YOUR_WALLET_ADDRESS
    ```

---

## Screenshots Section

Below are placeholders representing the user interface in different states:

### 1. Wallet Connected
![Wallet Connected](/public/screenshots/wallet_connected.png)
*Displays the shortened address and Freighter status in the navigation bar upon connection approval.*

### 2. Balance Displayed
![Balance Displayed](/public/screenshots/balance_displayed.png)
*Shows the user's active XLM balance fetched from Horizon, complete with a manual refresh button.*

### 3. Successful Transaction
![Successful Transaction](/public/screenshots/successful_transaction.png)
*Form input validated, Freighter signing approved, and transaction submitted to the ledger.*

### 4. Transaction Result
![Transaction Result](/public/screenshots/transaction_result.png)
*Interactive receipt card displaying the transaction hash, ledger index, timestamp, and Stellar.Expert explorer link.*

---

## Deployment

The project is structured to deploy smoothly on the **Vercel** platform.

### Deploying via Vercel CLI
1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Log in and run the deploy command:
   ```bash
   vercel
   ```
3. Follow the CLI prompt instructions, select the project defaults, and verify the build.
4. For production deployment, execute:
   ```bash
   vercel --prod
   ```

### Deploying via Vercel Dashboard
1. Push your code to a public GitHub repository.
2. Log in to the [Vercel Dashboard](https://vercel.com).
3. Click **Add New > Project**, import your GitHub repository, and click **Deploy**.
4. Vercel will automatically build the Next.js project and provide a public deployment URL.
