import { soundEngine } from './audio';

// Offline-capable Persian Voice Guidance using Web Speech Synthesis (Android/Quest TTS)
// paired with melodic Web Audio cue chimes so guidance always works cleanly.

class VoiceGuideEngine {
  private enabled = true;
  private lastSpokenText = '';
  private lastSpokenAt = 0;

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (!val && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore TTS cancel errors
      }
    }
  }

  public isEnabled() {
    return this.enabled;
  }

  public speak(text: string, priority: 'normal' | 'high' = 'normal') {
    if (!this.enabled || !text) return;

    const now = Date.now();
    if (text === this.lastSpokenText && now - this.lastSpokenAt < 5000) {
      return;
    }
    if (priority === 'normal' && now - this.lastSpokenAt < 1800) {
      return;
    }

    this.lastSpokenText = text;
    this.lastSpokenAt = now;

    // Gentle audible cue tone before voice prompt
    soundEngine.playTone(priority === 'high' ? 660 : 520, 0.11, 'sine', 0.14);

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const synth = window.speechSynthesis;
        if (priority === 'high') {
          synth.cancel();
        }
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'fa-IR';
        utterance.rate = 0.96;
        utterance.pitch = 1.0;
        utterance.volume = 0.95;

        const voices = synth.getVoices();
        const faVoice = voices.find((v) => v.lang.toLowerCase().startsWith('fa'));
        if (faVoice) {
          utterance.voice = faVoice;
        }
        synth.speak(utterance);
      } catch {
        // Speech synthesis unavailable on headless/sandbox browsers — audio chime already played
      }
    }
  }

  public stop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }
}

export const voiceGuide = new VoiceGuideEngine();
