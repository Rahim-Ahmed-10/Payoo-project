
document.getElementById('pay-bill-btn').addEventListener('click',function(){
    // 1- Bank account get
    const bankAccount = getValueFromInput('pay-bill-select');
    if(bankAccount == 'Select bank'){
        alert('Please Select Bank');
        return;
    }

    // 2- Get bank account number
    const accno = getValueFromInput('pay-bill-number');
    

    //3- get amount
    const account = getValueFromInput('pay-bill-amount');
    const currentBalance = getBalance() 
    const newBalance = currentBalance - Number(account);
    
    const pin = getValueFromInput('pay-bill-pin');
    if(pin == "3232"){
        alert(`Pay Bill Successful From 
            ${bankAccount} at 
            ${new Date()}`);
        setBalance(newBalance);
        // 1:history-container ke dhore niye ashbo
        
        const history = document.getElementById('history-container');

        //2: new div create korbo
        const newHistory = document.createElement('div');
        // 3:new div innerHTML add korbo
        newHistory.innerHTML=`
          <div class="transaciton-crad p-5 bg-base-100">
          Add Money ${account} Tk, Successful From 
            ${bankAccount},account No ${accno} at ${new Date()}
          </div>
          `
        //4: history container e newDiv append korbo
        history.append(newHistory);
    }else{
        alert('Invalid Pin');
        return;
    }

})