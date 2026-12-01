
let photos = [
    "photo1.jpg",
    "photo2.jpg"
];


let currentPhoto = 0;



function nextPhoto() {

    currentPhoto++;

   
    if (currentPhoto >= photos.length) {
        currentPhoto = 0;
    }

    document.getElementById("studentPhoto").src = photos[currentPhoto];
}


function previousPhoto() {

    currentPhoto--;

    
    if (currentPhoto < 0) {
        currentPhoto = photos.length - 1;
    }

    document.getElementById("studentPhoto").src = photos[currentPhoto];
}