/*
    1. Create a Promise that resolves with the number 10 after
       3 seconds
    2. Create another Promise that resolves with the number
       20 after 5 seconds

    How can we log out the sum (30) of these two resolved values
    once, after BOTH promises successfully fulfill?

    HINT: Use Google/Documentation to help find an answer
    HINT2: You can Google for something like:
           "resolve 2 promises at the same time javascript"
*/

// const promiseTask5 = () => {
//     const promise1 = new Promise((resolve,reject) => {
//         setTimeout(() => {
//             resolve(10);
//         },3000)
//     })
//     const promise2 = new Promise((resolve,reject) => {
//         setTimeout(() => {
//             resolve(20);
//         },5000)
//     })

//     Promise.all([promise1,promise2]).then(([result1,result2]) => {
//         console.log(result1+result2);
//     })
// }

const promiseTask5 = async () => {
    const promise1 = new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve(10);
        },3000)
    })
    const promise2 = new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve(20);
        },5000)
    })

    const num1 = await promise1;
    const num2 = await promise2;

    console.log(num1+num2);
}

promiseTask5();