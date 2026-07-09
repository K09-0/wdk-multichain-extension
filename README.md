# WDK Multichain Wallet

A self-custodial browser extension wallet built on [Tether Wallet Development Kit (WDK)](https://docs.wdk.tether.io), supporting **EVM** and **TON** in one interface.

## Why this exists

The current WDK browser extension starter shows EVM well, but TON support is not available as an extension template. This project fills that gap and gives builders a working starting point for multichain WDK-based wallets.

## Features

- EVM wallet via `@tetherto/wdk-wallet-evm`
- TON wallet via `@tetherto/wdk-wallet-ton`
- Local key management; private keys never leave the device
- Popup UI for address, balance, and send/receive flow
- Chrome MV3 and Firefox MV3 via WXT

## Install

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run zip
```

## Load unpacked in Chrome

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select `.output/chrome-mv3/`

## Demo flow

1. Open the extension popup.
2. Create an EVM wallet.
3. Switch to TON and create a TON wallet.
4. View balances and copy addresses.

## Security

This starter is for demonstration. Review key storage, permissions, and signing flows before production use.

## License

Apache-2.0
