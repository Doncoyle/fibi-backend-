// This protects routes so only "authorized" users can access them
const protect = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({ message: "Not authorized, no token provided" });
    }
    
    // In the future, we will verify the real JWT token here
    next();
};

module.exports = { protect };