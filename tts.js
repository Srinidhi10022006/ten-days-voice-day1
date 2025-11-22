import dotenv from "dotenv";
import fs from "fs";
dotenv.config();

async function generateSpeech() {
  try {
    const response = await fetch("https://api.murf.ai/v1/speech/generate", {
      method: "POST",
      headers: {
        "api-key": process.env.MURF_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        voiceId: "en-IN-priya",
        text: "Hello! This is my Day 1 submission for the Ten Days of Voice Agents challenge. Thank you for listening!",
        format: "mp3"
      })
    });

    if (!response.ok) {
      const t = await response.text();
      console.error("HTTP error", response.status, t);
      return;
    }

    const data = await response.json();
    console.log("Murf API response:", JSON.stringify(data, null, 2));

    // handle the exact field you received: audioFile
    const url =
      data.audioFile ||
      data.audioFileUrl ||          // just in case
      data.audio_file ||
      data.audioUrl ||
      data.audio_url ||
      data.data?.audio_file ||
      data.data?.audio_url ||
      data.data?.audioFile;

    const b64 =
      data.encodedAudio ||
      data.audioBase64 ||
      data.audio_base64 ||
      data.data?.audio_base64;

    if (url) {
      console.log("Downloading audio file from URL...");
      const audioRes = await fetch(url);
      if (!audioRes.ok) throw new Error(`Failed to download audio: ${audioRes.status}`);
      const buffer = Buffer.from(await audioRes.arrayBuffer());
      fs.writeFileSync("output.mp3", buffer);
      console.log("🎉 Audio saved as output.mp3");
      return;
    }

    if (b64) {
      console.log("Saving audio from Base64...");
      const buffer = Buffer.from(b64, "base64");
      fs.writeFileSync("output.mp3", buffer);
      console.log("🎉 Audio saved as output.mp3");
      return;
    }

    console.log("⚠️ Could not find audio. Paste the JSON above here and I’ll fix it.");
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

generateSpeech();
