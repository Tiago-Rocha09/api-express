
import jwt from 'jsonwebtoken';

const JWT_KEY = process.env.AUTH_JWT_KEY

function createToken(userId, root) {
    return jwt.sign({
        exp: Math.floor(Date.now() / 1000) + 600000000,
        userId: userId,
    }, JWT_KEY)
}

function checkToken(token) {
    var decoded = jwt.verify(token, JWT_KEY);
    return {
        userId: decoded.userId,
    }
}

export {
    createToken,
    checkToken
}