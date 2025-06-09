import userModel from "../models/userModel";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//api handling for user registeration
export async function registerUser(req,res){

    try {
        const {userName,email,password,phone,address} = req.body;

        if(!userName || !email || !password || !phone || !address){
            res.status(500).send({
                success: false,
                message: 'Please fill up all the fields',
        
            });

            return;
        }

        const isUserExist = await userModel.findOne({email});
        if(isUserExist){
            res.status(500).send({
                success: false,
                message: 'User already esists',
                
            });

            return;
        }

        //hash password before store
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await userModel.create({
            userName,email,password: hashedPassword,phone,address
        });

        res.status(201).send({
            success: true,
            message: 'User registertration successfull',
            newUser
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'User registertration failed',
            error
        });
        
    }

}

//api handling for login user
export async function loginUser(req,res){
    try {
        const {email,password} = req.body;

        if(!email || !password){
            return res.status(500).send({
                success: false,
                message: 'Exact email and password is required',
            });
        }

        const user = await userModel.findOne({email: email});

        if(!user){
            return res.status(404).send({
                success: false,
                message: 'User not exist, please register'
            });
        }

        //check user passowrd through bcrypt
        const isMatched = await bcrypt.compare(password, user.password);
        if(!isMatched){
              return  res.status(500).send({
                success: false,
                message: 'Password incorrect'
            });
        }

        //generate token
        const token =  jwt.sign({id: user._id},process.env.JWT_SECRET,{
            expiresIn: "24hr"
        });

        //don't send the user password to client side 
        user.password = undefined;

        res.status(200).send({
            success: true,
            message: 'User logged in successfully',
            user,
            token
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'User login failed',
            error
        });
        
    }
}