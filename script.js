const imgs =document.querySelectorAll('.header-Slider ul img');
const prev_btn  =document.querySelector('.Control-prev');
const nxt_btn  =document.querySelector('.Control-nxt');

let n = 0;

function ChangeSlide(){
    for (let i = 0; i < imgs.length; i++){
        imgs[i].style.display = 'none';
    }
    imgs[n].style.display = 'block';
}
ChangeSlide();

prev_btn.addEventListener('click', (e)=>{
    if(n>0 ){
        n--;
    }else{
        n=imgs.length -1 ;
    }
    ChangeSlide();
    
})

     nxt_btn.addEventListener('click', (e)=>{
        if(n<imgs.length -1){
            n++;
        }else{
            n=0;
        }
        ChangeSlide();
     }) 
     
//Scrollbar

     const scrollCotainer = document.querySelectorAll('.product');
     for (const item of scrollCotainer){
        item.addEventListener('wheel', (evt)=>{
            evt.preventDefault();
            item.scrollLeft += evt.deltaY;
        });
     }
