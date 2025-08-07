export interface GoldPriceData {
  date: string;
  timestamp: number;
  metal: string;
  exchange: string;
  currency: string;
  price: number;
  prev_close_price: number;
  ch: number;
  chp: number;
  price_gram_24k: number;
  price_gram_22k: number;
  price_gram_21k: number;
  price_gram_20k: number;
  price_gram_18k: number;
  price_gram_16k: number;
  price_gram_14k: number;
  price_gram_10k: number;
}

export async function fetchGoldPriceByDate(date: string): Promise<GoldPriceData> {
  const key = import.meta.env.VITE_GOLDAPI_KEY;
  if (!key) throw new Error('API key is missing');

  const url = `https://www.goldapi.io/api/XAU/USD/${date}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      "x-access-token": key,
      "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch gold price: ${response.status}`);
  }

  return await response.json();
}