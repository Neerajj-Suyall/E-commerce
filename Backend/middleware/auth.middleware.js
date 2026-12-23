import jwt from "jsonwebtoken";

const key = "sdflkjds";

const authLogin = (req, res, next) => {

    try {
        const authToken = req?.cookies?.userauth || req?.headers?.cookie || null;

        console.log("middle authToken = ", authToken);
        console.log("middle authToken codition  = ", !authToken);


        if (!authToken) {
            return res.status(401).json({
                success: false,
                message: "Authorization token missing"
            }).end();
        }


        jwt.verify(authToken, key, (err, payload) => {
            if (err) {
                console.log("JWT Verification Error:", err.message);

                return res.status(401).json({
                    success: false,
                    message: err.name === "TokenExpiredError"
                        ? "Authorization token expired"
                        : "Invalid authorization token"
                });
            }
             if (!payload) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid token payload"
                });
            }

            req.authData = payload
            next();
        });
    } catch (error) {
        console.log("Auth Middleware Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
}

const gernateToken = (payload) => {
    const token = jwt.sign(payload, key, { expiresIn: '200m' });
    return token;
}


export { authLogin, gernateToken };