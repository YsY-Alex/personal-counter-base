const hre = require("hardhat");

const contractAddress = "0x7a04BE38b2f51AeAEefc9b2E5Ba317D5B008BfD0";

async function main() {
  const PersonalCounter = await hre.ethers.getContractFactory("PersonalCounter");
  const counter = await PersonalCounter.attach(contractAddress);

  console.log("My count before increment:", (await counter.getMyCount()).toString());

  const tx = await counter.increment();
  await tx.wait();
  console.log("Incremented! Tx hash:", tx.hash);

  console.log("My count after increment:", (await counter.getMyCount()).toString());
}

main().catch(console.error);
