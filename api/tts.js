export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text, voice, speakingRate, pitch } = req.body;
  const apiKey = process.env.GOOGLE_TTS_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'TTS API key not configured' });
  }

  const languageCode = voice.startsWith('ja') ? 'ja-JP' : 'en-US';

  const upstream = await fetch(
    `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text },
        voice: { languageCode, name: voice },
        audioConfig: { audioEncoding: 'MP3', speakingRate, pitch },
      }),
    }
  );

  if (!upstream.ok) {
    const err = await upstream.text();
    return res.status(upstream.status).json({ error: err });
  }

  const { audioContent } = await upstream.json();
  res.status(200).json({ audioContent });
}
