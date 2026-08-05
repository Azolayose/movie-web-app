const rel1 = window.location.search;
const rel2 = new URLSearchParams(rel1);
const id = rel2.get("id");
 let url = "https://image.tmdb.org/t/p/w500/";
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZjU2YjRhN2I4NTkxYzBiYTgyOTZjNGRiN2QwNmU0NyIsIm5iZiI6MTc4Mzc4MjkyNC45NjEsInN1YiI6IjZhNTI1ZTBjZWZhNzZmYWJhMTgxNzIzZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.WYebIzmFY00IB7JtMnjXXD29dXGrl9pGWenaN0UV68s'
  }
};
async function getApi() {
  const api = await fetch(`https://api.themoviedb.org/3/movie/${id}`,options);
  const readyApi = await api.json();
  
  getGenre1(readyApi);
  getGenre2(readyApi);
  getGenre3(readyApi);
  overview(readyApi);
  title(readyApi);
  //------------------------------
  ratings(readyApi)
  date(readyApi)
  duration(readyApi)
   bigImage (readyApi)
   getTagLine(readyApi)
  console.log(readyApi )
}
getApi();

function getTagLine(value) {
  const tagLine = document.getElementById("aboutTitle");
  tagLine.textContent = value.tagline;
  
}
function bigImage (value) {
  const profile = document.getElementById("profile");
  const fullURL = url + value.poster_path;
  profile.src = fullURL;
}
function getGenre1(value) {
  const genre1 = document.getElementById("genre1");
  genre1.textContent = value.genres[0].name;
}
function getGenre2(value) {
  const genre1 = document.getElementById("genre2");
  genre1.textContent = value.genres[1].name;
}
function getGenre3(value) {
  const genre1 = document.getElementById("genre3");
 // genre1.textContent = value.genres[2].name;
}
function title(value) {
  const genre1 = document.getElementById("movieTitle");
  genre1.textContent = value.title;
}
function overview(value) {
  const genre1 = document.getElementById("overview");
  genre1.textContent = value.overview;
}
function ratings(value) {
  const genre1 = document.getElementById("ratings");
  genre1.textContent = "⭐" + value.vote_average.toFixed() + "/10";
}
function date(value) {
  const genre1 = document.getElementById("date");
  genre1.textContent = value.release_date;
}
function duration(value) {
  const genre1 = document.getElementById("duration");
  genre1.textContent = value.runtime + "min";
}

async function credits() {
  const creditsApi = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits`,options);
  const creditsApiReady = await creditsApi.json();

  castName(creditsApiReady);
  castJob(creditsApiReady);
  castProfile(creditsApiReady);

  console.log(creditsApiReady);
}
credits();

// CAST NAMES

function castName(value){
   const name1 = document.getElementById("castName1");
   name1.textContent = value.cast[0].name;

   const name2 = document.getElementById("castName2");
   name2.textContent = value.cast[1].name;

   const name3 = document.getElementById("castName3");
   name3.textContent = value.cast[2].name;

   const name4 = document.getElementById("castName4");
   name4.textContent = value.cast[3].name;

   const name5 = document.getElementById("castName5");
   name5.textContent = value.cast[4].name;

   const name6 = document.getElementById("castName6");
   name6.textContent = value.cast[5].name;
}

// CAST JOBS

function castJob(value) {
   const job1 = document.getElementById("castJob1");
   job1.textContent = value.cast[0].known_for_department;
   
   const job2 = document.getElementById("castJob2");
   job2.textContent = value.cast[1].known_for_department

   const job3 = document.getElementById("castJob3");
   job3.textContent = value.cast[2].known_for_department;

   const job4 = document.getElementById("castJob4");
   job4.textContent = value.cast[3].known_for_department;

   const job5 = document.getElementById("castJob5");
   job5.textContent = value.cast[4].known_for_department;

   const job6 = document.getElementById("castJob6");
   job6.textContent = value.cast[5].known_for_department;
}

// CAST PROFILES

function castProfile (value){
  const profile1 = document.getElementById("profile1")
  profile1.src = url + value.cast[0].profile_path;
 
  const profile2 = document.getElementById("profile2")
  profile2.src = url +value.cast[1].profile_path;

  const profile3 = document.getElementById("profile3")
  profile3.src = url +value.cast[2].profile_path;

  const profile4 = document.getElementById("profile4")
  profile4.src = url +value.cast[3].profile_path;

  const profile5 = document.getElementById("profile5")
  profile5.src = url +value.cast[4].profile_path;

  const profile6 = document.getElementById("profile6")
  profile6.src = url +value.cast[5].profile_path;
}

// API FOR REVIEWS

async function getReviewAPI() {
  const reviewApi = await fetch(`https://api.themoviedb.org/3/movie/${id}/reviews`,options);
  const reviewApiReady = await reviewApi.json();
 // FUNCTION CALLING
   getReviewImages(reviewApiReady);
   reviewName (reviewApiReady);
   getReviewContent(reviewApiReady)
   getReviewRatings(reviewApiReady);

  console.log(reviewApiReady);
}
getReviewAPI()

