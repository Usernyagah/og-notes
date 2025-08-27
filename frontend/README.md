# OG Notes Frontend (Vite + React + Tailwind)

## Setup
```bash
cd frontend
npm install
```

## Configure
1. After deploying the contract with Foundry, copy the ABI file from:
   `../foundry/out/OGNotes.sol/OGNotes.json` and paste it over `src/OGNotes.json` here.
2. Set your contract address:
   - Copy `.env.example` to `.env` and set `VITE_CONTRACT_ADDRESS=` to your deployed address.

## Run
```bash
npm run dev
```
Open the printed local URL in your browser. Ensure MetaMask is connected to the OG testnet RPC.