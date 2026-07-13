/**
 * API Service for FoundrAI - Handles connection to FastAPI streaming endpoints.
 */

const BASE_URL = 'http://localhost:8000';

/**
 * Streams AI responses from a specific route
 * @param {string} endpoint - The target endpoint path (e.g., '/api/ceo')
 * @param {string} message - The user prompt query
 * @param {Array} history - Previous messages for conversation history
 * @param {function} onChunk - Callback when new text tokens arrive
 * @param {function} onError - Callback when an error is caught
 * @param {function} onComplete - Callback when the stream is completed successfully
 */
export async function streamResponse({
  endpoint,
  message,
  history = [],
  onChunk,
  onError,
  onComplete
}) {
  const customKey = localStorage.getItem('foundrai_gemini_key') || '';
  const headers = {
    'Content-Type': 'application/json',
  };

  if (customKey) {
    headers['Authorization'] = `Bearer ${customKey}`;
  }

  // Support retries in case of temporary network glitches
  const maxRetries = 2;
  let attempt = 0;

  while (attempt <= maxRetries) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          message,
          // Format history context for backend schema
          history: history.map(h => ({
            role: h.role,
            content: h.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        
        // Process buffer chunks split by SSE event spacing
        const lines = buffer.split('\n');
        // Keep the last partial line in the buffer
        buffer = lines.pop();

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('data: ')) {
            const dataContent = trimmed.replace('data: ', '');
            
            // Check for explicit backend error messages
            if (dataContent.startsWith('[ERROR]')) {
              throw new Error(dataContent.replace('[ERROR] ', ''));
            }
            
            onChunk(dataContent);
          }
        }
      }

      // Final buffer flush
      if (buffer.trim().startsWith('data: ')) {
        const dataContent = buffer.trim().replace('data: ', '');
        if (dataContent.startsWith('[ERROR]')) {
          throw new Error(dataContent.replace('[ERROR] ', ''));
        }
        onChunk(dataContent);
      }

      onComplete();
      return; // Success, exit retry loop
      
    } catch (err) {
      attempt++;
      console.warn(`API query attempt ${attempt} failed: ${err.message}`);
      if (attempt > maxRetries) {
        onError(err.message || 'Network connection timeout.');
        break;
      }
      // Brief sleep before retrying
      await new Promise(r => setTimeout(r, 1000));
    }
  }
}
