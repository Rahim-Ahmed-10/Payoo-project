console.log('login')

document.getElementById('login-btn').addEventListener('click', function () {
    // console.log('added button')
    // 1:Get the mobile number input>>
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    console.log(contactNumber);

    // 2:Get the pin input
    const inputPin = document.getElementById('input-pin');
    const pin = inputPin.value;
    console.log('pin')

    // 3:Match pin & mobile number

    if (contactNumber == '01690123104' && pin == '3232') { 
        // 3-1 true:::>> alert>homepage
        alert('login Success')
        // window.location.replace('/home.html')
        window.location.assign('/home.html')
    }
    else{
    //3-1 false:::>> alert > return
    alert('login Failed');
    return; 
    }
})