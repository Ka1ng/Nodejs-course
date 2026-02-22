console.log(global);

const interval = global.setInterval(() => {
    console.log('Hello World')
}, 1000);
// global.setInterval(() => {
//     console.log('hello')
// }, 1000);
global.setTimeout(() => {
    global.clearInterval(interval);
}, 5000);

