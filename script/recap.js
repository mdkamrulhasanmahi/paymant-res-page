
document.getElementById('add-money')
.addEventListener('click',function(){

    const amount=document.getElementById('amount-number').value;
    const addAmount= parseFloat(amount)
    

    const pin = document.getElementById('pin-number').value;
    const pinNumber=parseInt(pin)
    

    const money = document.getElementById('main-amount').innerText;
    const mainNoney=parseInt(money)
    

    if(addAmount && pinNumber){
        if(pinNumber === 1234){
            const sum = addAmount+mainNoney;
            document.getElementById('main-amount').innerText= sum;
        }
        else{
            alert('pin wrong');
            
        }
    }
    else{
        alert('no amount value');
        
    }
    
    
})