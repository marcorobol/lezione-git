import express from 'express';
var app = express();

app.use(express.json());

app.use( function(req, res, next){
    console.log(req.url);
    next();
})

app.get('/books', function(req, res, next){
    res.send('Here are the books!');
});

app.post('/books', function(req, res){
    console.log(req.body);
    // database ...
    let newId = 123;
    res.status(201).location("/books/"+123).send();
});

app.get('/books/:id', function(req, res){
    console.log(req.params, req.params.id) // path parameters
    console.log(req.query) // query parameters
    console.log(req.headers) // header parameters
    console.log(req.url)
    res.send('Here is a book!');
});

// app.get('/image.png', function(req, res){
//     res.sendFile.
// });

app.listen(3000, function() {
    console.log('Server running on port ', 3000);
});