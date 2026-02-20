import { describe, it, expect } from 'vitest';
import { detectDateFormat, toISODate, formatDateAs } from './dateFormat';

describe('detectDateFormat', () => {
  it('detects full month name format', () => {
    expect(detectDateFormat('November 17, 2021')).toBe('MMMM D, YYYY');
  });

  it('detects full month name with zero-padded day', () => {
    expect(detectDateFormat('March 07, 2023')).toBe('MMMM DD, YYYY');
  });

  it('detects short month name format', () => {
    expect(detectDateFormat('Nov 17, 2021')).toBe('MMM D, YYYY');
  });

  it('detects ISO format', () => {
    expect(detectDateFormat('2021-11-17')).toBe('YYYY-MM-DD');
  });

  it('detects MM/DD/YYYY format', () => {
    expect(detectDateFormat('11/17/2021')).toBe('MM/DD/YYYY');
  });

  it('returns unknown for unrecognized format', () => {
    expect(detectDateFormat('some random text')).toBe('unknown');
  });
});

describe('toISODate', () => {
  it('converts "November 17, 2021" to "2021-11-17"', () => {
    expect(toISODate('November 17, 2021')).toBe('2021-11-17');
  });

  it('converts "Jan 5, 2020" to "2020-01-05"', () => {
    expect(toISODate('Jan 5, 2020')).toBe('2020-01-05');
  });

  it('converts "03/25/2022" to "2022-03-25"', () => {
    expect(toISODate('03/25/2022')).toBe('2022-03-25');
  });

  it('passes through ISO dates', () => {
    expect(toISODate('2021-11-17')).toBe('2021-11-17');
  });

  it('returns empty string for unparseable values', () => {
    expect(toISODate('not a date')).toBe('');
  });
});

describe('formatDateAs', () => {
  it('formats to full month name', () => {
    expect(formatDateAs('2021-11-17', 'MMMM D, YYYY')).toBe('November 17, 2021');
  });

  it('formats to full month name with zero-padded day', () => {
    expect(formatDateAs('2023-03-07', 'MMMM DD, YYYY')).toBe('March 07, 2023');
  });

  it('formats to short month name', () => {
    expect(formatDateAs('2021-11-17', 'MMM D, YYYY')).toBe('Nov 17, 2021');
  });

  it('formats to MM/DD/YYYY', () => {
    expect(formatDateAs('2021-11-17', 'MM/DD/YYYY')).toBe('11/17/2021');
  });

  it('formats to DD/MM/YYYY', () => {
    expect(formatDateAs('2021-11-17', 'DD/MM/YYYY')).toBe('17/11/2021');
  });

  it('returns ISO format unchanged', () => {
    expect(formatDateAs('2021-11-17', 'YYYY-MM-DD')).toBe('2021-11-17');
  });

  it('round-trips correctly: original → ISO → formatted matches original', () => {
    const original = 'November 17, 2021';
    const format = detectDateFormat(original);
    const iso = toISODate(original);
    const result = formatDateAs(iso, format);
    expect(result).toBe(original);
  });

  it('round-trips with a different date in the same format', () => {
    const original = 'November 17, 2021';
    const format = detectDateFormat(original);
    const newDate = '2023-12-25';
    const result = formatDateAs(newDate, format);
    expect(result).toBe('December 25, 2023');
  });
});
