document.addEventListener('DOMContentLoaded', () => {
  const adviceIdElem = document.getElementById('advice-id');
  const adviceTextElem = document.getElementById('advice-text');
  const diceBtn = document.querySelector('.dice-btn');

  async function fetchAdvice() {
    adviceIdElem.textContent = '...';
    adviceTextElem.textContent = 'Loading advice...';
    try {
      const res = await fetch('https://api.adviceslip.com/advice', { cache: 'no-cache' });
      const data = await res.json();
      adviceIdElem.textContent = data.slip.id;
      adviceTextElem.textContent = `"${data.slip.advice}"`;
    } catch (err) {
      adviceIdElem.textContent = '!';
      adviceTextElem.textContent = 'Could not fetch advice. Please try again.';
    }
  }

  diceBtn.addEventListener('click', (e) => {
    fetchAdvice();
    e.target.blur();
  });

  fetchAdvice();
});
