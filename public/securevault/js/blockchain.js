// js/blockchain.js
// ------------------------------------------------------------
// MetaMask + Sepolia testnet integration.
// Logs SHA-256 hashes of encrypted secrets to the blockchain
// as a tamper-proof audit trail.
//
// How it works:
//   1. User connects MetaMask
//   2. When a secret is saved, we take the SHA-256 hash of the
//      encrypted content and send it to a simple smart contract
//      on Sepolia testnet using eth_sendTransaction
//   3. The transaction hash is saved to our backend audit log
// ------------------------------------------------------------

const Blockchain = {
  // Sepolia testnet chain ID (11155111 in decimal = 0xaa36a7 in hex)
  SEPOLIA_CHAIN_ID: "0xaa36a7",
  SEPOLIA_CHAIN_ID_DECIMAL: 11155111,

  // We log hashes to this address — a simple "data carrier" transaction.
  // No smart contract needed: we send 0 ETH to our own address with
  // the hash embedded in the transaction data field (input data).
  // This is the simplest on-chain logging method — costs minimal gas.
  //
  // Replace with your own wallet address after deploying:
  LOG_CONTRACT_ADDRESS: "0x0000000000000000000000000000000000000000",

  // State
  walletAddress: null,
  isConnected: false,

  // ── Check if MetaMask is installed ──────────────────────────
  isMetaMaskInstalled() {
    return typeof window.ethereum !== "undefined" && window.ethereum.isMetaMask;
  },

  // ── Connect MetaMask wallet ──────────────────────────────────
  async connect() {
    if (!this.isMetaMaskInstalled()) {
      throw new Error("MetaMask is not installed. Please install it from metamask.io");
    }

    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      if (!accounts || accounts.length === 0) {
        throw new Error("No accounts found. Please unlock MetaMask.");
      }

      this.walletAddress = accounts[0];

      // Switch to Sepolia testnet
      await this.switchToSepolia();

      this.isConnected = true;
      console.log("✅ MetaMask connected:", this.walletAddress);
      return this.walletAddress;

    } catch (err) {
      this.isConnected = false;
      throw err;
    }
  },

  // ── Switch network to Sepolia ────────────────────────────────
  async switchToSepolia() {
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: this.SEPOLIA_CHAIN_ID }],
      });
    } catch (switchError) {
      // Error code 4902 = chain not added to MetaMask yet
      if (switchError.code === 4902) {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [{
            chainId: this.SEPOLIA_CHAIN_ID,
            chainName: "Sepolia Testnet",
            nativeCurrency: { name: "SepoliaETH", symbol: "ETH", decimals: 18 },
            rpcUrls: ["https://rpc.sepolia.org"],
            blockExplorerUrls: ["https://sepolia.etherscan.io"],
          }],
        });
      } else {
        throw switchError;
      }
    }
  },

  // ── Get currently connected wallet ──────────────────────────
  async getConnectedWallet() {
    if (!this.isMetaMaskInstalled()) return null;
    try {
      const accounts = await window.ethereum.request({ method: "eth_accounts" });
      if (accounts.length > 0) {
        this.walletAddress = accounts[0];
        this.isConnected = true;
        return accounts[0];
      }
    } catch {}
    return null;
  },

  // ── Get current chain ID ────────────────────────────────────
  async getChainId() {
    if (!this.isMetaMaskInstalled()) return null;
    try {
      const chainId = await window.ethereum.request({ method: "eth_chainId" });
      return chainId;
    } catch { return null; }
  },

  // ── Log a hash to Sepolia blockchain ────────────────────────
  // We embed the SHA-256 hash as hex in the transaction's data field.
  // This creates a permanent, timestamped, immutable on-chain record.
  async logHash(contentHash, secretTitle) {
    if (!this.isConnected || !this.walletAddress) {
      throw new Error("MetaMask not connected.");
    }

    // Verify we're on Sepolia
    const chainId = await this.getChainId();
    if (chainId !== this.SEPOLIA_CHAIN_ID) {
      await this.switchToSepolia();
    }

    // Build the data payload:
    // "SecureVault:" prefix + SHA-256 hash, converted to hex
    const message = `SecureVault:${contentHash}`;
    const dataHex = "0x" + Array.from(new TextEncoder().encode(message))
      .map(b => b.toString(16).padStart(2, "0"))
      .join("");

    // Send to burn address — MetaMask blocks data on self-sends
    // 0xdead is a standard burn address, costs 0 ETH, allows data field
    const BURN = "0x000000000000000000000000000000000000dEaD";

    // Gas: 21000 base + 68 per non-zero byte of data. Use a safe fixed buffer.
    const dataBytes = (dataHex.length - 2) / 2; // bytes in data (minus 0x prefix)
    const gasEstimate = 21000 + (dataBytes * 68);
    const gasHex = "0x" + Math.ceil(gasEstimate * 1.3).toString(16); // +30% buffer

    const txHash = await window.ethereum.request({
      method: "eth_sendTransaction",
      params: [{
        from:  this.walletAddress,
        to:    BURN,
        value: "0x0",
        data:  dataHex,
        gas:   gasHex,
      }],
    });

    console.log("⛓ Transaction sent:", txHash);
    return txHash;
  },

  // ── Format wallet address for display ───────────────────────
  // e.g. "0x1234...abcd"
  formatAddress(address) {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  },

  // ── Listen for account/chain changes ────────────────────────
  setupListeners(onAccountChange, onChainChange) {
    if (!this.isMetaMaskInstalled()) return;

    window.ethereum.on("accountsChanged", (accounts) => {
      if (accounts.length === 0) {
        this.isConnected  = false;
        this.walletAddress = null;
      } else {
        this.walletAddress = accounts[0];
        this.isConnected  = true;
      }
      if (onAccountChange) onAccountChange(accounts[0] || null);
    });

    window.ethereum.on("chainChanged", (chainId) => {
      if (onChainChange) onChainChange(chainId);
      // Reload page on chain change (MetaMask recommended practice)
      window.location.reload();
    });
  },
};
