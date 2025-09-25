const axios = require('axios');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

module.exports = {
  async searchGlobal(q) {
    const res = await axios.get(`${BASE_URL}/api/search?q=${encodeURIComponent(q)}`);
    return res.data;
  }
};
