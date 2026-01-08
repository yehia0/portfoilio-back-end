// routes/content.js
const express = require('express');
const router = express.Router();
const Content = require('../models/content');

// GET content
router.get('/', async (req, res) => {
  try {
    const content = await Content.getContent();
    res.json(content);
  } catch (err) {
    console.error('Get content error:', err);
    res.status(500).json({ 
      success: false,
      message: err.message 
    });
  }
});

// UPDATE content
router.put('/', async (req, res) => {
  try {
    const { heroTitle, heroSubtitle, aboutText, headerText, footerText, contactEmail, contactPhone } = req.body;
    
    // Validate email if provided
    if (contactEmail && !/^\S+@\S+\.\S+$/.test(contactEmail)) {
      return res.status(400).json({ 
        success: false,
        message: 'Invalid email format' 
      });
    }

    const updates = {};
    if (heroTitle !== undefined) updates.heroTitle = heroTitle;
    if (heroSubtitle !== undefined) updates.heroSubtitle = heroSubtitle;
    if (aboutText !== undefined) updates.aboutText = aboutText;
    if (headerText !== undefined) updates.headerText = headerText;
    if (footerText !== undefined) updates.footerText = footerText;
    if (contactEmail !== undefined) updates.contactEmail = contactEmail;
    if (contactPhone !== undefined) updates.contactPhone = contactPhone;

    const content = await Content.updateContent(updates);
    
    res.json({
      success: true,
      message: 'Content updated successfully',
      data: content
    });
  } catch (err) {
    console.error('Update content error:', err);
    res.status(500).json({ 
      success: false,
      message: err.message 
    });
  }
});

module.exports = router;



