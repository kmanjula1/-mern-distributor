const agents = [];

exports.addAgent = (req, res) => {
  const { name, email, mobile, password } = req.body;
  if (!name || !email || !mobile || !password) {
    return res.status(400).json({ message: 'All fields required' });
  }
  const agent = { id: agents.length + 1, name, email, mobile };
  agents.push(agent);
  res.json({ message: 'Agent added successfully', agent });
};

exports.getAgents = (req, res) => {
  res.json(agents);
};