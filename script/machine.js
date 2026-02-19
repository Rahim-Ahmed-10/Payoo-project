
// Machine id -> Input value
function getValueFromInput(id) { 
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
}

// Machine -> Balance
function getBalance(){
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log('current balance', Number(balance));
    return Number(balance);
}

// Machine Value -> Set Balance

function setBalance(value){
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = value;
}

// Machine id > Hide all > show id
function showOnly(id){
    const addMoney = document.getElementById('add-money');
    const cashOut = document.getElementById('cashout');
    const history = document.getElementById('history');
    const transferMoney = document.getElementById('transfer-money');
    const getBonus = document.getElementById('get-bonus')  ;
    const payBill = document.getElementById('pay-bill') ; 
    
    // console.log(`add Money $(addmoney) , CashOut $(cashout)`);
//  shobai k hode kore dao
addMoney.classList.add("hidden");
cashOut.classList.add("hidden");
history.classList.add("hidden");
transferMoney.classList.add("hidden");
getBonus.classList.add("hidden");
payBill.classList.add("hidden");

// Id wala element ta ke tumi show koro
const selected = document.getElementById(id);
selected.classList.remove('hidden');

}