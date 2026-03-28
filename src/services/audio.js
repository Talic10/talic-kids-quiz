import { Audio } from 'expo-av';

// We generate tones programmatically so no sound files needed.
// When you want real sound files, place .mp3 files in assets/sounds/
// and replace each null below with require('../../assets/sounds/correct.mp3') etc.

const SOUND_FILES = {
  correct: null,
  wrong: null,
  rankup: null,
  confetti: null,
  lose: null,
};

let sounds = {};

export async function loadSounds() {
  // Placeholder — when you add real .mp3 files, load them here:
  // for (const [key, file] of Object.entries(SOUND_FILES)) {
  //   if (file) {
  //     const { sound } = await Audio.Sound.createAsync(file);
  //     sounds[key] = sound;
  //   }
  // }
}

export async function playSound(name) {
  try {
    if (sounds[name]) {
      await sounds[name].replayAsync();
    }
  } catch (e) {
    // Silently fail — sound is non-critical
  }
}

export async function unloadSounds() {
  for (const sound of Object.values(sounds)) {
    if (sound) await sound.unloadAsync();
  }
  sounds = {};
}