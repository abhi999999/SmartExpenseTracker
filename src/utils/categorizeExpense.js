const categoryKeywords = {
  food: ['restaurant', 'grocery', 'lunch', 'dinner', 'breakfast', 'coffee', 'snack', 'food', 'pizza'],
  travel: ['uber', 'ola', 'taxi', 'bus', 'train', 'flight', 'fuel', 'petrol', 'diesel', 'hotel'],
  bills: ['electricity', 'water', 'internet', 'wifi', 'rent', 'phone', 'recharge', 'gas', 'bill'],
  shopping: ['amazon', 'flipkart', 'clothes', 'shoes', 'mall', 'shopping', 'store', 'market'],
};

export function categorizeExpense(description = '') {
  const normalized = description.toLowerCase();

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some((keyword) => normalized.includes(keyword))) {
      return category;
    }
  }

  return 'other';
}

export const categoryLabels = {
  food: 'Food',
  travel: 'Travel',
  bills: 'Bills',
  shopping: 'Shopping',
  other: 'Other',
};
