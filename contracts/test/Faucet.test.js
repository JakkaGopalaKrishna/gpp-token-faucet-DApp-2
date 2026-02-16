const { expect } = require("chai");
const { ethers, network } = require("hardhat");

describe("TokenFaucet", function () {
  let Token, token, Faucet, faucet, owner, addr1;
  const FAUCET_AMOUNT = ethers.parseEther("10");

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();

    // Deploy Token
    Token = await ethers.getContractFactory("FaucetToken");
    token = await Token.deploy();

    // Deploy Faucet
    Faucet = await ethers.getContractFactory("TokenFaucet");
    faucet = await Faucet.deploy(await token.getAddress());

    // Set Faucet as minter
    await token.setMinter(await faucet.getAddress());
  });

  it("Should allow a user to claim tokens", async function () {
    await faucet.connect(addr1).requestTokens();
    expect(await token.balanceOf(addr1.address)).to.equal(FAUCET_AMOUNT);
  });

  it("Should revert if user claims twice within 24 hours", async function () {
    await faucet.connect(addr1).requestTokens();
    await expect(
      faucet.connect(addr1).requestTokens()
    ).to.be.revertedWith("Cooldown period not elapsed");
  });

  it("Should allow claiming again after 24 hours", async function () {
    await faucet.connect(addr1).requestTokens();

    // Fast forward time by 24 hours + 1 second
    await network.provider.send("evm_increaseTime", [86401]);
    await network.provider.send("evm_mine");

    await expect(faucet.connect(addr1).requestTokens()).to.not.be.reverted;
  });

  it("Should enforce lifetime limit", async function () {
    // Max limit is 100, Faucet gives 10. Claim 10 times.
    for (let i = 0; i < 10; i++) {
      await faucet.connect(addr1).requestTokens();
      await network.provider.send("evm_increaseTime", [86401]);
      await network.provider.send("evm_mine");
    }

    // 11th claim should fail
    await expect(
      faucet.connect(addr1).requestTokens()
    ).to.be.revertedWith("Lifetime limit reached");
  });

  it("Should only allow admin to pause", async function () {
    await expect(
      faucet.connect(addr1).setPaused(true)
    ).to.be.revertedWith("Not admin");
    
    await faucet.connect(owner).setPaused(true);
    expect(await faucet.paused()).to.equal(true);
  });
});