let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }

  if (audioContext.state === "suspended") {
    void audioContext.resume();
  }

  return audioContext;
}

function playTone(
  frequency: number,
  duration: number,
  volume = 0.08,
  type: OscillatorType = "sine",
  delay = 0
) {
  try {
    const context = getAudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    const startTime = context.currentTime + delay;

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startTime);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  } catch (error) {
    console.warn("Unable to play game sound:", error);
  }
}

export function playMoveSound() {
  playTone(520, 0.09, 0.045, "sine");
}

export function playWinSound() {
  playTone(523.25, 0.25, 0.07, "sine", 0);
  playTone(659.25, 0.25, 0.07, "sine", 0.16);
  playTone(783.99, 0.4, 0.08, "sine", 0.32);
  playTone(1046.5, 0.55, 0.08, "sine", 0.55);
}

export function playDrawSound() {
  playTone(440, 0.3, 0.06, "sine", 0);
  playTone(349.23, 0.45, 0.06, "sine", 0.25);
}
