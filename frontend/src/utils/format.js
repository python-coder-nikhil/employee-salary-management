export function formatSalary(amount, currency = 'USD') {
  if (amount == null || Number.isNaN(Number(amount))) return '—'
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(Number(amount))
  } catch {
    return `${currency} ${Number(amount).toLocaleString()}`
  }
}

export function formatNumber(value) {
  return new Intl.NumberFormat().format(value ?? 0)
}

export function fullName(employee) {
  if (!employee) return ''
  return `${employee.first_name} ${employee.last_name}`
}
