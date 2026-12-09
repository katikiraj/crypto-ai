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
          throw new Error(`Binance error: ${response.status}`);
        }

        return response.json();
      })
    );

    const prices = results.map((coin) => ({
      symbol: coin.symbol,
      price: Number(coin.price)
    }));

    const webhook = process.env.DISCORD_WEBHOOK_URL;

    if (webhook) {
      const discord = await fetch(webhook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          content: prices.map(
            c => `${c.symbol}: $${c.price}`
          ).join("\n")
        })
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
