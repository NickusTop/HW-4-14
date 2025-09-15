function delayedPromise(value, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const promises = [
  delayedPromise(1, 1000),
  delayedPromise(2, 2000),
  delayedPromise(3, 500),
  delayedPromise(4, 1500),
  delayedPromise(5, 3000),
];

Promise.all(promises).then((result) => {
  console.log(result);
});
