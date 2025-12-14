const textInput = document.getElementById("textInput");
const wordCountEl = document.getElementById("wordCount");
const wpmEl = document.getElementById("wpm");

const MAX_CHARS = 200;
let startTime = null;

textInput.addEventListener("input", () => {

  // Start timer on first character
  if (!startTime && textInput.value.length > 0) {
    startTime = new Date();
  }

  // Restrict to 200 characters
  if (textInput.value.length > MAX_CHARS) {
    textInput.value = textInput.value.substring(0, MAX_CHARS);
  }

  const charCount = textInput.value.length;
  wordCountEl.textContent = charCount;

  // Calculate WPM (5 chars = 1 word)
  if (startTime) {
    const timeElapsed = (new Date() - startTime) / 60000;
    const wordsTyped = charCount / 5;
    const wpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
    wpmEl.textContent = wpm;
  }

  // Highlight limit
  if (charCount === MAX_CHARS) {
    wordCountEl.classList.add("limit");
  } else {
    wordCountEl.classList.remove("limit");
  }
});
