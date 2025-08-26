 function authMiddleware(req, res, next) {
  try {
      const token = req.headers["authorization"];
      if (!token) return res.status(403).json({ message: "No token provided" });

      jwt.verify(token, "SECRET_KEY", (err, decoded) => {
         if (err) return res.status(401).json({ message: "Invalid token" });

         req.user = decoded; // Save user data to request
         next();
     });
  } catch (error) {
    res.json({message: error.message})
  }
}

export default authMiddleware;