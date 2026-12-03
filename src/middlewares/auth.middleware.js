function cekToken(req, res, next) {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: "Belum login!" });
  }
  next();
}

module.exports = { cekToken };
