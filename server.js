const express = require('express');

const app = express()





app.get('/', (req,res) => {
  res.send('Hello World')
})



app.get('/greetings/:username', (req, res) => {
  const username = req.params.username
  res.send(`Hello there, ${username}`)

})


app.get('/roll/:number', (req, res) => {
  const number = parseInt(req.params.number);
  if (isNaN(number)) {
    return res.send('You must specify a number');
  }
  const result = Math.floor(Math.random() * (number + 1));
  res.send(`You rolled a ${result}.`)
});


app.get('/collectibles/:index', (req, res) => {
  const index = parseInt(req.params.index);
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

  if (isNaN(index) || index < 0 || index >= collectibles.length) {
    return res.send('This item is not yet in stock. Check back soon!');
  }
  res.send(`So you want the ${collectibles[index].name} for ${collectibles[index].price}`);
})


app.listen(3000, () => {
  console.log('Server is running on port 3000')
})





app.get('/shoes', (req, res) => {
  const price = parseFloat(req.query.price);
  const type = req.query.type;

  const shoes = [
    { name: "Birkenstocks", price: 50, type: "sandal" },
    { name: "Air Jordans", price: 500, type: "sneaker" },
    { name: "Air Mahomeses", price: 501, type: "sneaker" },
    { name: "Utility Boots", price: 20, type: "boot" },
    { name: "Velcro Sandals", price: 15, type: "sandal" },
    { name: "Jet Boots", price: 1000, type: "boot" },
    { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];

  const filtered = shoes.filter(shoe => {
    return (!isNaN(price) ? shoe.price <= price : true) &&
           (type ? shoe.type.toLowerCase() === type.toLowerCase() : true);
  });

  res.send(filtered);
});