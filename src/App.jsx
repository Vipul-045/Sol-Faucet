import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { UnsafeBurnerWalletAdapter } from '@solana/wallet-adapter-wallets';
import {
    WalletModalProvider,
    WalletDisconnectButton,
    WalletMultiButton
} from '@solana/wallet-adapter-react-ui';
import { Airdrop } from './airdrop';

function App() {
  return (
    <>
    <ConnectionProvider endpoint='https://solana-devnet.g.alchemy.com/v2/0cSO9x2MnK_EjEt8wBvA1K7lZJEffMRz'>
    <WalletProvider wallets={[new UnsafeBurnerWalletAdapter()]} autoConnect>
      <WalletModalProvider>
        <WalletMultiButton />
        <WalletDisconnectButton />
        <Airdrop />
      </WalletModalProvider>
    </WalletProvider>
  </ConnectionProvider>
    </>
  )
}

export default App
