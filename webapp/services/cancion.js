const axios = require('axios');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

module.exports = {
  async getCanciones() {
    const res = await axios.get(`${BASE_URL}/api/canciones`);
    return res.data;
  },
  async getCancion(id) {
    const res = await axios.get(`${BASE_URL}/api/canciones/${id}`);
    return res.data;
  },
  async deleteCancion(id) {
    const res = await axios.delete(`${BASE_URL}/api/canciones/${id}`);
    return res.data;
  },
  async updateCancion(id, data, headers = {}) {
    const res = await axios.put(`${BASE_URL}/api/canciones/${id}`, data, { headers });
    return res.data;
  }
};
