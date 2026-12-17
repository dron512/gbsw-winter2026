'use client';

import {useEffect, useState} from "react";

export default function AddBook(){
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [desc, setDesc] = useState("");
  const [books, setBooks] = useState([
    {title: "제목제목111", author: "저자111", desc: "설명111"},
    {title: "제목제목222", author: "저자222", desc: "설명222"},
  ]);

  const addBook = async () => {
    const book = {title, author, desc};
    try {
      await fetch("http://localhost:8080/addBook",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(book)
        }
      );
      console.log("등록성공");
    } catch (error) {
      console.log("등록에러");
    }
  }
  const getBooks = async () => {
    try {
      const res = await fetch("http://localhost:8080/books");
      const books = await res.json();
      setBooks(Object.values(books)); // 객체로 담겨져 있는것을 배열로 변경...
      console.log('arr',books);
    } catch (error) {
      console.log(error);
    }
  }
  // 화면 다 보여주고 나면 -> getBooks함수 호출해달라..
  useEffect(() => {
    getBooks();
  }, [])

  return (
    <div>
      <h1>BOOK</h1>
      <div>
        <h2>등록</h2>
        제목 <input className={"border"} type="text" name="title"
                  value={title}
                  placeholder="제목을 작성하세요"
                  onChange={(e) => {
                    setTitle(e.target.value)
                  }}/><br/>
        저자 <input className={"border"} type="text" name="author"
                  value={author}
                  placeholder="저자를 작성하세요"
                  onChange={(e) => {
                    setAuthor(e.target.value)
                  }}/><br/>
        설명 <input className={"border"} type="text" name="desc"
                  value={desc}
                  placeholder="설명 작성하세요"
                  onChange={(e) => {
                    setDesc(e.target.value)
                  }}/><br/>
        <button className={"bg-blue-400 p-3 m-3 rounded-lg text-white"}
                style={{cursor: "pointer"}}
                onClick={addBook}>등록하기</button>
        {
          books.map((book,index) => {
            return (
              <ul key={index}>
                <li>책제목 {book.title}</li>
                <li>책저자 {book.author}</li>
                <li>책설명 {book.desc}</li>
              </ul>
            )
          })
        }
      </div>
    </div>
  );
}