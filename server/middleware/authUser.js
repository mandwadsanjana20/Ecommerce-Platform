import jwt from 'jsonwebtoken';

const authUser = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ success: false, message: 'Not Authorized' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ DO NOT TOUCH req.body
    req.userId = decoded.id;

    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

export default authUser;
