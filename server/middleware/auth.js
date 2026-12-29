const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Login required" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

const organizationOnly = (req, res, next) => {
  if (req.user.role !== "organization") {
    return res.status(403).json({ message: "Organization access only" });
  }
  next();
};

const donorOnly = (req, res, next) => {
  if (req.user.role !== "donor") {
    return res.status(403).json({ message: "Donor access only" });
  }
  next();
};

const userOrHospital = (req, res, next) => {
  if (req.user.role !== "user" && req.user.role !== "hospital") {
    return res.status(403).json({ message: "User or hospital access only" });
  }
  next();
};
module.exports = { auth, organizationOnly , donorOnly , userOrHospital };
