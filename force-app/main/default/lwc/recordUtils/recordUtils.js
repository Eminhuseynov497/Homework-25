export function formatForDropdown(records) {
  return records.map(r => ({
    label: r.Name,
    value: r.Id
  }));
}

export function filterByIndustry(records, industry) {
  return records.filter(r => r.Industry === industry);
}

export const MAX_RECORDS = 200;