const express=require("express");
const app=express();
let port=3000;
app.listen(port,()=>{
    console.log(`app is listening on ${port}`);
});


let Book=[{
    id:111,
    title:"chemistry book",
    author:"abzogi",
    year:1998
},
{
  id:222,
    title:"physics book",
    author:"jj tomson",
    year:1998  
}
]

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.post("/take",(req,res)=>{
    let{title,author,year}=req.body;
   console.log("hello guys");
    res.send(`newly created book object ${title+ author, year}`);
});

app.get("/fetch",(req,res)=>{
//console.log(Book);
res.send(Book);
});

app.get("/search",(req,res)=>{
let{id}=req.body;
const match=Book.find(m=>m.id==id);
console.log("hii");
if(match){
    res.send({  
        message:"id matched sucessfully",
        data:match
    });
}
else{
    res.send({
        message:"not matched id"
    });
}

});



app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const initialLength = Book.length;

  Book = Book.filter(book => book.id !== id);

  if (books.length < initialLength) {
    res.json({ message: `Book with ID ${id} deleted successfully.` });
  } else {
    res.status(404).json({ message: "Book not found." });
  }
});



app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author, year } = req.body;

  let updatedBook = null;

  Book = Book.map(book => {
    if (book.id ==id) {
      book = {
        ...book,
        title: title || book.title,
        author: author || book.author,
        year: year || book.year
      };
      updatedBook = book;
    }
    return book;
  });

  if (updatedBook) {
    res.json(updatedBook);
  } else {
    res.status(404).json({ message: "Book not found." });
  }
});
