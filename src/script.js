
const messageEl = document.getElementById("message-el")
const ageEl = document.getElementById("age-el");
const nameEl = document.getElementById("name-el") 
const registerEl = document.getElementById("register-el")
let message = "";

function runnerDetial() {
    let runnerName = nameEl.value
    let runnerAge = ageEl.value
    let isRegisterEarly = registerEl.Checked
    let randomNumber1 = Math.floor((Math.random()*1000))
    let randomNumber2 = Math.floor((Math.random()*1000) + 1000)
    if(runnerAge > 18 && isRegisterEarly === true) {
        message = `Hi ${runnerName}, your race number is ${randomNumber2} and your race timing is 9:30 am.`
    }
    else if (runnerAge > 18 && isRegisterEarly === false) {
        message = `Hi ${runnerName}, your race number is ${randomNumber1} and your race timing is 11:00 am.`
    }
    else if (runnerAge < 18 ) {
        message = `Hi ${runnerName}, your race number is ${randomNumber1} and your race timing is 12:30 am.`
    }
    else if (runnerAge === 18) {
        message = "please see the registration desk"
    }
    messageEl.textContent = message
};