import { FAQ, SearchResult, SearchResponse } from '../types';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Load FAQs from the JSON data file
 */
const loadFAQs = (): FAQ[] => {
  const dataPath = path.join(__dirname, '../../data/faqs.json');
  const rawData = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(rawData);
};

/**
 * Calculate relevance score for a FAQ item based on search query
 * 
 * Scoring weights:
 * - Exact phrase match in title: +10 points
 * - Exact phrase match in body: +5 points
 * - Individual term in title: +3 points per occurrence
 * - Individual term in body: +1 point per occurrence
 */
const calculateScore = (faq: FAQ, query: string): number => {
  const normalizedQuery = query.toLowerCase().trim();
  const normalizedTitle = faq.title.toLowerCase();
  const normalizedBody = faq.body.toLowerCase();
  
  let score = 0;
  
  // Check for exact phrase match
  if (normalizedTitle.includes(normalizedQuery)) {
    score += 10;
  }
  
  if (normalizedBody.includes(normalizedQuery)) {
    score += 5;
  }
  
  // Score individual terms
  const terms = normalizedQuery.split(/\s+/);
  
  for (const term of terms) {
    if (term.length === 0) continue;
    
    // Count occurrences in title
    const titleMatches = (normalizedTitle.match(new RegExp(term, 'g')) || []).length;
    score += titleMatches * 3;
    
    // Count occurrences in body
    const bodyMatches = (normalizedBody.match(new RegExp(term, 'g')) || []).length;
    score += bodyMatches * 1;
  }
  
  return score;
};

/**
 * Generate a combined summary from top search results
 * Takes the first 2-3 sentences from the top matches
 */
const generateSummary = (results: FAQ[]): string => {
  if (results.length === 0) return '';
  
  const summaryParts: string[] = [];
  let sentenceCount = 0;
  const maxSentences = 3;
  
  for (const result of results) {
    if (sentenceCount >= maxSentences) break;
    
    // Split body into sentences (simple approach)
    const sentences = result.body.split(/\.\s+/);
    
    for (const sentence of sentences) {
      if (sentenceCount >= maxSentences) break;
      if (sentence.trim().length > 0) {
        summaryParts.push(sentence.trim() + (sentence.endsWith('.') ? '' : '.'));
        sentenceCount++;
      }
    }
  }
  
  return summaryParts.join(' ');
};

/**
 * Search FAQs based on query string
 * Returns top 3 matches ordered by relevance
 */
export const searchFAQs = (query: string): SearchResponse => {
  // Validate query
  if (!query || query.trim().length === 0) {
    throw new Error('Query is required');
  }
  
  // Load FAQs
  const faqs = loadFAQs();
  
  // Calculate scores for all FAQs
  const scoredResults: SearchResult[] = faqs.map((faq) => ({
    ...faq,
    score: calculateScore(faq, query),
  }));
  
  // Filter items with score > 0 and sort by score descending
  const rankedResults = scoredResults
    .filter((result) => result.score! > 0)
    .sort((a, b) => b.score! - a.score!);
  
  // Take top 3 results
  const topResults = rankedResults.slice(0, 3);
  
  // Remove score from final results (internal use only)
  const results: FAQ[] = topResults.map(({ score, ...faq }) => faq);
  
  // Handle no matches
  if (results.length === 0) {
    return {
      results: [],
      message: 'No matches found for your query',
    };
  }
  
  // Generate summary and sources (bonus feature)
  const summary = generateSummary(results);
  const sources = results.map((result) => result.id);
  
  return {
    results,
    summary,
    sources,
  };
};

