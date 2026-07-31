// src/utils/hostelMatching.ts

/**
 * Normalize hostel name for comparison
 * Removes common suffixes, extra spaces, and standardizes format
 */
export const normalizeHostelName = (name: string): string => {
  return name
    .toUpperCase()
    .trim()
    .replace(/\s+/g, ' ')                    // normalize spaces
    .replace(/[^\w\s]/g, '')                  // remove punctuation
    .replace(/\b(HOSTEL|LODGE|BUILDING|HOUSE|FLAT|APT|SUITE)\b/g, '') // remove common words
    .replace(/\b(COURT|VIEW|GARDENS|HEIGHTS|PARK|ESTATE)\b/g, '') // remove more words
    .replace(/\s+(I{1,3}|IV|V|VI{0,3})$/g, '') // remove Roman numerals at end
    .replace(/\s+\d+$/g, '')                  // remove trailing numbers
    .replace(/\s+/g, ' ')                     // final space normalization
    .trim();
};

/**
 * Extract number from hostel name (e.g., "Latoye 1" -> 1, "Latoye Building 2" -> 2)
 */
export const extractHostelNumber = (name: string): number | null => {
  const match = name.match(/(\d+)$/);
  return match ? parseInt(match[1], 10) : null;
};

/**
 * Check if two hostel names are likely the same building
 */
export const areHostelsSame = (name1: string, name2: string): boolean => {
  const normalized1 = normalizeHostelName(name1);
  const normalized2 = normalizeHostelName(name2);
  
  // Exact match after normalization
  if (normalized1 === normalized2) return true;
  
  const num1 = extractHostelNumber(name1);
  const num2 = extractHostelNumber(name2);
  
  // If both have numbers, they must match
  if (num1 !== null && num2 !== null) {
    return num1 === num2 && normalized1 === normalized2;
  }
  
  // If only one has a number, they're different (e.g., "Latoye" vs "Latoye 1")
  if ((num1 !== null) !== (num2 !== null)) {
    return false;
  }
  
  // Levenshtein distance for typos (if names are very similar)
  const distance = levenshteinDistance(normalized1, normalized2);
  const maxLength = Math.max(normalized1.length, normalized2.length);
  
  // If 80% similar, likely a typo
  return distance / maxLength < 0.2;
};

/**
 * Levenshtein distance for typo detection
 */
const levenshteinDistance = (a: string, b: string): number => {
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }
  return matrix[b.length][a.length];
};

/**
 * Group hostels by their likely identity
 */
export const groupSimilarHostels = (hostels: any[]): Map<string, any[]> => {
  const groups = new Map<string, any[]>();
  const processed = new Set<string>();
  
  for (const hostel of hostels) {
    if (processed.has(hostel.id)) continue;
    
    const group = [hostel];
    processed.add(hostel.id);
    
    for (const other of hostels) {
      if (processed.has(other.id)) continue;
      
      if (areHostelsSame(hostel.name, other.name) && 
          hostel.address?.community === other.address?.community) {
        group.push(other);
        processed.add(other.id);
      }
    }
    
    groups.set(hostel.id, group);
  }
  
  return groups;
};