/*
    1. Print out "Program started" at the start of your code
    2. Create a Promise that resolves after 3 seconds
    3. Log out the promise while it's pending
    4. Print out "Program in progress..." as well

    5. Print out "Step 1 complete" when the first promise fulfills
    6. Have the first promise return another new Promise that will
       fulfill after 3 seconds with the message: "Step 2 Complete"

    7. Print out the message from the second promise after it
       fulfills ("Step 2 Complete")

    HINT: Use setTimeout for the delay
*/

// const promiseTask3 = () => {
//     console.log("Program Started");
//     const promise = new Promise((resolve,reject) => {
//         setTimeout(() => {
//             resolve("Step 1 complete");
//         },3000)
//     })
//     console.log(promise);
//     console.log("Program in progress...");
//     promise
//         .then(result => console.log(result))
//         .then(result => new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 resolve("Step 2 complete");
//             },3000)
//         })).then(result => console.log(result))
//         .catch(err => console.log(err));
// }

const promiseTask3 = async () => {
    console.log("Program Started");
    const promise = new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve("Step 1 complete");
        },3000)
    })
    console.log(promise);
    console.log("Program in progress...");

    const result1 = await promise;
    console.log(result1);
    
    const result2 = await new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve("Step 2 Complete");
        },3000)
    })

    console.log(result2);
}

promiseTask3();