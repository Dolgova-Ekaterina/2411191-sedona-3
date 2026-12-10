const range = document.querySelector('.range');
const minInput = document.querySelector('.range__input--min');
const maxInput = document.querySelector('.range__input--max');

function updateRange() {
    const min = minInput.value / 11540 * 100;
    const max = maxInput.value / 11540 * 100;

    range.style.setProperty('--min', `${min}%`);
    range.style.setProperty('--max', `${max}%`);
}

minInput.addEventListener('input', updateRange);
maxInput.addEventListener('input', updateRange);

updateRange();
