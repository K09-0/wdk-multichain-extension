# WDK Multichain Wallet

A self-custodial browser extension wallet built on [Tether Wallet Development Kit (WDK)](https://docs.wdk.tether.io), supporting **EVM** and **TON** in one interface.

## Why this exists

Existing WDK browser extension starters show EVM well, but TON support is missing in extension form. This project fills that gap and gives builders a working template for multichain WDK-based wallets.

## Features

- EVM wallet via `@tetherto/wdk-wallet-evm`
- TON wallet via `@tetherto/wdk-wallet-ton`
- Password-encrypted local storage
- Popup UI for address, balance, send/receive flow
- Chrome MV3 / Firefox MV3 via WXT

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

## Security

Private keys never leave the device. This starter is for demonstration; review security assumptions before production use.

## License

Apache-2.0
