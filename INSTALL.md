# Install & Demo

## 1. Install dependencies

```bash
npm install
```

## 2. Run in dev mode

```bash
npm run dev
```

## 3. Load in Chrome

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select `.output/chrome-mv3/`
5. Pin the extension and open the popup

## 4. Try it

- Create an EVM wallet
- Create a TON wallet
- View addresses and balances
- Switch between chains with the toggle

## Notes

- TON balance reads from public TON Center API
- No private data is sent to remote servers
- Keys are generated and stored locally in the browser
