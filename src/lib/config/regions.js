const REGIONS = {
  global: {
    code: "global",
    name: "Global",
    currency: "USD",
    currencySymbol: "$",
    currencyCode: "USD",
    language: "en",
  },
  KE: {
    code: "KE",
    name: "Kenya",
    currency: "KES",
    currencySymbol: "KES",
    currencyCode: "KES",
    language: "sw",
  },
  US: {
    code: "US",
    name: "United States",
    currency: "USD",
    currencySymbol: "$",
    currencyCode: "USD",
    language: "en",
  },
  NG: {
    code: "NG",
    name: "Nigeria",
    currency: "NGN",
    currencySymbol: "₦",
    currencyCode: "NGN",
    language: "en",
  },
  IN: {
    code: "IN",
    name: "India",
    currency: "INR",
    currencySymbol: "₹",
    currencyCode: "INR",
    language: "hi",
  },
  BR: {
    code: "BR",
    name: "Brazil",
    currency: "BRL",
    currencySymbol: "R$",
    currencyCode: "BRL",
    language: "pt",
  },
  CN: {
    code: "CN",
    name: "China",
    currency: "CNY",
    currencySymbol: "¥",
    currencyCode: "CNY",
    language: "zh",
  },
  JP: {
    code: "JP",
    name: "Japan",
    currency: "JPY",
    currencySymbol: "¥",
    currencyCode: "JPY",
    language: "ja",
  },
  DE: {
    code: "DE",
    name: "Germany",
    currency: "EUR",
    currencySymbol: "€",
    currencyCode: "EUR",
    language: "de",
  },
  FR: {
    code: "FR",
    name: "France",
    currency: "EUR",
    currencySymbol: "€",
    currencyCode: "EUR",
    language: "fr",
  },
  MX: {
    code: "MX",
    name: "Mexico",
    currency: "MXN",
    currencySymbol: "MX$",
    currencyCode: "MXN",
    language: "es",
  },
  TH: {
    code: "TH",
    name: "Thailand",
    currency: "THB",
    currencySymbol: "฿",
    currencyCode: "THB",
    language: "th",
  },
  TR: {
    code: "TR",
    name: "Turkey",
    currency: "TRY",
    currencySymbol: "₺",
    currencyCode: "TRY",
    language: "tr",
  },
  VN: {
    code: "VN",
    name: "Vietnam",
    currency: "VND",
    currencySymbol: "₫",
    currencyCode: "VND",
    language: "vi",
  },
  ID: {
    code: "ID",
    name: "Indonesia",
    currency: "IDR",
    currencySymbol: "Rp",
    currencyCode: "IDR",
    language: "id",
  },
  KR: {
    code: "KR",
    name: "South Korea",
    currency: "KRW",
    currencySymbol: "₩",
    currencyCode: "KRW",
    language: "ko",
  },
  IT: {
    code: "IT",
    name: "Italy",
    currency: "EUR",
    currencySymbol: "€",
    currencyCode: "EUR",
    language: "it",
  },
  SA: {
    code: "SA",
    name: "Saudi Arabia",
    currency: "SAR",
    currencySymbol: "﷼",
    currencyCode: "SAR",
    language: "ar",
  },
};

let currentRegion = REGIONS.global;

export function setRegion(regionCode) {
  if (REGIONS[regionCode]) {
    currentRegion = REGIONS[regionCode];
  }
}

export function getRegion() {
  return currentRegion;
}

export function formatCurrency(amount, options = {}) {
  const { currency, currencySymbol } = options.region || currentRegion;
  const num = typeof amount === "string" ? parseFloat(amount.replace(/[^0-9.-]/g, "")) : amount;
  if (isNaN(num)) return `${currencySymbol} 0`;
  const formatted = num.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  return `${currencySymbol} ${formatted}`;
}

export function formatPrice(amount, unit) {
  return `${formatCurrency(amount)}/${unit}`;
}

export { REGIONS };
export default REGIONS;
