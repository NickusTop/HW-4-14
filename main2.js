function randomDelay(value) {
  const delay = Math.floor(Math.random() * 4000) + 1000;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const promises = [
  randomDelay(1),
  randomDelay(2),
  randomDelay(3),
  randomDelay(4),
  randomDelay(5),
];

Promise.race(promises).then((result) => {
  console.log(result);
});
