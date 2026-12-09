import ejs from 'ejs';

let people = ['geddy', 'neil', 'alex'];
let html = ejs.render('<%= people.join(", "); %>', {people});
console.log(html);