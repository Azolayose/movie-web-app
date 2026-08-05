const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZjU2YjRhN2I4NTkxYzBiYTgyOTZjNGRiN2QwNmU0NyIsIm5iZiI6MTc4Mzc4MjkyNC45NjEsInN1YiI6IjZhNTI1ZTBjZWZhNzZmYWJhMTgxNzIzZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.WYebIzmFY00IB7JtMnjXXD29dXGrl9pGWenaN0UV68s'
  }
};
async function apiFetcher () {
    const api = await fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', options);
    const apiReady = await api.json();
   
    title(apiReady);
    title2(apiReady);
    title3(apiReady);
    title4(apiReady);
    title5(apiReady);

    ratings(apiReady);
    ratings1(apiReady);
    ratings2(apiReady);
    ratings3(apiReady);
    ratings4(apiReady);

    date1(apiReady);
    date2(apiReady);
    date3(apiReady);
    date4(apiReady);
    date5(apiReady);

    image(apiReady);
    image2(apiReady);
    image3(apiReady);
    image4(apiReady);
    image5(apiReady);

    getId1(apiReady);
    getId2(apiReady);
    getId3(apiReady);
    getId4(apiReady);
    getId5(apiReady);

    console.log(apiReady);
}
apiFetcher()

function title(value){
   const title1 = document.getElementById("title1")
   title1.textContent = value.results[0].title;
}
function ratings(value){
   const ratings = document.getElementById("ratings0")
   ratings.textContent = "⭐" +value.results[0].vote_average.toFixed() + "/10";
}
function date1(value){
   const year1 = document.getElementById("year0")
   year1.textContent = value.results[0].release_date;
}
function getId1(value) {
   const url1 = "/about.html?id=";
   const oneCard = document.getElementById("cardOne");
   const full = value.results[0].id;
   const fullOne = url1+full;
   oneCard.href = fullOne;
}


function title2(value){
   const title2 = document.getElementById("title2")
   title2.textContent = value.results[1].title;
}
function ratings1(value){
   const ratings = document.getElementById("ratings1")
   ratings.textContent = "⭐" +value.results[1].vote_average.toFixed() + "/10";
}
function date2(value){
   const year1 = document.getElementById("year1")
   year1.textContent = value.results[1].release_date;
}
function getId2(value) {
    const url1 = "/about.html?id=";
   const oneCard = document.getElementById("cardTwo");
   const full = value.results[1].id;
   const fullOne = url1+full;
   oneCard.href = fullOne;
}


function title3(value){
   const title2 = document.getElementById("title3")
   title2.textContent = value.results[2].title;
}
function ratings2(value){
   const ratings = document.getElementById("ratings2")
   ratings.textContent = "⭐" +value.results[2].vote_average.toFixed() + "/10";
}
function date3(value){
   const year1 = document.getElementById("year2")
   year1.textContent = value.results[2].release_date;
}
function getId3(value) {
    const url1 = "/about.html?id=";
   const oneCard = document.getElementById("cardThree");
   const full = value.results[2].id;
   const fullOne = url1+full;
   oneCard.href = fullOne;
}

 
function title4(value){

   const title2 = document.getElementById("title4")
   title2.textContent = value.results[3].title;
}
function ratings3(value){
   const ratings = document.getElementById("ratings3")
   ratings.textContent = "⭐" +value.results[3].vote_average.toFixed() + "/10";
}
function date4(value){
    const year1 = document.getElementById("year3")
   year1.textContent = value.results[3].release_date;
}
function getId4(value) {
    const url1 = "/about.html?id=";
   const oneCard = document.getElementById("cardFour");
   const full = value.results[3].id;
   const fullOne = url1+full;
   oneCard.href = fullOne;
}


function title5(value){
   const title2 = document.getElementById("title5")
   title2.textContent = value.results[4].title;
}
function ratings4(value){
   const ratings = document.getElementById("ratings4")
   ratings.textContent =  "⭐" + value.results[4].vote_average.toFixed() + "/10";
}
function date5(value){
   const year1 = document.getElementById("year4")
   year1.textContent = value.results[4].release_date;
}
function getId5(value) {
    const url1 = "/about.html?id=";
   const oneCard = document.getElementById("cardFive");
   const full = value.results[4].id;
   const fullOne = url1+full;
   oneCard.href = fullOne;
}


