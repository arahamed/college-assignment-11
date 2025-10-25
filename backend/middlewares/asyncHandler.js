

const asyncHandler = fu => (req, res, next) => {
    Promise.resolve(fu(req, res, next)).catch((err) => {
        console.error(err);
        res.status(res.statusCode || 500).json({ message: err.message });
        
    });
}

export default asyncHandler;