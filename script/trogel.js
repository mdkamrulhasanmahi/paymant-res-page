
document.getElementById('cashout-box').style.display='none'

document.getElementById('addMony')
.addEventListener('click',function(){
    document.getElementById('add-money-box').style.display="block";
    document.getElementById('cashout-box').style.display='none'
})

document.getElementById('cashOut')
.addEventListener('click',function(){
     document.getElementById('add-money-box').style.display="none";
    document.getElementById('cashout-box').style.display="block"
})