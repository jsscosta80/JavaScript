let carouselArr = [];

class Carousel {
    constructor(imageSrc, title, link) {
        this.imageSrc = imageSrc;
        this.title = title;
        this.link = link;
    }    

    static Start(arr){
        if(arr && arr.length > 0){
            Carousel._sequence = 0;
            Carousel._size = arr.length;                     
            Carousel.Next(); 
            Carousel._interval = setInterval(() => { Carousel.Next(); }, 2000);
            Carousel._sequence = (Carousel._sequence - 1) % Carousel._size;
        } else {
            throw "O método Start precisa de um Array.";
        }
    }
    static Previous(){
        if (carouselArr.length === 0) return;
        Carousel._sequence = (Carousel._sequence - 1 + Carousel._size) % Carousel._size;
        const currentItem = carouselArr[Carousel._sequence];
        const carouselDiv = document.getElementById("carousel");
        const linkElement = document.createElement("a");
        const titleDiv = document.getElementById("carousel-title");
        const imgElement = document.createElement("img");
        imgElement.src = `img/${currentItem.imageSrc}`; 
        imgElement.alt = currentItem.title;
        imgElement.classList.add("carousel-image");
        linkElement.appendChild(imgElement);
        linkElement.href = currentItem.link;
        carouselDiv.innerHTML = '';
        carouselDiv.appendChild(linkElement);
        titleDiv.innerHTML = `<p>${currentItem.title}</p>`;        
    }    
    static Next(){        
        if (carouselArr.length === 0) return;
        Carousel._sequence = (Carousel._sequence + 1) % Carousel._size;
        const currentItem = carouselArr[Carousel._sequence];
        const carouselDiv = document.getElementById("carousel");
        const linkElement = document.createElement("a");
        const titleDiv = document.getElementById("carousel-title");
        const imgElement = document.createElement("img");    
        
        imgElement.src = `img/${currentItem.imageSrc}`; 
        imgElement.alt = currentItem.title;
        imgElement.classList.add("carousel-image"); 
        
        linkElement.appendChild(imgElement);
        linkElement.href = currentItem.link;

        carouselDiv.innerHTML = '';
        carouselDiv.appendChild(linkElement);
        
        titleDiv.innerHTML = `<p>${currentItem.title}</p>`;        
    }
}

