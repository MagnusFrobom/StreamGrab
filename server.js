const express = require('express');
const cors = require('cors');
const ytdl = require('ytdlp-nodejs');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.static("public"));

// Basic error handler for unhandled errors
process.on('uncaughtException', (err) => {
  console.error('There was an uncaught error:', err);
  process.exit(1); // Exit the process to prevent further issues
});

app.get('/api/download', async (req, res) => {
  const url = req.query.url;
  if (!url) {
    return res.status(400).send('URL is required');
  }

  try {
    const stream = await ytdl(url);
    res.setHeader('Content-Disposition', `attachment; filename="video.mp4"`);
    stream.pipe(res);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error downloading video');
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
