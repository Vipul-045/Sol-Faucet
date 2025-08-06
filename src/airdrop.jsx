import { useConnection, useWallet } from "@solana/wallet-adapter-react"; 

export const Airdrop = () => {
    let wallet = useWallet();
    let { connection } = useConnection();

    async function handleAirdrop() {
        let amount = document.getElementById('int').value;
        await connection.requestAirdrop(wallet.publicKey, amount * 1000000000);
        }

        async function getBalance() {
            let balance = await connection.getBalance(wallet.publicKey);
            document.getElementById('balance').innerText = `SOL Balance: ${balance / 1000000000}`;
        }

        getBalance();
        return (
            <div>
                <input type='number' id="int" placeholder="Enter token amount" />
                <button onClick={handleAirdrop}>Airdrop</button>
                <div id="balance"></div>
            </div>
        )
    }
