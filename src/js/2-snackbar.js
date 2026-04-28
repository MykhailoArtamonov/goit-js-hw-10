import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.form');
const windowStatus = (delay, radioStatus) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (radioStatus === 'fulfilled') {
        resolve(`✅ Fulfilled promise in ${delay}ms`);
      } else {
        reject(`❌ Rejected promise in ${delay}ms`);
      }
    }, delay);
  });
};
form.addEventListener('submit', event => {
  event.preventDefault();
  let color;
  let message;
  windowStatus(+form.delay.value, form.state.value)
    .then(fulfilled => {
      color = 'green';
      message = fulfilled;
    })
    .catch(rejected => {
      color = 'red';
      message = rejected;
    })
    .finally(() => {
      iziToast.show({
        color: color,
        messageColor: 'white',
        position: 'topRight',
        message: message,
      });
      form.reset();
    });
});
