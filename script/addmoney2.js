



document.getElementById('add-money')
.addEventListener('click',function(event){
    event.preventDefault();

    const pin = getinputvalue('pin-number')
    
    const amount= getinputvalue('amount-number')
    
    const mainmony=  getidbyinner('main-amount')
    
     
    const acount=document.getElementById('acount-number').value;
    //  console.log(acount);
     

    if(acount.length  ===  11){


        if(pin===1234){
            const sum = mainmony+amount;
            getvalueandinnertextset('main-amount' , sum)
            
            const contaner=document.getElementById('transection-hos')

            const p = document.createElement("p");
            p.innerText=`
             .added ${amount} for ${acount} account
            `
            contaner.appendChild(p)
            
        }
        else{
            alert('pin number thak nai')
        }
    }
    else{
        alert('acount number thak nai')
    }
    
})