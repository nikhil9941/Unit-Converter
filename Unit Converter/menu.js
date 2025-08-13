const length = {
    "Millimeter": 1, "Centimeter": 2, "Decimeter": 3, "Meter": 4, "Decameter": 5,
    "Hectometer": 6, "Kilometer": 7
};
const Temp = {
    "oC": 1, "oF": 2
};
//length input
let Button1 = document.getElementById('Button1');
let val;
let val2;
let dropDist = document.querySelector('.drop-dist');
let listDist = document.querySelector('.list-dist');
let dropdownLen = document.querySelector('.dropdown-dist');
dropDist.addEventListener('click', function (event) {
    dropdownLen.classList.toggle('open');
});
listDist.addEventListener('click', function (event) {
    if (event.target.tagName === 'LI') {
        val = length[event.target.innerText];
        dropDist.textContent = event.target.innerText;
        dropdownLen.classList.remove('open');
    }
});
let dropDist2 = document.querySelector('.drop2-dist');
let listDist2 = document.querySelector('.list2-dist');
let dropdownLen2 = document.querySelector('.dropdown2-dist');
dropDist2.addEventListener('click', function (event) {
    dropdownLen2.classList.toggle('open2');
});
listDist2.addEventListener('click', function (event) {
    if (event.target.tagName === 'LI') {
        val2 = length[event.target.innerText];
        dropDist2.textContent = event.target.innerText;
        dropdownLen2.classList.remove('open2');
    }
});
Button1.addEventListener('click', function (e) {
    e.preventDefault();
    let i; let start; let end;
    let count = 1;
    console.log(val);
    console.log(val2);
    if (val < val2) {
        start = val;
        end = val2
    }
    else {
        start = val2;
        end = val;
    }
    for (i = start; i < end; i++) {
        count = count * 10;
    }
    let Num = parseFloat(document.getElementById('Len').value);
    if (val > val2) {
        Num = Num * count;
    }
    else if (val < val2) {
        Num = Num / count;
    }
    let LenOut = document.getElementById('LenOut');
    LenOut.textContent = Num;

});
//Temperature Input
let dropTemp = document.querySelector('.drop-temp');
let dropDownTemp = document.querySelector('.dropdown-temp');
let listTemp = document.querySelector('.list-temp');
let val3; let OF;
let val4; let OC;
dropTemp.addEventListener('click', function (event) {
    dropDownTemp.classList.toggle('open3');
});
listTemp.addEventListener('click', function (event) {
    if (event.target.tagName === 'LI') {
        val3 = event.target.innerText;
        dropTemp.textContent = event.target.innerText;
        dropDownTemp.classList.remove('open3');
    }
});

let dropTemp2 = document.querySelector('.drop2-temp');
let dropDownTemp2 = document.querySelector('.dropdown2-temp');
let listTemp2 = document.querySelector('.list2-temp');
dropTemp2.addEventListener('click', function (event) {
    dropDownTemp2.classList.toggle('open4');
});
listTemp2.addEventListener('click', function (event) {
    if (event.target.tagName === 'LI') {
        val4 = event.target.innerText;
        dropTemp2.textContent = event.target.innerText;
        dropDownTemp2.classList.remove('open4');
    }
});
let Button3 = document.getElementById('Button3');
Button3.addEventListener('click', function (event) {
    event.preventDefault();
    let outputTemp = document.getElementById('temp');
    let inputTemp = parseInt(document.getElementById('Temp').value);
    console.log(inputTemp);
    if (val3 === 'oC' && val4 === 'oF') {
        OF = ((inputTemp * 9) / 5) + 32;
        outputTemp.textContent = OF;
    }
    else if (val3 === 'oF' && val4 ==='oC'){
        OC =((inputTemp-32)*5)/9;
        outputTemp.textContent =OC;
    }
    else{
        outputTemp.textContent =inputTemp;
    }
});
let item1=document.querySelector('.item1');
let item=document.querySelector('.item');
let closed1=document.querySelector('.closed1');
let closed2=document.querySelector('.closed2')
item1.addEventListener('click',function(event){
      event.preventDefault();
      if(!closed1.classList.contains('open')){
           closed2.classList.remove('open');
           closed1.classList.add('open');
           item1.style.borderColor='brown';
           item.style.borderColor='red';
      }
});
item.addEventListener('click', function (event) {
    event.preventDefault();
    if(!closed2.classList.contains('open')){
        closed1.classList.remove('open');
        closed2.classList.add('open');
        item.style.borderColor = 'brown';
        item1.style.borderColor = 'red';
    }
});