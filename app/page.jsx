export default function Home() {
  return (
    <main style={{
      background: "#080b12",
      color: "white",
      minHeight: "100vh",
      padding: "40px",
      fontFamily: "Arial"
    }}>
      <h1>🚀 Crypto AI</h1>
      <p>AI Crypto Monitoring System</p>

      <h2>Market Watch</h2>

      <div>
        <p>₿ Bitcoin (BTC) – Monitoring</p>
        <p>Ξ Ethereum (ETH) – Monitoring</p>
        <p>◎ Solana (SOL) – Monitoring</p>
      </div>

      <h2>System Status</h2>
      <p>Waiting for connection...</p>
    </main>
  );
}
