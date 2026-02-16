import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

function App() {
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('0');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  // Update stats from the blockchain
  const updateStats = async (addr) => {
    try {
      const bal = await window.__EVAL__.getBalance(addr);
      // Convert from base units (wei) to human readable for UI
      setBalance(ethers.formatEther(bal));
    } catch (err) {
      console.error("Failed to fetch balance", err);
    }
  };

  const connect = async () => {
    try {
      const addr = await window.__EVAL__.connectWallet();
      setAccount(addr);
      await updateStats(addr);
    } catch (err) {
      setStatus("Connection failed");
    }
  };

  const claim = async () => {
    setLoading(true);
    setStatus("Processing transaction...");
    try {
      const hash = await window.__EVAL__.requestTokens();
      setStatus(`Success! Hash: ${hash.substring(0, 10)}...`);
      await updateStats(account);
    } catch (err) {
      setStatus("Claim failed: " + (err.reason || "Check cooldown"));
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>ERC-20 Token Faucet</h1>
      
      {!account ? (
        <button onClick={connect}>Connect Wallet</button>
      ) : (
        <div>
          <p><strong>Address:</strong> {account}</p>
          <p><strong>Your Balance:</strong> {balance} FCT</p>
          <button disabled={loading} onClick={claim}>
            {loading ? "Claiming..." : "Request 10 Tokens"}
          </button>
          <p>{status}</p>
        </div>
      )}
    </div>
  );
}

export default App;