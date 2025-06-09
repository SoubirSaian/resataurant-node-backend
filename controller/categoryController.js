import categoryModel from "../../nodejs-resturant-food-app-main/models/categoryModel";



//create category api
export async function createCategoryApi(req,res){
    const {title,imgUrl} = req.body;
    if(!title || !imgUrl){
        return res.status(404).send({
            success: false,
            message: "Provide title & imgurl",
           
        });
    }

    try {
        const newCategory = new categoryModel({title,imgUrl});
        await newCategory.save();

        res.status(200).send({
            success: true,
            message: "category created successfully",
            newCategory
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Create category api",
            error,
        });
    }
}
//get all category api
export async function getAllCategoryApi(req,res){
    try {
        const allCategory = await categoryModel.find({});
        if(!allCategory){
            return res.status(500).send({
                success: false,
                message: "failed to get all categories",
                
            });
        }

        res.status(200).send({
            success: true,
            message: "got all categories",
            totalCount: allCategory.length,
            allCategory
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In get all category api",
            error,
        });
    }
}
//update category api
export async function updateCategoryApi(req,res){
    const {cateId} = req.params;
    if(!cateId){
        return res.status(404).send({
            success: false,
            message: "category id not available",
            
        });
    }

    const {title,imgUrl} = req.body;
    if(!title || !imgUrl){
        return res.status(404).send({
            success: false,
            message: "title and category is needed to be updated",
            
        });
    }

    try {
        const updatedCategory = await categoryModel.findByIdAndUpdate(
            cateId,{title,imgUrl},{new: true}
        );

        if(!updatedCategory){
            return res.status(500).send({
                success: false,
                message: "failed to update category",
                
            });
        }

        res.status(200).send({
            success: true,
            message: "Successfully updated category",
            updatedCategory
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In update category api",
            error,
        });
        
    }
}
//delete category api
export async function deleteCategoryApi(req,res){
    const {categoryId} = req.params;
    if(!categoryId){
        return res.status(404).send({
            success: false,
            message: "category id not available",
            
        });
    }

    try {
        await categoryModel.findByIdAndDelete(categoryId);

        res.status(200).send({
            success: true,
            message: "category deleted successfull",
           
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In delete category api",
            error,
        });
    }
}