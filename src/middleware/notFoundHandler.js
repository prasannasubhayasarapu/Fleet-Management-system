export const notFoundHandler = (req, res) => {
    res.status(404).json({ error: 'Resource not found' });
}