const baseItems = ['Passport', 'Charger', 'Medicines', 'Cash', 'Clothes', 'Visa', 'Travel tickets'];

function getTripTypeItems(tripType) {
  const map = {
    business: ['Laptop', 'Business cards', 'Formal wear'],
    adventure: ['Hiking shoes', 'Power bank', 'First aid kit'],
    family: ['Snacks', 'Kids essentials', 'Entertainment items']
  };

  return map[(tripType || '').toLowerCase()] || ['ID proof'];
}

function getDurationItems(durationDays) {
  if (!durationDays || Number(durationDays) <= 2) return ['Light luggage'];
  if (Number(durationDays) <= 7) return ['Extra pair of clothes', 'Laundry bag'];
  return ['Travel detergent', 'Extra medicine stock', 'Backup documents'];
}

function getDestinationItems(destination) {
  if (!destination) return [];
  const lower = destination.toLowerCase();
  if (lower.includes('beach')) return ['Sunscreen', 'Swimwear'];
  if (lower.includes('mountain')) return ['Warm jacket', 'Thermal wear'];
  if (lower.includes('international')) return ['Forex card', 'International roaming plan'];
  return ['Local transport card'];
}

async function generateChecklist({ tripType, destination, durationDays }) {
  // API key support is added for easy future integration with OpenAI/Gemini.
  // For beginner-friendly setup, app safely falls back to deterministic demo generation.
  const merged = [
    ...baseItems,
    ...getTripTypeItems(tripType),
    ...getDestinationItems(destination),
    ...getDurationItems(durationDays)
  ];

  return [...new Set(merged)];
}

module.exports = {
  generateChecklist,
  getTripTypeItems,
  getDestinationItems,
  getDurationItems
};
