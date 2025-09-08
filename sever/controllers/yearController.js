const { fetchWikipedia, fetchMusicBrainz, fetchArchiveMedia } = require("../services/apiService");

const getYearData = async (req, res) => {
  const year = req.params.year;
  try {
    const wiki = await fetchWikipedia(year);
    const music = await fetchMusicBrainz(year);
    const media = await fetchArchiveMedia(year);

    res.json({ year, wiki, music, media });
  } catch (error) {
    console.error("Error fetching year data:", error);
    res.status(500).json({ error: "Failed to fetch data" });
  }
};

module.exports = { getYearData };