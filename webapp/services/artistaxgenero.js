const axios = require('axios');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

module.exports = {
  async getRelaciones() {
    const res = await axios.get(`${BASE_URL}/api/artistaxgenero`);
    return res.data;
  },
  async getRelacion(id) {
    const res = await axios.get(`${BASE_URL}/api/artistaxgenero/${id}`);
    return res.data;
  },
  async createRelacion(data) {
    const res = await axios.post(`${BASE_URL}/api/artistaxgenero`, data);
    return res.data;
  },
  async deleteRelacion(id) {
    const res = await axios.delete(`${BASE_URL}/api/artistaxgenero/${id}`);
    return res.data;
  },
  async updateRelacion(id, data) {
    const res = await axios.put(`${BASE_URL}/api/artistaxgenero/${id}` , data);
    return res.data;
  }
};
