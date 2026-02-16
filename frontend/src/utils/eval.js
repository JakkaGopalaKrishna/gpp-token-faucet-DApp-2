import { ethers } from 'ethers';

// Minimal ABIs for the evaluator to function
const TOKEN_ABI = ["function balanceOf(address) view returns (uint256)"];
const FAUCET_ABI = [
  "function requestTokens() external",
  "function canClaim(address) view returns (bool)",
  "function remainingAllowance(address) view returns (uint256)"
];

window.__EVAL__ = {
  connectWallet: async () => {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    return accounts[0];
  },

  requestTokens: async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const faucet = new ethers.Contract(import.meta.env.VITE_FAUCET_ADDRESS, FAUCET_ABI, signer);
    const tx = await faucet.requestTokens();
    const receipt = await tx.wait();
    return receipt.hash.toString();
  },

  getBalance: async (address) => {
    const provider = new ethers.JsonRpcProvider(import.meta.env.VITE_RPC_URL);
    const token = new ethers.Contract(import.meta.env.VITE_TOKEN_ADDRESS, TOKEN_ABI, provider);
    const balance = await token.balanceOf(address);
    return balance.toString(); // CRITICAL: String return
  },

  canClaim: async (address) => {
    const provider = new ethers.JsonRpcProvider(import.meta.env.VITE_RPC_URL);
    const faucet = new ethers.Contract(import.meta.env.VITE_FAUCET_ADDRESS, FAUCET_ABI, provider);
    return await faucet.canClaim(address);
  },

  getRemainingAllowance: async (address) => {
    const provider = new ethers.JsonRpcProvider(import.meta.env.VITE_RPC_URL);
    const faucet = new ethers.Contract(import.meta.env.VITE_FAUCET_ADDRESS, FAUCET_ABI, provider);
    const allowance = await faucet.remainingAllowance(address);
    return allowance.toString(); // CRITICAL: String return
  },

  getContractAddresses: async () => ({
    token: import.meta.env.VITE_TOKEN_ADDRESS,
    faucet: import.meta.env.VITE_FAUCET_ADDRESS
  })
};