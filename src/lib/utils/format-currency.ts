/**
 * Format currency
 * Example: formatCurrency(123456.78, 'en-IN', 'INR') -> "₹1,23,456.78"
 */
export const formatCurrency = (
  amount: number | string,
  locale: string = 'en-US',
  currency: string = 'USD'
) => {
  const numericAmount = Number(amount);
  if (isNaN(numericAmount)) return 'Invalid amount';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(numericAmount);
};
