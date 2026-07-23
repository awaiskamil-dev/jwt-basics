const login = async (req, res) => {
  res.send('Fake Login/Register Route');
};

const dashboard = async (req, res) => {
  const luckyNumber = Math.floor(Math.random() * 100);
  res.send(`Hello Awais, your lucky number is ${luckyNumber}`);
};

module.exports = {
  login,
  dashboard
};