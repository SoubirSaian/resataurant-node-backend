import restaurantModel from "../models/reataurantModel";

//create restaurant api
export async function createRestaurantController(req,res){
    const {title, imageUrl, foods,time,pickup,delivery,isOpen,logoUrl,rating,ratingCount,code,coords} = req.body;

    try {
        if(!title || !coords){
            return res.status(404).send({
                success: false,
                message: 'Provide title and address',

            });
        }

        //create new restaurant object
        //const newRestaurant = await restaurantModel.create({-,-,-,-,-});
        const newRestaurant = new restaurantModel({title, imageUrl, foods,time,pickup,delivery,isOpen,logoUrl,rating,ratingCount,code,coords});

        await newRestaurant.save();

        //return message
        res.status(201).send({
            success: true,
            message: "created new restaurant successfully",
            
        });

    } catch (error) {
        console.log(error);
         res.status(500).send({
            success: false,
            message: "Error In Create Resturant api",
            error,
        });
    }
}

//get all restaurant api
export async function getRestaurantController(req,res){
    try {
        const allRestaurant = await restaurantModel.find({});
        if(!allRestaurant){
            return res.status(404).send({
                success: false,
                message: "no restaurant data available"
            });
        }

        res.status(200).send({
            success: true,
            message: "successfully got all restaurant data",
            allrestaurant
        });
        
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error in get all restaurant api",
            error,
        });
    }
}

//delete restaurant api
export async function getRestaurantById(req,res){
    const restId = req.params.id;

    try {
        const restaurant = await restaurantModel.findById(restId);
        if(!restaurant){
            res.status(404).send({
                success: false,
                message: "failed to get this restaurant details",
            
            });
        }

        res.status(200).send({
            success: true,
            message: "successfully got single restaurant details",
            restaurant
        });

    } catch (error) {
        console.log(error);      
        res.status(500).send({
            success: false,
            message: "Error in get single restaurant api",
            error,
        });
    }
}

//delete restaurant api
export async function deleteRestaurantById(req,res){
    const resId = req.params.id;
    if(!resId){
        res.status(404).send({
            success: false,
            message: "restaurant id not available",
           
        });
    }

    try {
        await restaurantModel.findByIdAndDelete(resId);

        res.status(200).send({
            success: true,
            message: "Restaurant deleted successfully",
           
        });
        
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error In delete Resturant api",
            error,
        });
    }
}
