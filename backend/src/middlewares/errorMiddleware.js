const errorMiddleware= (err,req,res,next) =>{
    let statusCode = err.statusCode || 500;
    let message =err.message || 'internal server error';

    // moongoose validation error
    if (err.name === 'ValidationError'){
        statusCode = 400;
        message = 'database validaation failed';
    }

    // invalid mongodb object id

    if (err.name ==='castError'){
        statusCode =400;
        message ='invalid resourse id';
    }

    res.status(statusCode).json({
        success: false,
        message:err.message || 'internal server error',
        ...(err.message && {errors: err.details})
    });
};


module.exports = errorMiddleware;