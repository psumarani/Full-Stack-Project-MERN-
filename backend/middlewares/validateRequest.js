export default function validateRequest(schema, property = 'body') {
    return (req, res, next) => {
        const data = req[property] || {};
        const { error, value } = schema.validate(data, { abortEarly: false, allowUnknown: false });
        if (error) {
            const errors = error.details.map((d) => d.message);
            return res.status(400).json({ success: false, errors });
        }
        // attach validated value
        req.validated = value;
        return next();
    };
}
