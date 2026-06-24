const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Basic ")) {
    return res.status(401).json({
      message: "Authorization Required",
    });
  }

  const encoded = authHeader.split(" ")[1];

  const decoded = Buffer.from(encoded, "base64").toString();

  const [username, password] = decoded.split(":");

  if (
    username === process.env.AUTH_USERNAME &&
    password === process.env.AUTH_PASSWORD
  ) {
    next();
  } else {
    res.status(401).json({
      message: "Invalid Credentials",
    });
  }
};

module.exports = auth;