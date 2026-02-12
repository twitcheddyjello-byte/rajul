const createDOMPurify = require('dompurify');
const { JSDOM } = require('jsdom');

// Create DOMPurify instance
const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

// Middleware function to sanitize request parameters
const sanitizeParams = (req, res, next) => {
    if (req.body) {
        for (let key in req.body) {
            req.body[key] = DOMPurify.sanitize(req.body[key]);
        }
    }
    next();
};

module.exports = {
    sanitizeParams
};
