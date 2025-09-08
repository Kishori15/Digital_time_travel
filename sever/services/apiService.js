const axios = require("axios");

async function fetchWikipedia(year) {
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${year}`;
  const res = await axios.get(url);
  return res.data.extract;
}

async function fetchMusicBrainz(year) {
  const url = `https://musicbrainz.org/ws/2/release-group/?query=date:${year}&fmt=json`;
  const res = await axios.get(url);
  return res.data["release-groups"]?.slice(0, 5);
}

async function fetchArchiveMedia(year) {
  const url = `https://archive.org/advancedsearch.php?q=${year}&fl[]=title&rows=5&page=1&output=json`;
  const res = await axios.get(url);
  return res.data.response.docs;
}

module.exports = { fetchWikipedia, fetchMusicBrainz, fetchArchiveMedia };