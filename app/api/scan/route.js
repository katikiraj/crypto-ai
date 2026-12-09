export async function GET(request) {
  try {
    const secret = process.env.CRON_SECRET;

    if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
      return Response.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const response = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true",
      { cache: "no-store" }
    );

    if (!response.ok) throw new Error(`CoinGecko error: ${response.status}`);

    const data = await response.json();

    const prices = [
      { symbol: "BTC", ...data.bitcoin },
      { symbol: "ETH", ...data.ethereum },
      { symbol: "SOL", ...data.solana }
    ];

    return Response.json({ success: true, prices });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
