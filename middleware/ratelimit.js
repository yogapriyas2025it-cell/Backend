const { rateLimit } = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 9,
    message: "Too many requests. Try again later."
});

module.exports = limiter;