# OG Notes dApp Starter (Foundry + React + Tailwind)

This bundle gives you:
- **Foundry** project for the `OGNotes` Solidity contract
- **Vite + React + Tailwind** frontend to create/read/update/delete notes

## Quickstart

### 1) Deploy the contract (Foundry)
```bash
cd foundry
forge build
# Set env:
export RPC_URL=https://rpc-testnet.0g.ai       # replace with actual OG testnet RPC
export PRIVATE_KEY=YOUR_PRIVATE_KEY_AS_UINT    # e.g., use `cast wallet import` or parse hex to uint
forge script script/Deploy.s.sol:DeployScript --rpc-url $RPC_URL --broadcast
```

Copy the deployed address.

### 2) Wire ABI + Address to the frontend
```bash
# ABI
cp foundry/out/OGNotes.sol/OGNotes.json frontend/src/OGNotes.json

# Address
cd frontend
cp .env.example .env
# edit .env and set VITE_CONTRACT_ADDRESS=<your deployed address>
npm install
npm run dev
```

Open the browser URL printed by Vite. Connect MetaMask to OG testnet and start adding notes.

## Notes
- The frontend uses **ethers v6** and reads the ABI from `src/OGNotes.json`.
- Tailwind is preconfigured.
- You can enhance the UI or add pagination/events as next steps.