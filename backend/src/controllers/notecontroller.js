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
    //extract query parameter
    const {
        search,
        category,
        pinned,
        sort= 'latest',
        page =1,
        limit=20
    }= req.query;

    //validate pagination
    const pageNumber =Number(page);
    const limitNumber = Number(limit);

    if(
        !Number.isInteger(pageNumber)||
        !Number.isInteger(limitNumber) ||
        pageNumber <1 ||
        limitNumber<1 ||
        limitNumber>100
    ){
        throw new AppError(
            'page must be positive or limit numbeer between 100',
            400
        );
    }
    //built mongo db filter
    const filter ={};

    //search title and content
    if(search && search.trim()){
        const safeSearch = search.trim().replace(
            /[.*+?^${}()|[\]\\]/g,
            '\\$&'
        );

        filter.$or =[
            {title: {$regex:safeSearch,$options :'i'}},
            {content:{$regex:safeSearch,$options:'i'}}
        ];
    }
    // filter by category
    if (category){
        if (!['Work', 'Personal', 'Study', 'Ideas'].includes(category)){
            throw new AppError('invalid category',400);
        }
        filter.category = category;
    }

    // filter pinned notes
    if(pinned !== undefined){
        if (pinned !=='true' && pinned !== 'false'){
            throw new AppError('Pinned must be true or false', 400);
        }
        filter.isPinned = pinned === 'true'
    }

    // configure sorting
       const sortOptions = {
        latest: { updatedAt: -1 },
        oldest: { createdAt: 1 },
        alphabetical: { title: 1 }
    };

    if (!sortOptions[sort]) {
        throw new AppError('Invalid sort option', 400);
    }
// calculate pagination
const skip =(pageNumber -1)*limitNumber;

//fetch notes amd total count

const[notes,totalNotes] =await Promise.all([
    Note.find(filter)
    .sort(sortOptions[sort])
    .skip(skip)
    .limit(limitNumber),

    Note.countDocuments(filter)
]);

//send response


        res.status(200).json({
            success:true,
            count: notes.length,
            totalNotes,
            currentPage: pageNumber,
            totalPages: Math.ceil(totalNotes / limitNumber),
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


