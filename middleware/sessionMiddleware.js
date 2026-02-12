// sessionMiddleware.js

const sessionMiddleware = (req, res, next) => {
    if (req.session) {
        req.session.lastActive = Date.now(); // Update lastActive timestamp
    }
    next();
};

const checkSessionExpiration = (req, res, next) => {
    if (req.session && req.session.lastActive) {
        const now = Date.now();
        const sessionExpirationTime = req.session.lastActive + (30 * 60 * 1000); // 30 minutes
        if (now > sessionExpirationTime) {
            // Session has expired, destroy it
            req.session.destroy((err) => {
                if (err) {
                    console.error('Error destroying session:', err);
                }
            });
        }
    }
    next();
};

const logoutInactiveUsers = (req, res, next) => {
    if (!req.isAuthenticated()) {
        // User is not logged in, no need to check for inactivity
        return next();
    }
    if (req.session && req.session.lastActive) {
        const now = Date.now();
        const sessionExpirationTime = req.session.lastActive + (30 * 60 * 1000); // 30 minutes
        if (now > sessionExpirationTime) {
            // Session has expired, logout the user
            req.logout(); // Assuming you're using Passport for authentication
            req.flash('error_msg', 'Session expired due to inactivity');
        }
    }
    next();
};

module.exports = {
    sessionMiddleware,
    checkSessionExpiration,
    logoutInactiveUsers
};

