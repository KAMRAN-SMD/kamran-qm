const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const number = req.query.number;
    if (!number) return res.status(400).json({ error: "Number required" });

    try {
        // Aapka WhatsApp Logic yahan aayega jo code generate karta hai
        // Example: const code = await getPairingCode(number);
        const mockCode = "ABC123XY"; // Temporary code for testing
        
        res.json({ code: mockCode });
    } catch (err) {
        res.status(500).json({ error: "Failed to link WhatsApp" });
    }
});

module.exports = router;
      
