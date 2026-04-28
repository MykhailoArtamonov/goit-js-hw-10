import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

let timerId;
let userSelectedDate;
let timeRemaining;
const btn = document.querySelector('button');
btn.disabled = true;

const options = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose(selectedDates) {
    clearInterval(timerId);
    console.log(selectedDates[0]);
    userSelectedDate = selectedDates[0];
    timeRemaining = userSelectedDate.getTime() - Date.now();
    if (userSelectedDate <= Date.now()) {
      iziToast.show({
        message: 'Please choose a date in the future',
      });
      btn.disabled = true;
    } else {
      btn.disabled = false;
    }
  },
};

flatpickr('#datetime-picker', options);

function convertMs(ms) {
  // Number of milliseconds per unit of time
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  // Remaining days
  const days = Math.floor(ms / day);
  // Remaining hours
  const hours = Math.floor((ms % day) / hour);
  // Remaining minutes
  const minutes = Math.floor(((ms % day) % hour) / minute);
  // Remaining seconds
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);

  return { days, hours, minutes, seconds };
}

const valueCounter = document.querySelectorAll('.value');

const addLeadingZero = value => {
  return String(value).padStart(2, '0');
};
btn.addEventListener('click', event => {
  event.preventDefault();
  btn.disabled = true;
  timerId = setInterval(() => {
    const timeData = convertMs(timeRemaining);
    Object.values(timeData).forEach((el, i) => {
      valueCounter[i].textContent = addLeadingZero(el);
    });
    timeRemaining -= 1000;
    if (timeRemaining <= 0) {
      clearInterval(timerId);
    }
  }, 1000);
});
