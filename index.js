//create array to store images
let imgArray=[
    "assets/images/cat.png",
    "assets/images/couple.jpg", 
    "assets/images/dog.jpg", 
    "assets/images/moving-van.jpg",
    "assets/images/women.jpg"
];
 
let index=0;

const image1=document.getElementById("img1");
const prevSlide=document.getElementById("prevslide");
const nextSlide=document.getElementById("nextslide");
const position=document.getElementById("position");

// slide image by changing one by one
function startSlide(){
    image1.src=imgArray[index];
    position.textContent="Image "+(index+1)+" of "+imgArray.length;
}

// slide next image by increment
function slideRight(){
    index++;
    if(index >= imgArray.length)
    {
        index = 0;
    }
    startSlide();
}

// slide previous image by decrement
function slideLeft(){
    index--;
    if(index < 0)
    {
        index = imgArray.length-1;
    }
    startSlide();
}

//set up event listener
prevslide.addEventListener("click", slideLeft);
nextslide.addEventListener("click", slideRight);

//start the slider
startSlide();

//Auto slideshow every 5 sec
setInterval(slideRight, 5000);





