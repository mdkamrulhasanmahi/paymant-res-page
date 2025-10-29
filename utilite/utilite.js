

function getinputvalue (id){
    const value = document.getElementById(id).value;
    const convard = parseFloat(value)
    return convard;
}

function getidbyinner (id){
    const getid = document.getElementById(id).innerText;
    const congetid = parseFloat(getid)
    return congetid;
}

function getvalueandinnertextset (id,value){
    document.getElementById(id).innerText=value;
}

function getidforstyle(id,stles){
    document.getElementById(id).style.display = stles;
}