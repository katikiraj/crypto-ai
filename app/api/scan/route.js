export async function GET() {
  try {
    const coins = ["BTCUSDT", "ETHUSDT", "SOLUSDT"];

    const results = await Promise.all(
      coins.map(async (symbol) => {
        const response = await fetch(
          `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Price API error");
        }

        return await response.json();
      })
    );

    const prices = results.map((coin) => ({
      symbol: coin.symbol,
      price: Number(coin.price)
    }));

    const message = prices
      .map((coin) => `${coin.symbol}: $${coin.price}`)
      .join("\n");

    const webhook = process.env.DISCORD_WEBHOOK_URL;

    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: message })
      });
    }

    return Response.json({
      success: true,
      prices
    });
  } catch (error) {
    return Response.json(
      { success: false, error: "Price fetching failed" },
      { status: 500 }
    );
  }
}
