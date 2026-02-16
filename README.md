# Full-Stack ERC-20 Token Faucet

A decentralized application for distributing tokens with on-chain rate limiting.

## Features
- **ERC-20 Compliant:** Standard FCT token with 1M max supply.
- **Rate Limiting:** 24-hour cooldown between claims.
- **Lifetime Limit:** Maximum of 100 tokens per address.
- **Admin Control:** Faucet can be paused/unpaused by the deployer.

## Tech Stack
- **Smart Contracts:** Solidity, Hardhat, OpenZeppelin.
- **Frontend:** React, Vite, Ethers.js.
- **DevOps:** Docker, Nginx (Health check on :3000/health).

## Deployed Contracts (Sepolia)

- **Faucet Token (ERC-20):** `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- **Token Faucet:** `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`

## Evaluation Data
To verify the application, ensure the following environment variables are set in the Docker container:
- `0x5FbDB2315678afecb367f032d93F642f64180aa3`: The deployed ERC-20 address.
- `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`: The deployed Faucet contract address.

## How to Run Locally
1. Clone the repo.
2. Create `.env` with `[VITE_RPC_URL](https://eth-sepolia.g.alchemy.com/v2/_7LjSVh3Mm7uMAAlOs0bB)`, `0x5FbDB2315678afecb367f032d93F642f64180aa3`, and `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`.
3. Run `docker-compose up --build`.
4. Access at `http://localhost:3000`.