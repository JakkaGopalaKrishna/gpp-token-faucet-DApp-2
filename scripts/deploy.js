const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // 1. Deploy Token
  const Token = await hre.ethers.getContractFactory("FaucetToken");
  const token = await Token.deploy();
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log("Token deployed to:", tokenAddress);

  // 2. Deploy Faucet
  const Faucet = await hre.ethers.getContractFactory("TokenFaucet");
  const faucet = await Faucet.deploy(tokenAddress);
  await faucet.waitForDeployment();
  const faucetAddress = await faucet.getAddress();
  console.log("Faucet deployed to:", faucetAddress);

  // 3. IMPORTANT: Set Faucet as the Minter for the Token
  const setMinterTx = await token.setMinter(faucetAddress);
  await setMinterTx.wait();
  console.log("Faucet set as minter successfully.");

  console.log("\n--- Deployment Summary ---");
  console.log("VITE_TOKEN_ADDRESS=" + tokenAddress);
  console.log("VITE_FAUCET_ADDRESS=" + faucetAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});