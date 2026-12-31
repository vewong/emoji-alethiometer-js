//try getting from emoji-api.com
const res = await fetch('https://emoji-api.com/emojis');
const emojis = await res.json();
//var emojiArray = emojis.map((e) => e.character).join('');

export default emojis;