function image(value){
   let url = "https://image.tmdb.org/t/p/w500/";
   let anotherUrl = url + value.results[0].poster_path;
   const img1 = document.getElementById("popularImg1");
   img1.src = anotherUrl;
}
function image2(value){
   let url = "https://image.tmdb.org/t/p/w500/";
   let anotherUrl = url + value.results[1].poster_path;
   const img1 = document.getElementById("popularImg2");
   img1.src = anotherUrl;
}
function image3(value){
   let url = "https://image.tmdb.org/t/p/w500/";
   let anotherUrl = url + value.results[2].poster_path;
   const img1 = document.getElementById("popularImg3");
   img1.src = anotherUrl;
}
function image4(value){
   let url = "https://image.tmdb.org/t/p/w500/";
   let anotherUrl = url + value.results[3].poster_path;
   const img1 = document.getElementById("popularImg4");
   img1.src = anotherUrl;
   
}
function image5(value){
  let url = "https://image.tmdb.org/t/p/w500/";
   let anotherUrl = url + value.results[4].poster_path;
   const img1 = document.getElementById("popularImg5");
   img1.src = anotherUrl;
}


async function apiFetcher2 () {
    const api = await fetch('https://api.themoviedb.org/3/movie/top_rated', options);
    const apiReady = await api.json();
      
      topRatedImage1(apiReady);
      topRatedImage2(apiReady);
      topRatedImage3(apiReady);
      topRatedImage4(apiReady);
      topRatedImage5(apiReady);
   
      topRatedTitle1(apiReady);
      topRatedTitle2(apiReady);
      topRatedTitle3(apiReady);
      topRatedTitle4(apiReady);
      topRatedTitle5(apiReady);

      topRatedYear1(apiReady);
      topRatedYear2(apiReady);
      topRatedYear3(apiReady);
      topRatedYear4(apiReady);
      topRatedYear5(apiReady);

      topRatedRatings1(apiReady);
      topRatedRatings2(apiReady);
      topRatedRatings3(apiReady);
      topRatedRatings4(apiReady);
      topRatedRatings5(apiReady);
   }
   apiFetcher2();
   // ----------Card1---------------
   function topRatedImage1 (value){
      let url = "https://image.tmdb.org/t/p/w500/";
      let anotherUrl = url + value.results[0].poster_path;
      const topRatedImg = document.getElementById("topRatedImg1");
      topRatedImg.src = anotherUrl;
   }
    function topRatedTitle1 (value){
      const title = document.getElementById("TopRatedTitle1");
      title.textContent = value.results[0].title;
    }
     function topRatedRatings1 (value){
      const ratings = document.getElementById("TopRatedRatings1")
      ratings.textContent = "⭐" +value.results[0].vote_average.toFixed() + "/10";
     }
      function topRatedYear1 (value){
         const year1 = document.getElementById("TopRatedYear1")
         year1.textContent = value.results[0].release_date;
      }

      // ----------Card2---------------
   function topRatedImage2 (value){
      let url = "https://image.tmdb.org/t/p/w500/";
      let anotherUrl = url + value.results[1].poster_path;
      const topRatedImg = document.getElementById("topRatedImg2");
      topRatedImg.src = anotherUrl;
   }
    function topRatedTitle2 (value){
      const title = document.getElementById("TopRatedTitle2");
      title.textContent = value.results[1].title;
    }
     function topRatedRatings2 (value){
      const ratings = document.getElementById("TopRatedRatings2")
      ratings.textContent = "⭐" +value.results[1].vote_average.toFixed() + "/10";
     }
      function topRatedYear2 (value){
         const year1 = document.getElementById("TopRatedYear2")
         year1.textContent = value.results[1].release_date;
      }

      // ----------Card3---------------
   function topRatedImage3 (value){
      let url = "https://image.tmdb.org/t/p/w500/";
      let anotherUrl = url + value.results[2].poster_path;
      const topRatedImg = document.getElementById("topRatedImg3");
      topRatedImg.src = anotherUrl;
   }
    function topRatedTitle3 (value){
      const title = document.getElementById("TopRatedTitle3");
      title.textContent = value.results[2].title;
    }
     function topRatedRatings3 (value){
      const ratings = document.getElementById("TopRatedRatings3")
      ratings.textContent = "⭐" +value.results[2].vote_average.toFixed() + "/10";
     }
      function topRatedYear3 (value){
         const year1 = document.getElementById("TopRatedYear3")
         year1.textContent = value.results[2].release_date;
      }

      // ----------Card4---------------
   function topRatedImage4 (value){
      let url = "https://image.tmdb.org/t/p/w500/";
      let anotherUrl = url + value.results[3].poster_path;
      const topRatedImg = document.getElementById("topRatedImg4");
      topRatedImg.src = anotherUrl;
   }
    function topRatedTitle4 (value){
      const title = document.getElementById("TopRatedTitle4");
      title.textContent = value.results[3].title;
    }
     function topRatedRatings4 (value){
      const ratings = document.getElementById("TopRatedRatings4")
      ratings.textContent = "⭐" +value.results[3].vote_average.toFixed() + "/10";
     }
      function topRatedYear4 (value){
         const year1 = document.getElementById("TopRatedYear4")
         year1.textContent = value.results[3].release_date;
      }

      // ----------Card5---------------
   function topRatedImage5 (value){
      let url = "https://image.tmdb.org/t/p/w500/";
      let anotherUrl = url + value.results[4].poster_path;
      const topRatedImg = document.getElementById("topRatedImg5");
      topRatedImg.src = anotherUrl;
   }
    function topRatedTitle5 (value){
      const title = document.getElementById("TopRatedTitle5");
      title.textContent = value.results[4].title;
    }
     function topRatedRatings5 (value){
      const ratings = document.getElementById("TopRatedRatings5")
      ratings.textContent = "⭐" +value.results[4].vote_average.toFixed() + "/10";
     }
      function topRatedYear5 (value){
         const year1 = document.getElementById("TopRatedYear5")
         year1.textContent = value.results[4].release_date;
      }

      async function movieSearch(value = "Rush hour") {
         const fetchApi = await fetch(`https://api.themoviedb.org/3/search/movie?query=${value}`, options);
         const fetchApiReady = await fetchApi.json()
         console.log(fetchApiReady);
         getId(fetchApiReady);
      }
      movieSearch();
     
      let timer;
      function inputListener(){
         const input = document.getElementById("input");
         input.addEventListener('input',(event)=>{
              clearTimeout(timer);
            timer = setTimeout(()=>{
            console.log(input.value)
            movieSearch(input.value);
           },0);
         })
      }
     inputListener();
       function getId (value){// FIX HERE IF NO SUGGESTIONS
   
       const movieId = value.results[0].id;
       const yha = document.getElementById("yose");
       const url1 = "/about.html?id=";
       const url2 = url1+value.results[0].id;
         yha.href = url2;
    //  console.log(movieId);
         
             const suggestions3 = document.getElementById("suggestions3");
       suggestions3.textContent = value.results[2].title;
       const suggestions3Link = document.getElementById("suggestions3Link")
       suggestions3.addEventListener("click",()=>{
         suggestions3Link.href = url1+ value.results[2].id;
       });

             const suggestions1 = document.getElementById("suggestions1");
       suggestions1.textContent = value.results[0].title; 
       const suggestions1Link = document.getElementById("suggestions1Link")
       suggestions1.addEventListener("click",()=>{
        suggestions1Link.href = url1+ value.results[0].id;
       })

      const suggestions2 = document.getElementById("suggestions2");
       suggestions2.textContent = value.results[1].title;
       const suggestions2Link = document.getElementById("suggestions2Link")
       suggestions2.addEventListener("click",()=>{
         suggestions2Link.href = url1+ value.results[1].id;
       })




     }
 function getPopularImg1 () {
  const img1 = document.getElementById("popularImg1");
 }
  function getPopularImg2 () {
  const img1 = document.getElementById("popularImg2");
 }
  function getPopularImg3 () {
  const img1 = document.getElementById("popularImg3");
 }
  function getPopularImg4 () {
  const img1 = document.getElementById("popularImg4");
 }
  function getPopularImg5 () {
  const img1 = document.getElementById("popularImg5");
 }
 function toggleEverything() {
   const button = document.getElementById("logoButton");
   button.addEventListener("click",()=>{
      alert(`I used lot of IDs for DOM Manipulation as well as
              for styling so specificity is doing its job when 
              I re style my page whenever the mode button is 
              toogled, Otherwise sorry I will definitely do better 
              on the comming projects!! 

              THERE IS LOT OF CODE FOR REFACTORING`)
   })
 }
 toggleEverything();