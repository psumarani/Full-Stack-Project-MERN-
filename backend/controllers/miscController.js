export const home = (req, res) => res.json({ success: true, message: 'Welcome to Node Express.js' });
export const loginNotImplemented = (req, res) => res.status(501).json({ success: false, message: 'Login not implemented' });
export const enquiry = (req, res) => res.json({ success: true, query: req.query });
