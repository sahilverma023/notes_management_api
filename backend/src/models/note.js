const mongoose =require('mongoose');

const noteSchema =new mongoose.Schema(
    {
        title:{
            type: String,
            required:[true,'note title is requied'],
            trim:true,
            maxlength: [100,'title cannot extend 100 character']
        },
        content:{
            type:String,
            required:[true,'note content is required'],
            trim: true,
        },
        category:{
            type:String,
            enum:['work','personal','study','ideas'],
            default: 'personal'
        },
        isPinned:{
            type:Boolean,
            default:false
        }
    },
    {
        timestamps: true
    }
);

const Note = mongoose.model('note',noteSchema);
module.exports= Note;
