document.getElementById('add-money-btn').addEventListener('click',function(){
    // 1- Bank account get
    const bankAccount = getValueFromInput('add-money-bank');
    if(bankAccount == 'Select bank'){
        alert('Please Select Bank');
        return;
    }

    // 2- Get bank account number
    const accno = getValueFromInput('add-money-number');
    if(accno.length != 11){
        alert('Invalid Account No')
    }

    //3- get amount
    const account = getValueFromInput('add-money-amount');
    const currentBalance = getBalance() 
    const newBalance = currentBalance + Number(account);
    
    const pin = getValueFromInput('add-money-pin');
    if(pin == "3232"){
        alert(`Add Money Successful From 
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