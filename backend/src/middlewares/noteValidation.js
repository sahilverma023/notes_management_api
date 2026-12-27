const {body, param} =require('express-validator');

//validation for creating note

const createNoteValidation =[
    body('title')
    .exists().withMessage('title is required')
    .bail()
    .isString().withMessage('title must be string')
    .bail()
    .trim()
    .notEmpty().withMessage('title cannot be empty')
    .bail()
    .isLength({max:100}).withMessage('title cannot exceed 100 character'),

    body('content')
    .exists().withMessage('content is required')
    .bail()
    .isString().withMessage('content must be string')
    .bail()
    .trim()
    .notEmpty().withMessage('content cannot be empty'),

    body('category')
    .optional()
    .isIn(['work','personal','study', 'Ideas'])
    .withMessage('Invalid category'),

    body('isPinned')
    .optional()
    .custom(value => typeof value === 'boolean')
    .withMessage('isPinned must be true or false')
];

// validation for updating notes

const updateNotesValidation = [
    param('id')
     .isMongoId()
     .withMessage('invalid note id'),

    body('title')
        .optional()
        .isString().withMessage('Title must be a string')
        .bail()
        .trim()
        .notEmpty().withMessage('Title cannot be empty')
        .bail()
        .isLength({ max: 100 })
        .withMessage('Title cannot exceed 100 characters'),

    body('content')
        .optional()
        .isString().withMessage('Content must be a string')
        .bail()
        .trim()
        .notEmpty().withMessage('Content cannot be empty'),

    body('category')
        .optional()
        .isIn(['Work', 'Personal', 'study', 'Ideas'])
        .withMessage('Invalid category'),

    body('isPinned')
        .optional()
        .custom(value => typeof value === 'boolean')
        .withMessage('isPinned must be true or false') 

];

//validation for id in get and delete request

const noteIdValidation =[
    param('id')
    .isMongoId()
    .withMessage('invalid note id')

];


module.exports = {
    createNoteValidation,
    updateNotesValidation,
    noteIdValidation
};