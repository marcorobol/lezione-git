import mongoose from 'mongoose';
const { Schema, SchemaTypes } = mongoose;
mongoose.connect('mongodb://localhost:27017/easylib');

const Author = mongoose.model('Author', new Schema({
    name: String, // String
}) );
const author = await Author.create({"name": "Marco"});

const Book = mongoose.model('Book', new Schema({
    title: String, // String
    author: { type: Schema.Types.ObjectId, ref: 'Author' }
}) );
Book.create({title:"IS",author:author._id});

Book.find().populate("author").then( (books) => console.log(books) );