// RIVIEW NAMES

function reviewName (value) {
  const reviewName1 = document.getElementById("reviewName1");
  reviewName1.textContent = value.results[0].author;

  const reviewName2 = document.getElementById("reviewName2");
  reviewName2.textContent = value.results[1].author;
}

// REVIEW CONTENT

function getReviewContent(value) {
    const reviewContent1 = document.getElementById("reviewContent1");
    reviewContent1.textContent = value.results[0].content;

    const reviewContent2 = document.getElementById("reviewContent2");
    reviewContent2.textContent = value.results[1].content;
}

// REVIEW IMAGES

function getReviewImages (value){
   const reviewImg1 = document.getElementById("reviewImg1");
   let it1 = value.results[0].author_details.avatar_path;
   let testIt1 = /https/i;
   if (testIt1.test(it1) === false);
   {
   let cookingUrl = url + it1;
   reviewImg1.src = cookingUrl;
   }
   if (testIt1.test(it1) === true)
   {
   let doneUrl1 = it1.slice(1);
   reviewImg.src = doneUrl1;
   }
   //-----------------Img2----------------------

   const reviewImg2 = document.getElementById("reviewImg2");
   let it2 = value.results[1].author_details.avatar_path;
   let testIt2 = /https/i;
   if (testIt2.test(it2) === false);
   {
   let cookingUrl = url +  it2;
   reviewImg2.src = cookingUrl;
   }
   if (testIt2.test(it2) === true)
   {
   let doneUrl2 = it2.slice(1);
   reviewImg2.src = doneUrl2;
   }

   if(it2 === null){
      reviewImg2.src = "https://www.zuckermanlaw.com/wp-content/uploads/whistleblowing/anonymous-sec-whistleblower.jpg"
   }
      if(it1 === null){
      reviewImg1.src = "https://www.zuckermanlaw.com/wp-content/uploads/whistleblowing/anonymous-sec-whistleblower.jpg"
   }

}

//REVIEW RATINGS 

function getReviewRatings(value) {
    const reviewRatings1 = document.getElementById("reviewRatings1");
    reviewRatings1.textContent = "⭐" + value.results[0].author_details.rating.toFixed() + "/10";

    const reviewRatings2 = document.getElementById("reviewRatings2");
    reviewRatings2.textContent = "⭐" + value.results[1].author_details.rating.toFixed() + "/10";
}


 async function  videoFetcher () {
    const video = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos`, options);
    const videoReady = await video.json();
    getKey(videoReady);
    console.log(videoReady);
 }
 videoFetcher();
 function getKey (value) {
  const watch = document.getElementById("watch");
  const myArray = [];
  for(let i = 0; i < value.results.length; i++){
      
     if (value.results[i].type === "Trailer" | "Clip" ){
      myArray.push( value.results[i].key);
    }
    else{
      watch.tagName = "Trailer not available"
    }
  }
  const youTube = `https://www.youtube.com/embed/${myArray[0]}`
  watch.src = youTube

 }

   
 function expandButton() {
 const button = document.getElementById("expandButton1");
 button.addEventListener("click",()=>{
    const expanded = document.getElementById("reviewContent1");
    expanded.classList.toggle("expanded");

    if(expanded.classList.contains('expanded'))
    {
      button.textContent = "Read Less";
    }
    else{
      button.textContent = "Read More"
    }
 })
}
 expandButton();
 function expandButton2() {
  const button = document.getElementById("expandButton2");
  button.addEventListener("click",()=>{
    const content2 = document.getElementById("reviewContent2");
    content2.classList.toggle("expanded");
    if(content2.classList.contains("expanded")){
      button.textContent = "Read Less";
    }
    else{
      button.textContent = "Read More";
    }
  })
 
}
 expandButton2();