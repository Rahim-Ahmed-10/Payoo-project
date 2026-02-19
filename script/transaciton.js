


document.getElementById('transaciton-btn').addEventListener('click',function(){
 //1:Get the agent number & validate
const transacitonNumber = getValueFromInput('transaciton-number');
if(transacitonNumber.length !=11){
    alert('Invald Number');
}

//   2: get the amount  
const transacitonAmount = getValueFromInput('transaciton-amount');

// 3:get the Current Balance
//  const balanceElement = document.getElementById('balance');
//     const balance =         balanceElement.innerText;
//      console.log(balance);

const currentBalance = getBalance();

//4: Calculate new Balance
const newBalance = currentBalance - Number(transacitonAmount);
console.log(newBalance);
if(newBalance < 0){
    alert('Invalid Amount');
    return;
}

// 5:get the pin and verify
const pin = getValueFromInput('transaciton-pin');
if(pin == '3232'){
    alert('Cash Out Successful');
    // document.getElementById('balance').innerText = newBalance;
    setBalance(newBalance);

     // 1:history-container ke dhore niye ashbo
        
        const history = document.getElementById('history-container');

        //2: new div create korbo
        const newHistory = document.createElement('div');
        // 3:new div innerHTML add korbo
        newHistory.innerHTML= `
          <div class="transaciton-crad p-5 bg-base-100">
          CashOut ${transacitonAmount} Tk, Successful to 
         ${transacitonNumber} at ${new Date()}
          </div>
          `
        //4: history container e newDiv append korbo
        history.append(newHistory);
}else{
  alert('Invalid pin');  
}
})




// document.getElementById('cashout-btn').addEventListener('click', function () {
//     //1:Get the agent number & validate
//     const cashoutNumberInput = document.getElementById('cashout-number');
//     const cashoutNumber = cashoutNumberInput.value;
//     console.log(cashoutNumber);

//     if(cashoutNumber.length !=11){
//         alert('Invalid Number')
//         return;
//     }

//     // 2: get the amount , validate , convert to Number
//     const cashoutAmountInput = document.getElementById('cashout-amount');
//     const cashoutAmount = cashoutAmountInput.value;
//     console.log(cashoutAmount);

//     // 3:get the Current Balance , validate , convert to Number
//     const balanceElement = document.getElementById('balance');
//     const balance = balanceElement.innerText;
//     console.log(balance);

//     //4: Calculate new Balance
//     const newBalance = Number(balance) - Number(cashoutAmount);

//     if (newBalance < 0) {
//         alert('Invalid Amount');
//     }
    
//     // 5:get the pin and verify
//     const cashoutPinInput = document.getElementById('cashout-pin');
//     const pin = cashoutPinInput.value;
//     if (pin === '3232') { 
//         // 5.1:true ::show an alert > set Balance
//         alert('cash Out Successful')
//         console.log('new balance', newBalance);
//         balanceElement.innerText = newBalance;
//     }
//     else{
//          // 5.2:true ::show anerror alert > return
//          alert('Invalid pin');
//          return;
//     }
    
// })