import userModel from "../models/userModel";
import bcryptJSHashed from "../utility/hashPassword.js";

//api ending point for get a single user
export async function getUserController(req,res){
    const userId = req.body.id;

    try {
        const user = await userModel.findById({_id: userId});

        if(!user){
            return res.status(404).send({
                success: false,
                message: 'User not found',
                
            });
        }

        //hide user password to enter into client side 
        user.password = undefined;

        res.status(201).send({
            success: true,
            message: 'user available',
            user
        });
        
    } catch (error) {
        console.log(error);

        res.status(500).send({
            success: false,
            message: 'get user api failed',
            error
        });
        
    }

}

//api ending point for update user
export async function updateUserController(req,res){
    const {userName,phone,address} = req.body;

    try {
        const user = await userModel.findById({_id: req.body.id});

        if(!user){
            return res.status(404).send({
                success: false,
                message: 'User not found',
                error
            });
        }

        //update a field if data is available
        if(userName) {user.userName = userName}
        if(phone) {user.phone = phone}
        if(address) {user.address = address}

        //save() updated user
        await user.save();

        res.status(200).send({
            success: true,
            message: 'User updates successfully',
            user
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'User update api failed',
            error
        });
        
    }
}

//api end point for reset password
export async function resetPasswordController(req,res){
    const {email,newPassword} = req.body;

    try {
        if(!email || !password) {
            return res.status(404).send({
                success: false,
                message: 'email & password is required',
               
            });
        }

        const user = await userModel.findOne({email});
        if(!user){
            return res.status(500).send({
                success: false,
                message: 'user not exixt',
               
            });
        }

        //hash new password through hashing function
        const newHashPass = bcryptJSHashed(newPassword);

        user.password = newHashPass;

        await user.save();

        res.status(200).send({
            success: true,
            message: 'Reset password successfull',
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'reset pasword api failed',
            error
        });
    }
}

//api end point for update password
export async function updatePasswordController(req,res){
    const {oldPassword,newPassword} = req.body;
    try {
        const user = await userModel.findById({_id: req.body.id});
        if(!user){
            return res.status(404).send({
                success: false,
                message: 'user not found',
            });
        }

        if(!oldPassword || !newPassword){
            return res.status(404).send({
                success: false,
                message: 'provide both old& new password',
                
            });
        }

        //compare old password to user password whether it is valid or not valid
        const isPassMatched = await bcrypt.compare(oldPassword,user.password);
        if(!isPassMatched){
            return res.status(500).send({
                success: false,
                message: 'Old password have not matched',
                
            });
        }

        //hash new password 
        const hashNewPassword = bcryptJSHashed(newPassword);

        user.password = hashNewPassword;

        await user.save();

        res.status(200).send({
            success: true,
            message: 'Password updated successfully',
            user
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'update password api failed',
            error
        });
        
    }
}

//api endpoint for delete user account
export async function deleteUserController(req,res){
    const userId = req.params.id;
    try {
        if(!userId){
            return res.status(404).send({
                success: false,
                message: 'Userid not found',
                
            });
        }

        //delete user operation
        await userModel.findByIdAndDelete(userId);

        res.status(200).send({
            success: true,
            message: 'User deleted successfully',
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'User deletion api failed',
            error
        });
    }
}