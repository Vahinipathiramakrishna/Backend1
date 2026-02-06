module.exports = (requiredRole) => {
  return (req, res, next) => {
    console.log("ROLE FROM TOKEN:", req.userRole);
    console.log("REQUIRED ROLE:", requiredRole);

    if (req.userRole !== requiredRole) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};
