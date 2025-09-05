let nextdom = document.getElementById('next');
let prevdom=document.getElementById('prev');
let containerdom =document.querySelector('.container');
let ListItemsdom =document.querySelector('.container .list');
let thumblinedom =document.querySelector('.container .thumbline ');

nextdom.onclick = function(){
    showslider('next');}

   function showslider(type){
let itemslider =document.querySelectorAll('.container .list .item');
let itemthumbline =document.querySelectorAll('.container .thumbline')
if(type == 'next'){
    ListItemsdom.appendChild(itemslider[0])
}
    }