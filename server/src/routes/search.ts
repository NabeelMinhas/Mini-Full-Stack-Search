import { Router, Request, Response } from 'express';
import { searchFAQs } from '../services/searchService';
import { SearchRequest, SearchResponse, ErrorResponse } from '../types';

const router = Router();

/**
 * POST /api/search
 * 
 * Search endpoint that accepts a query and returns top 3 matches
 * 
 * Request body: { query: string }
 * 
 * Responses:
 * - 200: Successful search with results
 * - 400: Empty or missing query
 * - 500: Internal server error
 */
router.post('/search', (req: Request<{}, {}, SearchRequest>, res: Response<SearchResponse | ErrorResponse>) => {
  try {
    const { query } = req.body;
    
    // Validate query exists and is not empty
    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return res.status(400).json({
        error: 'Query is required',
      });
    }
    
    // Perform search
    const result = searchFAQs(query);
    
    // Return results
    return res.status(200).json(result);
    
  } catch (error) {
    // Log error for debugging (in production, use proper logging)
    console.error('Search error:', error);
    
    // Handle validation errors from service
    if (error instanceof Error && error.message === 'Query is required') {
      return res.status(400).json({
        error: error.message,
      });
    }
    
    // Handle unexpected errors
    return res.status(500).json({
      error: 'Internal server error',
    });
  }
});

export default router;

