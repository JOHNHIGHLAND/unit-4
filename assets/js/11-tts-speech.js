/* 11-tts-speech.js — English Pronunciation Speech Synthesis */
window.speakEnglish = function(text) {
  SFX.click();
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-GB';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
    showToast(`🔊 Phát âm: "${text}"`);
  }
};
