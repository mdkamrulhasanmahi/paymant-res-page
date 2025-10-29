


getidforstyle('cashout-box','none');

  getidforstyle('transection','none');

document.getElementById("addMony")
.addEventListener('click',function(){
   getidforstyle('cashout-box','none');
   getidforstyle('add-money-box','block');
   getidforstyle('transection','none');


})

document.getElementById('cashOut')
.addEventListener('click',function(){
    getidforstyle('cashout-box','block');
    getidforstyle('add-money-box','none');
     getidforstyle('transection','none');

})


document.getElementById('transection-box')
.addEventListener('click',function(){
     getidforstyle('transection','block')
     getidforstyle('cashout-box','none')
     getidforstyle('add-money-box','none')

})


