const button=document.getElementById("btn");
const lower=document.querySelector(".lower");

let quote=[
    "The only limit to our realization of tomorrow is our doubts of today. - Franklin D. Roosevelt",
    "In the middle of every difficulty lies opportunity. - Albert Einstein",
    "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Do not wait to strike till the iron is hot; but make it hot by striking. - William Butler Yeats",
    "The purpose of our lives is to be happy. - Dalai Lama",
    "Life is what happens when you're busy making other plans. - John Lennon",
    "Get busy living or get busy dying. - Stephen King",
    "You have within you right now, everything you need to deal with whatever the world can throw at you. - Brian Tracy",
    "Don't judge each day by the harvest you reap but by the seeds that you plant. - Robert Louis Stevenson"
  ];
  button.addEventListener('click',()=>{ 
    console.log("clicked");
    let random=Math.floor(Math.random()*quote.length);//random generate hua
    lower.textContent=quote[random];
  })
  