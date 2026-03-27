const accessKey ="VtiSCSJCQ2QpODzNfGrs8wVrwww8ruu6lKbWDV5tz-s";
 


const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchMore = document.getElementById("search-more");
const searchMoreBtn = document.getElementById("show-more-button");

let keyword = " ";
let page = 1;
async function searchImages(){
    keyword= searchBox.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}
    &client_id=${accessKey}&per_page=12`;

    const response = await fetch(url);
    const data = await response.json();

    if (page===1){
        searchMore.innerHTML="";
    }
    
    const results = data.results;
    results.map((result)=>{
        const image = document.createElement("img");
        image.src = result.urls.small;
        const imageLink = document.createElement("a");
        imageLink.href = result.links.html;
        imageLink.target = "_blank";
        imageLink.appendChild(image);
        searchMore.appendChild(imageLink);
    })
    searchMoreBtn.style.display="block";
}

searchForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    page = 1;
    searchImages();



})
searchMoreBtn.addEventListener("click", ()=>{
    page++;
    searchImages();
})
