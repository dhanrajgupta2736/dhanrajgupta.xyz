// Referral and download links shown on /links (moved off the home page).

export type LinkTile = { name: string; note: string; href: string; icon?: string };

export const exchanges: LinkTile[] = [
  { name: 'Binance', note: 'Spot · Futures', href: 'https://www.binance.com/en/register?ref=dhanrajgupta', icon: 'si:binance' },
  { name: 'Bybit', note: 'Perps · Options', href: 'https://www.bybit.com/invite?ref=dhanrajgupta' },
  { name: 'Hyperliquid', note: 'On-chain perps', href: 'https://app.hyperliquid.xyz/join/DHANRAJ' },
  { name: 'Bitget', note: 'Derivatives', href: 'https://www.bitget.com/referral/register?from=referral&clacCode=dhanrajgupta' },
  { name: 'KuCoin', note: 'Altcoins', href: 'https://www.kucoin.com/r/rf/dhanrajgupta', icon: 'si:kucoin' },
  { name: 'Coinbase', note: 'US-regulated', href: 'https://coinbase.com/join/dhanrajgupta' },
  { name: 'BingX', note: 'Copy trading', href: 'https://bingx.com/invite/DHANRAJ' },
  { name: 'MEXC', note: 'New listings', href: 'https://www.mexc.com/register?inviteCode=dhanrajgupta' },
  { name: 'BloFin', note: 'Futures', href: 'https://blofin.com/register?referral_code=dhanrajgupta' },
];

export const predictionMarkets: LinkTile[] = [
  { name: 'Polymarket', note: 'Crypto & world events', href: 'https://polymarket.com/?ref=dhanrajgupta' },
  { name: 'Kalshi', note: 'Regulated event contracts', href: 'https://kalshi.com/sign-up/?referral=dhanrajgupta' },
];

export const wallets: LinkTile[] = [
  { name: 'MetaMask', note: 'EVM · browser extension', href: 'https://metamask.com/download/' },
  { name: 'Phantom', note: 'Solana · EVM', href: 'https://phantom.com/download' },
  { name: 'Exodus', note: 'Multi-chain desktop', href: 'https://www.exodus.com/download/' },
  { name: 'Slush', note: 'Sui (formerly Sui Wallet)', href: 'https://slush.app/', icon: 'si:sui' },
  { name: 'Core', note: 'Avalanche · EVM', href: 'https://core.app/en/download/' },
];
