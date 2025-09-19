import express from 'express';
import { createList, deleteList, getAllLists, getListById, updateList } from './personController.ts';

const personRouter = express.Router()


personRouter.post('/create', createList); 
personRouter.get('/getlist', getAllLists);
personRouter.get('/getsingleitem/:Sno', getListById);
personRouter.patch('/update/:Sno', updateList); 
personRouter.delete('/delete/:Sno', deleteList);


export default personRouter;