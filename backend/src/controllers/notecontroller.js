const Note = require('../models/note');

const createNote = async(req,res) => {
    try{
        const {title,content,category,isPinned} =req.body;
        
        const note = await Note.create(
            {
                title,
                content,
                category,
                isPinned
            });
            res.status(201).json({
                success:true,
                message:'note cretated successfully',
                data:note
            });

    }catch (error){
        res.status(400).json({
            success:false,
            message:error.message
        });
    }
    

};

const getAllNotes =async (req,res) => {
    try{
        const notes = await Note.find().sort({updatedAt: -1});

        res.status(200).json({
            success:true,
            count: notes.length,
            data: notes
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }

};

//get single note bt id

const getNoteByid =async (req,res) => {
    try{
        const note = await Note.findById(req.params.id);
        if (!note){
            return res.status(400).json({
                success:false,
                message:'note not found'
            });
        }
        res.status(200).json({
            success:true,
            data:note
        });
    }catch (error){
        res.status(400).json({
            success:false,
            message: error.message
        })
    }
};

//update a note

const updateNote = async(req,res) => {
    try{
        const{title,content,category,isPinned} =req.body;

        const updateData ={};

        if (title !== undefined) updateData.title =title;
        if (content!==undefined) updateData.content =content;
        if (category !== undefined) updateData.category = category;
        if (isPinned !== undefined) updateData.isPinned = isPinned;

        const note =await Note.findByIdAndUpdate(
            req.params.id,
            updateData,{
                new:true,
                runValidator:true
            }
        );

        if (!note){
            return res.status(404).json({
                success:false,
                message:'note not found'
            });
        }

        res.status(200).json({
            success:true,
            message:'note updated succesfully',
            data:note
        });

    }catch(error){
        res.status(400).json({
            success:false,
            message:error.message
        });
    }
};

//delete

const deleteNote =async(req,res) =>{
    try{
        const note = await Note.findByIdAndDelete(req.params.id);
        if(!note){
            return res.status(404).json({
                success:false,
                message:'Note not found'
            });
        }
        res.status(200).json({
            success:true,
            message: 'note deleted successfuly'
        });
    }catch(error){
        res.status(400).json({
            success:false,
            message:error.message
        });
    }

};

//exports all controller function

module.exports ={
    createNote,
    getAllNotes,
    getNoteByid,
    updateNote,
    deleteNote
};


