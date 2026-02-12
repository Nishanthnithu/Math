// let random  = Math.floor (Math.random() * 6) + 1
// console.log(random);


function OTP(){
    let one =document.getElementById("one")
    let otp=Math.floor(Math.random() * 9000)+1000
    one.innerText=otp
    console.log(one);
    
}