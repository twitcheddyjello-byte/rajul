const express = require('express');
const router = express.Router();
const { ensureAuthenticated, forwardAuthenticated } = require('../config/auth');
const createDOMPurify = require('dompurify');
const { JSDOM } = require('jsdom');

// Create DOM window and DOMPurify
const { window } = new JSDOM('');
const DOMPurify = createDOMPurify(window);

// Serve CSS file
router.use('/css', express.static('public/css'));

// Welcome Page
router.get('/', forwardAuthenticated, (req, res) => {
    res.render('welcome'); // Render welcome.html from the views directory
});

// Dashboard
router.get('/dashboard', ensureAuthenticated, (req, res) =>
    res.render('dashboard', {
        name: DOMPurify.sanitize(req.user.name) // Sanitize user name before rendering
    }));

module.exports = router;
