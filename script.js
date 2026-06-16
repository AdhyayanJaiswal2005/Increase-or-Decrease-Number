let val=document.querySelector('h1');
let b1=document.querySelector('#b1')
let b2=document.querySelector('#b2');
let a=0;
b1.addEventListener('click',function(){
    a++;
    val.innerHTML=a;
});
b2.addEventListener('click',function(){
    a--;
    val.innerHTML=a;
});