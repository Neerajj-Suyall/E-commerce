import jwt from "jsonwebtoken";

const key = "sdflkjds";

const authLogin = (req, res, next) => {
    console.log("middle ware cookio = ", req.cookies);
    console.log("middle ware cookio userauth = ", req.cookies.userauth);
    console.log("middle ware = ", req.headers);
    console.log("middle ware auth = ", req.headers.authorization);
    
    // const authToken = req?.cookies?.userauth || req?.headers?.authorization  || null ;
    const authToken = req?.cookie?.userauth || req?.headers?.authorization  || null ;


     if (!authToken || !authToken.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authorization token missing"
        }).end();
    }

    const token = authToken.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }    

    // console.log(req.cookies );
    
    // if(authToken === null){
    //     console.log("null in auth middleware");
        
    //     res.end(); return;
    // }

    jwt.verify(token, key, (err, payload) => {
        if(err !== null){
            res.end(); return;
        }

        req.authData = payload  
        next();
    })
}

const gernateToken = (payload) => {    
    const token = jwt.sign(payload, key , {expiresIn: '200m'});
    return token;
}


export {authLogin, gernateToken};