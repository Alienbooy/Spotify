const axios = require('axios');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

module.exports = {
  async getArtistas() {
    const res = await axios.get(`${BASE_URL}/api/artistas`);
    return res.data;
  },
  async getArtista(id) {
    const res = await axios.get(`${BASE_URL}/api/artistas/${id}`);
    return res.data;
  },
  async getAlbumesDeArtista(id) {
    const res = await axios.get(`${BASE_URL}/api/artistas/${id}/albumes`);
    return res.data;
  },
  async deleteArtista(id) {
    const res = await axios.delete(`${BASE_URL}/api/artistas/${id}`);
    return res.data;
  },
  async updateArtista(id, data, headers = {}) {
    const res = await axios.put(`${BASE_URL}/api/artistas/${id}`, data, { headers });
    return res.data;
  }
};
