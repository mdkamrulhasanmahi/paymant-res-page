

document.getElementById('cahsout')
.addEventListener('click',function(event){
    event.preventDefault();

    const acount=document.getElementById('cashout-acount-number').value;
    const pin=getinputvalue('cashout-pin')
    const amount=getinputvalue('cashout-amount')

    const main=getidbyinner('main-amount') 
      console.log(main);
      
    if(acount.length===11){
        if(pin===1234){
           const sum=main-amount;
           getvalueandinnertextset ('main-amount',sum)


            const contaner=document.getElementById('transection-hos')

            const p = document.createElement("p");
            p.innerText=`
             .cashout ${amount} for ${acount} account
            `
            contaner.appendChild(p)
        }
        else{
            alert('pin number bhul')
        }
    }
    else{
        alert('acount number bhul ')
    }
})