const hre = require("hardhat");

async function main() {
  const PersonalCounter = await hre.ethers.getContractFactory("PersonalCounter");
  const counter = await PersonalCounter.deploy();

  await counter.waitForDeployment();

  console.log("PersonalCounter deployed to:", await counter.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
