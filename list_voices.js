// list_voices.js — robust voice lister for Murf
import dotenv from "dotenv";
dotenv.config();

async function listVoices() {
  try {
    const resp = await fetch("https://api.murf.ai/v1/speech/voices", {
      method: "GET",
      headers: {
        "api-key": process.env.MURF_API_KEY,
        "Content-Type": "application/json"
      }
    });

    const data = await resp.json();

    // If data.voices exists and is an array -> use it
    if (data && Array.isArray(data.voices)) {
      console.log("Found voices at data.voices (count):", data.voices.length);
      data.voices.forEach((v, i) => {
        console.log(`${i + 1}. ${v.voiceId ?? v.voice_id ?? v.id ?? "<no-id>"} — ${v.displayName ?? v.display_name ?? v.name ?? "<no-name>"} (${v.locale ?? v.locale_code ?? "<no-locale>"})`);
      });
      return;
    }

    // If the top-level response is an array -> use that
    if (Array.isArray(data)) {
      console.log("Found voices at top-level array (count):", data.length);
      data.forEach((v, i) => {
        console.log(`${i + 1}. ${v.voiceId ?? v.voice_id ?? v.id ?? "<no-id>"} — ${v.displayName ?? v.display_name ?? v.name ?? "<no-name>"} (${v.locale ?? v.locale_code ?? "<no-locale>"})`);
      });
      return;
    }

    // If data.data.voices or data.data exists -> try those
    if (data?.data && Array.isArray(data.data.voices)) {
      console.log("Found voices at data.data.voices (count):", data.data.voices.length);
      data.data.voices.forEach((v, i) => {
        console.log(`${i + 1}. ${v.voiceId ?? v.voice_id ?? v.id ?? "<no-id>"} — ${v.displayName ?? v.display_name ?? v.name ?? "<no-name>"} (${v.locale ?? v.locale_code ?? "<no-locale>"})`);
      });
      return;
    }
    if (data?.data && Array.isArray(data.data)) {
      console.log("Found voices at data.data (count):", data.data.length);
      data.data.forEach((v, i) => {
        console.log(`${i + 1}. ${v.voiceId ?? v.voice_id ?? v.id ?? "<no-id>"} — ${v.displayName ?? v.display_name ?? v.name ?? "<no-name>"} (${v.locale ?? v.locale_code ?? "<no-locale>"})`);
      });
      return;
    }

    // Fallback: print a short pretty JSON so we can inspect the real shape
    console.log("Couldn't find voices array in the expected places. Full JSON response (truncated to 5000 chars):");
    const pretty = JSON.stringify(data, null, 2);
    console.log(pretty.slice(0, 5000));
    if (pretty.length > 5000) console.log("...output truncated...");
  } catch (err) {
    console.error("❌ Error fetching voices:", err);
  }
}

listVoices();
