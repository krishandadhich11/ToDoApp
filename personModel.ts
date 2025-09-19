import mongoose from 'mongoose'
import type { List } from './personTypes.ts';

const listSchema = new mongoose.Schema<List>({

    Sno: {
        type: String,
        required: true,
        unique: true,

    },

    task: {
        type: String,
        required: true,
        unique: true,
    },

    status: {
        type: String,
        required: true,

    },

},
{ timestamps: true}
 );


 export default mongoose.model<List>("List", listSchema)