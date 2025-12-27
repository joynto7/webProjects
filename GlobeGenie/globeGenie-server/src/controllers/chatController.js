const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini API
// Ensure GEMINI_API_KEY is in your .env file
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'MOCK_KEY');

// @desc    Handle chat message
// @route   POST /api/chat
// @access  Public
const handleChat = async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ message: 'Please provide a message' });
    }

    try {
        if (!process.env.GEMINI_API_KEY) {
            console.log('No Gemini API Key found, returning mock response');
            return res.json({
                response: `[MOCK AI] You asked: "${message}". To get real AI responses, please add GEMINI_API_KEY to your .env file.`
            });
        }

        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await model.generateContent(message);
        const response = await result.response;
        const text = response.text();

        res.json({ response: text });
    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ message: 'Error processing your request' });
    }
};

module.exports = {
    handleChat,
};
