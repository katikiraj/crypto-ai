export async function GET() {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true",
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error(`CoinGecko error: ${response.status}`);
    }

    const data = await response.json();

    const prices = [
      { symbol: "BTC", ...data.bitcoin },
      { symbol: "ETH", ...data.ethereum },
      { symbol: "SOL", ...data.solana }
    ];

    const message = prices.map(
      coin =>
        `${coin.symbol}: $${coin.usd}\n24h: ${coin.usd_24h_change?.toFixed(2) ?? "N/A"}%`
    ).join("\n\n");

    const webhook = process.env.DISCORD_WEBHOOK_URL;

    if (webhook) {
      const discord = await fetch(webhook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ content: message })
      });

      if (!discord.ok) {
        throw new Error(`Discord error: ${discord.status}`);
      }
    }

    return Response.json({
      success: true,
      prices
    });

  } catch (error) {
    console.error(error);

    return Response.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}
