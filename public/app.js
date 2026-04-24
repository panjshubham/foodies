document.addEventListener('DOMContentLoaded', () => {
    const apiKeyInput = document.getElementById('api-key');
    const foodInput = document.getElementById('food-input');
    const submitBtn = document.getElementById('submit-btn');
    const loadingDiv = document.getElementById('loading');
    const errorDiv = document.getElementById('error-message');
    const resultContainer = document.getElementById('result-container');
    const resultContent = document.getElementById('result-content');

    submitBtn.addEventListener('click', async () => {
        const apiKey = apiKeyInput.value.trim();
        const foodText = foodInput.value.trim();

        // Basic validation
        if (!apiKey) {
            showError('Please enter your Google Gemini API Key.');
            return;
        }

        if (!foodText) {
            showError('Please tell me what you ate or are craving.');
            return;
        }

        // Reset UI
        hideError();
        resultContainer.classList.add('hidden');
        loadingDiv.classList.remove('hidden');
        submitBtn.disabled = true;

        try {
            const responseText = await getDietaryAdvice(apiKey, foodText);
            displayResult(responseText);
        } catch (error) {
            showError(error.message || 'An error occurred while fetching advice.');
        } finally {
            loadingDiv.classList.add('hidden');
            submitBtn.disabled = false;
        }
    });

    /**
     * Communicates directly with the Gemini API from the client side.
     * API keys remain strictly in the browser.
     */
    async function getDietaryAdvice(apiKey, userText) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
        
        const systemPrompt = "You are an empathetic, non-judgmental dietary consultant. The user will tell you what they ate or what they are craving. Your job is to offer smart substitutions, harm-reduction strategies, and positive reinforcement to help them make healthier choices. Keep your response concise, actionable, and encouraging.";

        const payload = {
            contents: [
                {
                    role: "user",
                    parts: [
                        { text: systemPrompt + "\n\nUser input: " + userText }
                    ]
                }
            ]
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('API Error:', errorData);
            if (response.status === 400) throw new Error('Invalid API Key or Bad Request.');
            throw new Error(`API Request failed with status ${response.status}`);
        }

        const data = await response.json();
        
        // Extract the text from the Gemini response structure
        if (data.candidates && data.candidates.length > 0 && data.candidates[0].content.parts.length > 0) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('Unexpected response format from API.');
        }
    }

    function showError(message) {
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
    }

    function hideError() {
        errorDiv.classList.add('hidden');
        errorDiv.textContent = '';
    }

    function displayResult(text) {
        resultContent.textContent = text;
        resultContainer.classList.remove('hidden');
    }
});
