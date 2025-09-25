const axios = require('axios');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

module.exports = {
  async getAlbumes() {
    const res = await axios.get(`${BASE_URL}/api/albumes`);
    return res.data;
  },
  async getAlbum(id) {
    const res = await axios.get(`${BASE_URL}/api/albumes/${id}`);
    return res.data;
  },
  async getCancionesDeAlbum(id) {
    const res = await axios.get(`${BASE_URL}/api/albumes/${id}/canciones`);
    return res.data;
  },
  async deleteAlbum(id) {
    const res = await axios.delete(`${BASE_URL}/api/albumes/${id}`);
    return res.data;
  },
  async updateAlbum(id, data, headers = {}) {
    const res = await axios.put(`${BASE_URL}/api/albumes/${id}`, data, { headers });
    return res.data;
  }
};
