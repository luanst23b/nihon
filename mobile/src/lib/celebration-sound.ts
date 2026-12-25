import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { speakJapaneseText } from './audio';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const CELEBRATION_WAV = require('../../assets/audio/celebration.wav') as number;

/**
 * Plays a cheerful celebratory fanfare WAV followed by Haru's encouraging voice.
 */
export async function playCelebrationFanfare(speakCongrat = true): Promise<void> {
  try {
    await setAudioModeAsync({
      playsInSilentMode: true,
      allowsRecording: false,
      shouldPlayInBackground: false,
    });
    const player = createAudioPlayer(CELEBRATION_WAV);
    player.play();
    setTimeout(() => {
      try {
        player.remove();
      } catch {
        // Ignore cleanup errors on already-released native players
      }
    }, 2400);
  } catch {
    // Silent fallback if audio playback unavailable
  }

  if (speakCongrat) {
    setTimeout(() => {
      void speakJapaneseText('やったー！おめでとうございます！', {
        lang: 'ja',
        style: 'sensei',
        rate: 1.04,
      });
    }, 420);
  }
}
