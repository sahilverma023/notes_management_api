const Note = require('../models/note');
const AppError = require('../utils/AppError.js');
const asyncHandler =require('../utils/asyncHandler');

// create note

const createNote = asyncHandler(async(req,res) => {
    
    const note = await note.create(req.body);
    res.status(201).json({
                success:true,
                message:'note cretated successfully',
                data:note
            });
});

const getAllNotes = asyncHandler (async (req,res) => {
    
        const notes = await Note.find().sort({updatedAt: -1});

        res.status(200).json({
            success:true,
            count: notes.length,
            data: notes
        });

});

//get single note bt id

const getNoteById = asyncHandler(async (req, res) => {
    const note = await Note.findById(req.params.id);

    if (!note) {
        throw new AppError('Note not found', 404);
    }

    res.status(200).json({
        success: true,
        data: note
    });
});

//update a note

const updateNote =  asyncHandler(async(req,res) => {
    const allowedFields =[
        'title',
        'content',
        'category',
        'isPinned'
    ];
    const updateData = {};

    allowedFields.forEach((field) => {
        if (req.body[field] !== undefined){
            updateData[field]= req.body[field];
        }
    });

    const note = await Note.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
            new:true,
            runValidator : true
        }
    );

    if (!note){
        throw new AppError('note not found',404);
    }

    res.status(200).json({
        success:true,
        message:'note updated successfully',
        data:note
    });
});
  

//delete

const deleteNote = asyncHandler(async (req, res) => {
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
        throw new AppError('Note not found', 404);
    }

    res.status(200).json({
        success: true,
        message: 'Note deleted successfully'
    });
});

//exports all controller function

module.exports ={
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
};


