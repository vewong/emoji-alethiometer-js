// array of emoji ranges
var emojis;

async function main() {
  //call the import module the calls the emoji-api.com.... API
  const tempEmojis = await import("./module.js");

  emojis = tempEmojis.default;
}

main();

//array of random phrases to "start" the alethiometer
var submitPhrases = [
  "Spin the dial...", "Gaze into the emojiometer", "Ask your question...", "Ask the emoji-ometer!"
];

var maxEmojis = 10;
var minEmojis = 8;
var emojiCollection = [];
var tempListItems = [];
var body = document.getElementsByTagName('body')[0];

function divineEmojis()
{ 
  var thisp = document.createElement('p');
  thisp.className = "emojis";
  tempListItems.push(thisp);
  var emojicount = getRandomInt(minEmojis, maxEmojis);
  
  for (var i = 0; i < emojicount; i++)
  {
    var emojisLength = emojis.length;
    console.log("emoji struct size???: " + emojisLength);
    var emojiRandomValue = getRandomInt(0, emojisLength);
    var nextemoji = emojis[emojiRandomValue];
    var nextEmojiCharacter = nextemoji.character;
    
    if (coinFlip())
    {
      //if the coin flip succeeds, add a new paragraph element with a new emoji
      thisp = document.createElement('p');
      thisp.className = "emojis";
      tempListItems.push(thisp);
    
      thisp.innerHTML = nextEmojiCharacter;

      body.appendChild(thisp);
    }
    else {
      //if the coin flip fails, add the emoji to the last paragraph element
      thisp.innerHTML = thisp.innerHTML + " " + nextEmojiCharacter;
    }
  }
}

function submit()
{
  //clear out vars from last time this ran
  var emojicount = 0;
  for (var i = 0; i < tempListItems.length; i++)
    {
      tempListItems[i].remove();
    }
  //clear out text from last time this ran
  document.getElementById('quest').value=null;
  document.getElementById('submit').value=null;
  document.getElementById('submit').value=submitPhrases[getRandomInt(0, submitPhrases.length)];
  
  setTimeout(divineEmojis, 300);
}

function getRandomInt(min, max) 
{
  min = Math.ceil(min);
  max = Math.floor(max);
  console.log("min: " + min + ", max: " + max);

  var randomResult = Math.floor(Math.random() * (max - min)) + min; //The maximum is exclusive and the minimum is inclusive and the minimum is inclusive 
  console.log("random: " + randomResult);
  return randomResult;
}

function coinFlip()
{
  if (Math.random() > 0.75) return true;
  else return false;
}