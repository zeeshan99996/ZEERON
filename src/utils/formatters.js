// Currency conversion rates (relative to PKR)
const CURRENCIES = {
  PKR: { symbol: 'Rs. ', rate: 1, decimals: 0, position: 'before' },
  USD: { symbol: '$', rate: 0.0036, decimals: 2, position: 'before' },
  AED: { symbol: 'AED ', rate: 0.013, decimals: 2, position: 'before' }
};

export function formatPrice(amountInPkr, currencyCode = 'PKR') {
  const curr = CURRENCIES[currencyCode] || CURRENCIES.PKR;
  const converted = amountInPkr * curr.rate;
  
  const formattedNumber = curr.decimals === 0
    ? Math.round(converted).toLocaleString('en-US')
    : converted.toFixed(curr.decimals);

  return curr.position === 'before' 
    ? `${curr.symbol}${formattedNumber}`
    : `${formattedNumber} ${curr.symbol}`;
}

export function formatNumber(num) {
  return Number(num).toLocaleString('en-US');
}

export function generateOrderId() {
  const prefix = 'ZER';
  const timestamp = Date.now().toString().slice(-4);
  const random = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${timestamp}${random}`;
}

export function truncateText(text, maxLength = 80) {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength).trim() + '...' : text;
}
