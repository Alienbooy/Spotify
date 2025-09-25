const axios = require('axios');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

module.exports = {
  async getGeneros() {
    const res = await axios.get(`${BASE_URL}/api/generos`);
    return res.data;
  },
  async getArtistasPorGenero(id) {
    const res = await axios.get(`${BASE_URL}/api/generos/${id}/artistas`);
    return res.data;
  },
  async createGenero(data) {
    const res = await axios.post(`${BASE_URL}/api/generos`, data);
    return res.data;
  },
  async deleteGenero(id) {
    const res = await axios.delete(`${BASE_URL}/api/generos/${id}`);
    return res.data;
  },
  async updateGenero(id, data) {
    const res = await axios.put(`${BASE_URL}/api/generos/${id}`, data);
    return res.data;
  }
};
