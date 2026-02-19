document.getElementById('bonus-btn').addEventListener('click',function(){

     const account = getValueFromInput('bonus-coupon');
    const currentBalance = getBalance() ;
    const newBalance = currentBalance + Number(account);
    if(Number(account) > 0){
        alert(`Get Bonus Successful From 
            ${new Date()}`);
        setBalance(newBalance);
     
    
    
        // 1:history-container ke dhore niye ashbo
        
        const history = document.getElementById('history-container');

        //2: new div create korbo
        const newHistory = document.createElement('div');
        // 3:new div innerHTML add korbo
        newHistory.innerHTML=`
          <div class="transaciton-crad p-5 bg-base-100">
          Get Bonus ${account} Tk, Successful From 
         ${new Date()}
          </div>
          `
        //4: history container e newDiv append korbo
        history.append(newHistory);
        
    }else{
        alert(`Invalid No Money`)
    }
    return;


})