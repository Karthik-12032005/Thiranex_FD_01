const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

router.post("/", async (req, res) => {
    try {
        const msg = new Message(req.body);
        await msg.save();
        res.json({ message: "Message received successfully" });
    } catch (err) {
        res.json({ error: err.message });
    }
});

module.exports = router;