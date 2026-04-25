const solanaWeb3 = require('@solana/web3.js');

async function main() {
  const connection = new solanaWeb3.Connection(
    solanaWeb3.clusterApiUrl('devnet'),
    'confirmed',
  );

  console.log('Connected to Solana Devnet.');

  try {
    const latestBlockhash = await connection.getLatestBlockhash();
    console.log('Latest blockhash:', latestBlockhash.blockhash);
  } catch (error) {
    console.error('Error fetching latest blockhash:', error);
  }
}

main();
