const cny = new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' });

/** 分 -> "¥1,234.50" */
export function formatCents(cents) {
  return cny.format(cents / 100);
}
