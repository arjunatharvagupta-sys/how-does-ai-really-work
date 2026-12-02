const input = document.querySelector('#token-input');
const output = document.querySelector('#token-output');
const count = document.querySelector('#token-count');
const temperature = document.querySelector('#temperature');
const temperatureValue = document.querySelector('#temperature-value');
const temperatureCopy = document.querySelector('#temperature-copy');
const themeToggle = document.querySelector('.theme-toggle');

function tokenize(text) {
  return text.match(/\s+|[\p{L}\p{N}]+(?:'[\p{L}]+)?|[^\s\p{L}\p{N}]/gu) || [];
}

function renderTokens() {
  const tokens = tokenize(input.value);
  output.innerHTML = '';
  tokens.forEach((item) => {
    const chip = document.createElement('span');
    chip.className = 'token';
    chip.textContent = item.trim() || '␠';
    output.append(chip);
  });
  count.textContent = `${tokens.length} TOKEN${tokens.length === 1 ? '' : 'S'}`;
}

function updateTemperature() {
  const value = Number(temperature.value);
  temperatureValue.textContent = value.toFixed(1);
  temperatureCopy.textContent = value < 0.4
    ? 'Focused: favors the most likely next token.'
    : value < 1
      ? 'Balanced: mostly likely choices, with room for variety.'
      : 'Exploratory: more variation, and more unpredictability.';
}

input.addEventListener('input', renderTokens);
temperature.addEventListener('input', updateTemperature);
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '[ DARK ]' : '[ THEME ]';
});

renderTokens();
updateTemperature();
