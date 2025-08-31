// Middleware to check JWT
function verifyToken(req, res, next) {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
  
    if (!token) return res.status(401).json({ message: "Access Denied: No Token" });
  
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (err) return res.status(403).json({ message: "Invalid Token" });
  
      req.user = user;
      next();
    });
  }
  
  // Example protected route
  app.get("/admin/data", verifyToken, (req, res) => {
    res.json({ message: "Welcome Admin! This is protected data." });
  });
  