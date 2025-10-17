exports.uploadCSV = (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  res.json({ message: 'CSV uploaded successfully', file: req.file.filename });
};