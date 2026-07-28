import jwt from "jsonwebtoken";

function authMiddleWare(req, res, next){

    try{
        const authHeader = req.headers.authorization;

        if(!authHeader){
            return res.status(401).json({
                message: "No Token"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();
    } catch(error){
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
}

export function optionalMiddleWare(req, res, next){

    try{
        const authHeader = req.headers.authorization;

        if(!authHeader){
            return next();
        }

        const token = authHeader.split(" ")[1];
        
        const decoded = 
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );
        req.user = decoded;
        next();

    } catch(error){
        
        next();
    }
}

export function adminMidleWare(req, res, next){

    console.log(req.user);
    console.log(req.user.role);
    console.log(req.user.role === "admin");
    console.log(JSON.stringify(req.user.role));

    if(req.user.role !== "admin"){
        return res.status(403).json({
            message: "Access Denied"
        });
    }

    next();

    
}

export default authMiddleWare;