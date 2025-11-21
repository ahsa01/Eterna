export function mockPriceFeed(callback: (update: any) => void) {
  setInterval(() => {
    callback({
      pairAddress: "SOL-USDC",
      priceUsd: (Math.random() * 5).toFixed(4),
    });
  }, 1500);
}
