/**
 * Formats a number to Indian Rupee (INR) currency string format (e.g. ₹82,450)
 * @param {number} amount
 * @param {boolean} includeDecimals
 * @returns {string}
 */
export const formatCurrency = (amount, includeDecimals = false) => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return '₹0';
  }
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: includeDecimals ? 2 : 0,
    minimumFractionDigits: includeDecimals ? 2 : 0
  }).format(amount);
};

/**
 * Formats standard numbers with Indian commas (e.g. 10,420)
 * @param {number} number
 * @returns {string}
 */
export const formatNumber = (number) => {
  if (number === undefined || number === null || isNaN(number)) {
    return '0';
  }
  return new Intl.NumberFormat('en-IN').format(number);
};
