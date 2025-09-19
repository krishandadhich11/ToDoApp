import type { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";
import personModel from "./personModel.ts";


const createList = async (req: Request, res:Response, next:NextFunction) => {

      const { Sno, task, status} = req.body;

      if(!Sno || !task || !status){
            const error = createHttpError(400, "All fields are required");
            return next(error);
      }
      try {
    // Save to MongoDB
    const newItem = new personModel({ Sno, task, status });
    await newItem.save();

    res.status(201).json({ message: "List item created", newItem });
  } catch (err) {
    next(createHttpError(500, "Error while saving item to the database"));
  }
}
const getAllLists = async (req: Request, res: Response, next: NextFunction) => {
      try{
            const list = await personModel.find();
      res.json({list});
      }catch(err){
            next(createHttpError(500,"Error while fetching details"));

      }
}
      const getListById = async (req: Request, res: Response, next: NextFunction) => {
         
            const { Sno } = req.params;
            try{
                  const todoItem = await personModel.findOne({Sno});

                  if(!todoItem){
                        return next(createHttpError(404, "cannot find the list item"));


                  }

                  res.json({todoItem});

            }catch(error){
                  next(createHttpError(500, "error fetching to-do item"));
            }


      
      
} 

const updateList = async (req: Request, res: Response, next: NextFunction) => {
     const {task, status} = req.body;
     const {Sno} = req.params


try{
const updatedList = await personModel.findOneAndUpdate(
{
      Sno
},
{
      task: task,
      status: status,
},
{
      new: true
});
if (!updatedList) {
      return next(createHttpError(404, "Item not found"));
    }

    res.json({ message: "Item updated successfully", updateList });
  } catch (error) {
    return next(createHttpError(500, "Error while updating item"));
  }
};

   const deleteList = async (req: Request, res: Response, next: NextFunction) => {
    
     const {Sno} = req.params


try{
const deletedList = await personModel.findOneAndDelete(
{
      Sno
},
)
if(!deleteList) {
      return next(createHttpError(404, "Item not found"));
    }

    res.json({ message: "Item deleted successfully", deletedList });
  } catch(error) {
    return next(createHttpError(500, "Error while deleting item"));
  }
}

export {createList, getAllLists, getListById, updateList, deleteList };