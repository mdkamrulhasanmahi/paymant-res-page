
document.getElementById('add-money')
.addEventListener('click',function(event){
    event.preventDefault();
    
    const amount=document.getElementById('amount-number').value;
    const amountNumber= parseFloat(amount);
    
    const pin=document.getElementById('pin-number').value;
    const pinNumber=parseInt(pin);
    
    const main=document.getElementById('main-amount').innerText;
    const mainAmount=parseFloat(main)
     

    if(pinNumber === 1234){
        const sum = amountNumber+mainAmount;
        document.getElementById('main-amount').innerText= sum; 
        

    }

    else{
        console.log('no');
        
    }
})