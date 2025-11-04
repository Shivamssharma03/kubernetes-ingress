// backend/middleware/roleMiddleware.js
 const requireRole = (roles = []) => (req, res, next) => {
  const r = (req.user?.role || "").toLowerCase();
  const allowed = roles.map((x) => x.toLowerCase());
  if (!allowed.includes(r)) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
};

export default requireRole