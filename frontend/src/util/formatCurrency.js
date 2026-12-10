const currencyFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export function formatCurrency(value) {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  const amount = Number(value);
  return Number.isFinite(amount) ? `៛${currencyFormatter.format(amount)}` : "-";
}
