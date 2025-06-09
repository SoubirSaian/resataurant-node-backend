import foodModel from "../models/foodModel";
import OrderModel from "../models/ordermodel";



//create food api
export async function createFoodApi(req,res){
    const {title, description, price, imageUrl, foodTags, catgeory, code, isAvailabe, restaurant,rating } = req.body;

    if(!title || !description || !price || !restaurant){
        return  res.status(404).send({
            success: false,
            message: "Please fill up all fields",
            
        });
    }

    try {
        const newFood = new foodModel({title, description, price, imageUrl, foodTags, catgeory, code, isAvailabe, restaurant,rating});

        await newFood.save();

        res.status(200).send({
            success: true,
            message: "New food created successfully",
            newFood
        });
        
    } catch (error) {
        console.log(error);
         res.status(500).send({
            success: false,
            message: "Error in create food api",
            error,
        });
    }
}
//get all food api
export async function getAllFoodApi(req,res){
    try {
        const foods = await foodModel.find({});

        if(!foods){
            return res.status(500).send({
                success: false,
                message: "failed to get all food item",
                
            });
        }

        res.status(200).send({
            success: true,
            message: "all food available",
            count: foods.length,
            foods
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in get all food api",
            error,
        });
    }
}
//create food api
export async function getSingleFoodApi(req,res){
    const {foodId} = req.params;

    try {
        const food = await foodModel.findById(foodId);
        if(!food){
            return res.status(404).send({
                success: false,
                message: "failed to get food item",
                
            });
        }

        res.status(200).send({
            success: true,
            message: "successfully got food",
            food
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in get single food api",
            error,
        });
    }
}
//get food by restaurant api
export async function getFoodByRestaurantApi(req,res){
    const restaurantId = req.params.id;
    if(!restaurantId){
        return res.status(404).send({
            success: false,
            message: "Failed to restaurant id",
            
        });
    }

    try {
        //filter food by resataurant id
        const food = await foodModel.find({Restaurant: restaurantId});

        if(!food){
            return res.status(500).send({
                success: false,
                message: "failed to get food by restaurant",
                
            });
        }

        res.status(200).send({
            success: true,
            message: "successfully got food by restaurant",
            food
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in get food by restaurant api",
            error,
        });
    }
}
//update food api
export async function updateFoodApi(req,res){
   const {title, description, price, imageUrl, foodTags, catgeory, code, isAvailabe, restaurant,rating } = req.body;
   const fooId = req.params.id;

   try {
    const updatedFood = await foodModel.findByIdAndUpdate(
        fooId, {title, description, price, imageUrl, foodTags, catgeory, code, isAvailabe, restaurant,rating}, {new: true}
    );

    if(!updatedFood){
        return res.status(500).send({
            success: false,
            message: "failed to update food",
            
        });
    }

    res.status(200).send({
        success: true,
        message: "successfully updated food",
        updatedFood,
      });
    
   } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in update food api",
            error,
        });
   }

}
//create food api
export async function deleteFoodApi(req,res){
    const foodId = req.params.id;

    try {
        const deletedFood = await foodModel.findByIdAndDelete(foodId);
        if(!deletedFood){
            return res.status(500).send({
                success: false,
                message: "failed to delete a food item",
                
            });
        }

        res.status(500).send({
            success: true,
            message: "food deletion successfully",
            deletedFood,
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in delete food api",
            error,
        });
    }
}
//place order api
export async function placeOrderApi(req,res){
    const { cart } = req.body;
    if(!cart){
        return res.status(404).send({
            success: false,
            message: "please provide cart",
            
        });
    }
    try {
        //extract total amount of cart price
        let total = 0;
        cart.map((product) => total += product.price);

        const newOrder = new OrderModel({
            foods: cart,
            payment: total,
            buyer: req.body.id
        });

        await newOrder.save();
        if(!newOrder){
            return res.status(500).send({
                success: false,
                message: "failed to create new order",
                
            });
        }
        
        res.status(200).send({
            success: true,
            message: "new order placed successfully",
            newOrder
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in place order api",
            error,
        });
    }
}
//create food api
export async function orderStatusApi(req,res){
    const orderId = req.params.id;
    const { status } = req.body;
    if(!orderId){
        res.status(404).send({
            success: false,
            message: "provide valid order id",
           
        });
    }

    try {
        const updatedOrder = await OrderModel.findByIdAndUpdate(
            orderId, {status: status}, { new : true }
        );

        res.status(200).send({
            success: true,
            message: "Order updation successful",
           updatedOrder,
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in order status api",
            error,
        });
    }
}
