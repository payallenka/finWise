import { HUGGING_FACE_API_KEY } from './aiCategorizer';
import { getCurrentApiUrl } from '../config/environment';

export async function getBudgetRecommendation(category: string, recentExpenses: number[]): Promise<number | null> {
      // List available Gemini models for debugging
      const { GEMINI_API_KEY } = await import('../config/environment');
      const listModelsUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${GEMINI_API_KEY}`;
      try {
        const modelsResp = await fetch(listModelsUrl);
        const modelsText = await modelsResp.text();
        console.log('[BudgetRecommendation] Gemini ListModels response:', modelsText);
      } catch (err) {
        console.error('[BudgetRecommendation] Gemini ListModels error:', err);
      }
  try {
    // Hugging Face router API call
    const prompt = `Given the recent expenses: [${recentExpenses.join(', ')}] in category "${category}", recommend a monthly budget amount.`;
    console.log('[BudgetRecommendation] Sending prompt:', prompt);
      // Gemini API call
      const { GEMINI_API_KEY } = await import('../config/environment');
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`;
        const geminiPrompt = `You are a budgeting assistant. Here is the data for the category "${category}":\n\nHistorical monthly expenses: [${recentExpenses.join(', ')}]\n\nAnalyze the pattern, trend, or average in these expenses and suggest a realistic monthly budget amount for this category.\n\nReply with:\n- The recommended budget amount (just the number)\n- 2-3 lines explaining why this is realistic, referencing the data and any trends you see.\n\nKeep your answer concise and actionable.`;
      const response = await fetch(geminiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: geminiPrompt }] }]
        })
      });
      const rawText = await response.text();
      console.log('[BudgetRecommendation] Gemini HTTP status:', response.status);
      console.log('[BudgetRecommendation] Gemini Raw response:', rawText);
      let result = null;
      try {
        result = JSON.parse(rawText);
      } catch (jsonErr) {
        console.error('[BudgetRecommendation] Gemini JSON parse error:', jsonErr);
        console.error('[BudgetRecommendation] Gemini Response was:', rawText);
        return null;
      }
      console.log('[BudgetRecommendation] Gemini Model response:', result);
      // Parse Gemini output for a number
      if (result && result.candidates && result.candidates[0] && result.candidates[0].content && result.candidates[0].content.parts && result.candidates[0].content.parts[0].text) {
        let text = result.candidates[0].content.parts[0].text;
        // Replace $ with ₹ in Gemini's message
        text = text.replace(/\$/g, '₹');
        const match = text.match(/\d+(\.\d+)?/);
        console.log('[BudgetRecommendation] Gemini Extracted amount:', match ? match[0] : null);
        if (match) {
          return { amount: parseFloat(match[0]), message: text };
        } else {
          return { amount: null, message: text };
        }
      }
      // If error, log it
      if (result && result.error) {
        console.error('[BudgetRecommendation] Gemini API error:', result.error);
        return { amount: null, message: result.error.message || 'Could not get a recommendation.' };
      }
      return null;
  } catch (error) {
    console.error('[BudgetRecommendation] Error:', error);
    return null;
  }
}
