import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

type Chain = 'evm' | 'ton';

function ChainToggle({ chain, onChange }: { chain: Chain; onChange: (c: Chain) => void }) {
  return (
    <div style={{
      display: 'flex',
      gap: 8,
      padding: '6px 8px',
      background: '#0f172a',
      borderRadius: 12,
      marginBottom: 12
    }}>
      {(['evm', 'ton'] as Chain[]).map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          style={{
            flex: 1,
            padding: '8px 0',
            border: 'none',
            borderRadius: 8,
            background: chain === c ? '#22c55e' : '#1e293b',
            color: chain === c ? '#000' : '#94a3b8',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: 13,
            textTransform: 'uppercase',
            letterSpacing: 0.5
          }}
        >
          {c === 'evm' ? 'EVM' : 'TON'}
        </button>
      ))}
    </div>
  );
}

function EvmPanel() {
  const [address, setAddress] = useState<string>('');
  const [balance, setBalance] = useState<string>('0');
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('wdk-evm-address');
    if (saved) setAddress(saved);
  }, []);

  const createWallet = async () => {
    setStatus('Creating EVM wallet...');
    try {
      const { WalletManagerEvm } = await import('@tetherto/wdk-wallet-evm');
      const manager = new WalletManagerEvm();
      const account = await manager.getAccount(0);
      const addr = await account.getAddress();
      setAddress(addr);
      localStorage.setItem('wdk-evm-address', addr);
      setStatus('EVM wallet created');
    } catch (e) {
      setStatus('EVM wallet error: ' + ((e as Error)?.message || String(e)));
    }
  };

  const send = async () => {
    setStatus('Sending...');
    try {
      setStatus('EVM send placeholder');
    } catch (e) {
      setStatus('Send error');
    }
  };

  return (
    <div>
      <div style={{ padding: 8, background: '#111827', borderRadius: 10, marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>EVM Address</div>
        <div style={{ fontSize: 12, wordBreak: 'break-all', color: '#e2e8f0', marginBottom: 8 }}>
          {address || 'Not created'}
        </div>
        {!address && (
          <button onClick={createWallet} style={btn}>Create EVM Wallet</button>
        )}
      </div>

      <div style={{ padding: 8, background: '#111827', borderRadius: 10, marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>Balance</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc' }}>{balance} ETH</div>
      </div>

      {address && (
        <div style={{ padding: 8, background: '#111827', borderRadius: 10 }}>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 6 }}>Send</div>
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="To address"
            style={input}
          />
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            style={{ ...input, marginTop: 6 }}
          />
          <button onClick={send} style={{ ...btn, marginTop: 8, width: '100%' }}>Send</button>
        </div>
      )}
      {status && <div style={{ marginTop: 8, fontSize: 11, color: '#cbd5e1' }}>{status}</div>}
    </div>
  );
}

function TonPanel() {
  const [address, setAddress] = useState<string>('');
  const [balance, setBalance] = useState<string>('0');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('wdk-ton-address');
    if (saved) setAddress(saved);
  }, []);

  const createWallet = async () => {
    setStatus('Creating TON wallet...');
    try {
      const { WalletManagerTon } = await import('@tetherto/wdk-wallet-ton');
      const manager = new WalletManagerTon({
        tonClient: { url: 'https://toncenter.com/api/v3' }
      });
      const account = await manager.getAccount(0);
      const addr = await account.getAddress();
      setAddress(addr);
      localStorage.setItem('wdk-ton-address', addr);
      setStatus('TON wallet created');
    } catch (e) {
      setStatus('TON wallet error: ' + ((e as Error)?.message || String(e)));
    }
  };

  const refreshBalance = async () => {
    if (!address) return;
    try {
      const { WalletManagerTon } = await import('@tetherto/wdk-wallet-ton');
      const manager = new WalletManagerTon({
        tonClient: { url: 'https://toncenter.com/api/v3' }
      });
      const account = await manager.getAccount(0);
      const bal = await account.getBalance();
      setBalance((Number(bal) / 1e9).toFixed(4));
    } catch (e) {
      setStatus('Balance error');
    }
  };

  return (
    <div>
      <div style={{ padding: 8, background: '#111827', borderRadius: 10, marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>TON Address</div>
        <div style={{ fontSize: 12, wordBreak: 'break-all', color: '#e2e8f0', marginBottom: 8 }}>
          {address || 'Not created'}
        </div>
        {!address && (
          <button onClick={createWallet} style={btn}>Create TON Wallet</button>
        )}
      </div>

      <div style={{ padding: 8, background: '#111827', borderRadius: 10, marginBottom: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>Balance</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc' }}>{balance} TON</div>
          </div>
          {address && (
            <button onClick={refreshBalance} style={btnSecondary}>Refresh</button>
          )}
        </div>
      </div>
      {status && <div style={{ marginTop: 8, fontSize: 11, color: '#cbd5e1' }}>{status}</div>}
    </div>
  );
}

const input: React.CSSProperties = {
  width: '100%',
  padding: '8px 10px',
  borderRadius: 8,
  border: '1px solid #334155',
  background: '#0b1220',
  color: '#f1f5f9',
  fontSize: 13,
  outline: 'none'
};

const btn: React.CSSProperties = {
  padding: '8px 12px',
  borderRadius: 8,
  border: 'none',
  background: '#22c55e',
  color: '#000',
  fontWeight: 700,
  cursor: 'pointer',
  fontSize: 13
};

const btnSecondary: React.CSSProperties = {
  ...btn,
  background: '#1e293b',
  color: '#e2e8f0',
  border: '1px solid #334155'
};

export default function App() {
  const [chain, setChain] = useState<Chain>('evm');

  return (
    <div style={{
      width: 340,
      minHeight: 420,
      background: '#020617',
      color: '#f8fafc',
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
      padding: 12
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 10, background: '#22c55e',
          display: 'grid', placeItems: 'center', color: '#000', fontWeight: 800, fontSize: 16
        }}>W</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>WDK Multichain</div>
          <div style={{ fontSize: 11, color: '#94a3b8' }}>Self-custodial · Open source</div>
        </div>
      </div>

      <ChainToggle chain={chain} onChange={setChain} />
      {chain === 'evm' ? <EvmPanel /> : <TonPanel />}

      <div style={{ marginTop: 14, fontSize: 10, color: '#475569', textAlign: 'center' }}>
        Built on Tether WDK · Keys stay on device
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
