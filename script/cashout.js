

document.getElementById('cahsout')
.addEventListener('click',function(){

    const pinNumber=document.getElementById('cashout-pin').value;
    const pin=parseInt(pinNumber)

    const amountNumber=document.getElementById('cashout-amount').value;
    const amount=parseFloat(amountNumber)

    const mainMony=document.getElementById('main-amount').innerText;
    const mony=parseInt(mainMony)

    if(pin===1234){
        const sum = mony-amount;
        document.getElementById('main-amount').innerText= sum;
    }
    else{
        alert('noooooooooooooo')
    }
})