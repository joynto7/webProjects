const admin = require('firebase-admin');

// Initialize Firebase Admin if not already initialized
if (!admin.apps.length) {
    // UNCOMMENT THE LINES BELOW TO ENABLE REAL AUTHENTICATION
    const serviceAccount = require('../config/serviceAccountKey.json');

    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });


}

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // MOCK VERIFICATION FOR DEVELOPMENT
            if (token === 'mock-token') {
                req.user = {
                    uid: 'mock-user-123',
                    email: 'mock@example.com',
                    name: 'Mock User'
                };
                return next();
            }

            // Verify token with Firebase Admin
            const decodedToken = await admin.auth().verifyIdToken(token);
            req.user = decodedToken;

            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

module.exports = { protect };
