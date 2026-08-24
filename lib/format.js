// Currency + formatting helpers (pure, safe for server & client)
// Base currency for all product prices is INR.

export const FX = {
  // Approx conversion used for display only. 1 AED ~= 22.9 INR
  INR: { code: 'INR', symbol: '\u20B9', rateFromINR: 1, locale: 'en-IN' },
  AED: { code: 'AED', symbol: 'AED', rateFromINR: 1 / 22.9, locale: 'en-AE' },
};

export function convertFromINR(amountINR, currency = 'INR') {
  const cfg = FX[currency] || FX.INR;
  return amountINR * cfg.rateFromINR;
}

export function formatPrice(amountINR, currency = 'INR') {
  const cfg = FX[currency] || FX.INR;
  const value = convertFromINR(amountINR, currency);
  if (currency === 'AED') {
    return `AED ${Math.round(value).toLocaleString('en-AE')}`;
  }
  return `\u20B9${Math.round(value).toLocaleString('en-IN')}`;
}

export function priceRangeLabel(currency = 'INR') {
  // buckets are defined in INR; labels adapt to currency
  return {
    'under-1000': currency === 'AED' ? 'Under AED 45' : 'Under \u20B91,000',
    '1000-2500': currency === 'AED' ? 'AED 45 \u2013 110' : '\u20B91,000 \u2013 \u20B92,500',
    '2500-5000': currency === 'AED' ? 'AED 110 \u2013 220' : '\u20B92,500 \u2013 \u20B95,000',
    '5000-plus': currency === 'AED' ? 'AED 220+' : '\u20B95,000+',
  };
}

export function inBudget(priceINR, bucket) {
  switch (bucket) {
    case 'under-1000': return priceINR < 1000;
    case '1000-2500': return priceINR >= 1000 && priceINR <= 2500;
    case '2500-5000': return priceINR > 2500 && priceINR <= 5000;
    case '5000-plus': return priceINR > 5000;
    default: return true;
  }
}
