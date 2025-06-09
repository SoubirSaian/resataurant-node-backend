import userModel from "../models/userModel";


//admin middleware
export default async function adminAuthorization(req,res,next){
    try {
        const user = await userModel.findById(req.body.id);
        if(user.usertype !== 'admin'){
            return res.status(501).send({
                success: false,
                message: "only admin access allowed",
                
            });
        } else {
            next();
        }
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in admin middleware",
            error,
        });
        
    }
}