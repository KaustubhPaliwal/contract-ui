const FULL_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

type DateFormat =
  | 'MMMM D, YYYY' // November 17, 2021
  | 'MMM D, YYYY' //  Nov 17, 2021
  | 'MM/DD/YYYY' //   11/17/2021
  | 'DD/MM/YYYY' //   17/11/2021
  | 'YYYY-MM-DD' //   2021-11-17
  | 'MMMM DD, YYYY' // November 07, 2021  (zero-padded day)
  | 'unknown';

/**
 * Detect the date format used in a display string.
 */
export function detectDateFormat(value: string): DateFormat {
  // "November 17, 2021" or "November 7, 2021"
  const fullMonthMatch = new RegExp(
    `^(${FULL_MONTHS.join('|')})\\s+(\\d{1,2}),\\s+(\\d{4})$`,
  ).exec(value);
  if (fullMonthMatch) {
    const day = fullMonthMatch[2];
    return day.length === 2 && day.startsWith('0') ? 'MMMM DD, YYYY' : 'MMMM D, YYYY';
  }

  // "Nov 17, 2021"
  if (new RegExp(`^(${SHORT_MONTHS.join('|')})\\s+\\d{1,2},\\s+\\d{4}$`).test(value)) {
    return 'MMM D, YYYY';
  }

  // "2021-11-17"
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return 'YYYY-MM-DD';
  }

  // "11/17/2021" or "17/11/2021" — assume MM/DD/YYYY (US convention)
  if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(value)) {
    return 'MM/DD/YYYY';
  }

  return 'unknown';
}

/**
 * Parse a display date string into { year, month (0-based), day }.
 * Returns null if unparseable.
 */
function parseDateParts(value: string): { year: number; month: number; day: number } | null {
  // Full month name: "November 17, 2021"
  const fullMatch = new RegExp(
    `^(${FULL_MONTHS.join('|')})\\s+(\\d{1,2}),\\s+(\\d{4})$`,
  ).exec(value);
  if (fullMatch) {
    return {
      year: Number(fullMatch[3]),
      month: FULL_MONTHS.indexOf(fullMatch[1]),
      day: Number(fullMatch[2]),
    };
  }

  // Short month name: "Nov 17, 2021"
  const shortMatch = new RegExp(
    `^(${SHORT_MONTHS.join('|')})\\s+(\\d{1,2}),\\s+(\\d{4})$`,
  ).exec(value);
  if (shortMatch) {
    return {
      year: Number(shortMatch[3]),
      month: SHORT_MONTHS.indexOf(shortMatch[1]),
      day: Number(shortMatch[2]),
    };
  }

  // ISO: "2021-11-17"
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (isoMatch) {
    return {
      year: Number(isoMatch[1]),
      month: Number(isoMatch[2]) - 1,
      day: Number(isoMatch[3]),
    };
  }

  // Slash: "11/17/2021"
  const slashMatch = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
  if (slashMatch) {
    return {
      year: Number(slashMatch[3]),
      month: Number(slashMatch[1]) - 1,
      day: Number(slashMatch[2]),
    };
  }

  return null;
}

/**
 * Convert a display date string to YYYY-MM-DD for an <input type="date">.
 * Returns empty string if the date can't be parsed.
 */
export function toISODate(value: string): string {
  const parts = parseDateParts(value);
  if (!parts) return '';
  const m = String(parts.month + 1).padStart(2, '0');
  const d = String(parts.day).padStart(2, '0');
  return `${parts.year}-${m}-${d}`;
}

/**
 * Format a YYYY-MM-DD string to match the given display format.
 */
export function formatDateAs(isoDate: string, format: DateFormat): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1; // 0-based
  const day = Number(match[3]);

  switch (format) {
    case 'MMMM D, YYYY':
      return `${FULL_MONTHS[month]} ${day}, ${year}`;
    case 'MMMM DD, YYYY':
      return `${FULL_MONTHS[month]} ${String(day).padStart(2, '0')}, ${year}`;
    case 'MMM D, YYYY':
      return `${SHORT_MONTHS[month]} ${day}, ${year}`;
    case 'MM/DD/YYYY':
      return `${String(month + 1).padStart(2, '0')}/${String(day).padStart(2, '0')}/${year}`;
    case 'DD/MM/YYYY':
      return `${String(day).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`;
    case 'YYYY-MM-DD':
      return isoDate;
    case 'unknown':
      return isoDate;
  }
}
