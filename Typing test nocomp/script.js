const typingText=document.querySelector(".typing-text p")
const input=document.querySelector(".wrapper .input-text")
const time=document.querySelector(".time span b")
const mmistake=document.querySelector(".mistake span")
const npm=document.querySelector(".wpm span")
const cpm=document.querySelector(".cpm span")
const btn=document.querySelector(".btn")

function loadParagraph(){
const paragraph=["Cozy Cafe: The aroma of freshly brewed coffee","filled the air, mingling with the soft hum of conversations. Sunlight streamed through the large windows, casting a warm glow on the wooden tables and vintage decor. A barista skillfully crafted lattes behind the counter, adding to the inviting atmosphere of the cozy cafe.",

    "Silent Library: The library was a sanctuary of silence," ,"with rows upon rows of books lining the shelves. The faint rustle of pages turning and the soft footsteps of patrons were the only sounds. Sunlight filtered through the tall windows, illuminating the cozy reading nooks scattered throughout the room.",
    
   " Morning Dew: The grass was covered in a delicate layer ","of morning dew, glistening like tiny diamonds in the first light of dawn. Birds chirped cheerfully from the treetops, welcoming the new day. The world felt fresh and full of possibilities, with the promise of a new beginning in every drop of dew",
    
   " Winter Chill: The air was crisp and cold, with a biting"," wind that stung the cheeks. Snowflakes drifted gently from the sky, covering everything in a blanket of white. The world seemed still and quiet, as if holding its breath in anticipation of the beauty that winter brings",
    
    "Desert Mirage: The sun blazed high in the sky, casting"," shimmering heat waves over the vast expanse of sand. Distant dunes appeared to dance in the heat, creating the illusion of a mirage. The desert was a place of extremes, where the harshness of the environment was matched only by its stark beauty."];


    const randomIndex=Math.floor(Math.random()*paragraph.length);
    typingText.innerHTML="";
    for(const char of paragraph[randomIndex]){
        console.log(char);
        typingText.innerHTML =<span>${char}</span>
       
    }typingText.querySelectorAll('span')[0].classList.add('active');
}
