import jwt from "jsonwebtoken";

const key = "sdflkjds";

const authLogin = (req, res, next) => {
    // console.log("middle ware cookio = ", req.cookies);
    // console.log("middle ware cookio userauth = ", req.cookies.userauth);
    // console.log("middle ware = ", req.headers);
    // console.log("middle ware auth = ", req.headers.cookie);
    
    // const authToken = req?.cookies?.userauth || req?.headers?.authorization  || null ;
    const authToken = req?.cookies?.userauth || req?.headers?.cookie  || null ;

    console.log("middle authToken = ", authToken);
    

     if (!authToken ) {
        return res.status(401).json({
            success: false,
            message: "Authorization token missing"
        }).end();
    }

   
    jwt.verify(authToken, key, (err, payload) => {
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