

document.getElementById('btn-click')
.addEventListener('click', function(event){
  event.preventDefault();

  const acountNumber = document.getElementById('acount-number').value;
  
  const pinNmber = document.getElementById('pin-number').value;
  const converdpin = parseInt(pinNmber)
  
  if(acountNumber.length ===11){

    if(converdpin === 1234){
        window.location.href="./main.html"
        
    }
    else{
        alert('Pin Is The Wrong')
        
    }
  }

  else{
    alert('Number Is The Wrong')
    
  }
})