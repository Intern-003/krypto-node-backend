export function validateGlideHeaders(req, res, next) {
  const apiKey = req.headers["authorization"];
  const projectId = req.headers["x-glide-project-id"];

  if (!apiKey || !projectId) {
    return res.status(401).json({ error: "Unauthorized. Missing headers." });
  }

  // Optional: add additional validation
  next();
}
