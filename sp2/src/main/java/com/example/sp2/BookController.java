package com.example.sp2;

import com.example.sp2.entity.Book;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin
public class BookController {
  Map<Integer, Book> books = new HashMap<>();
  int num = 1;

  @PostMapping("/addBook")
  public String addBook(@RequestBody Book book){
//    Book book = new Book(title, author, desc);
    books.put(num++, book);
    return "책을 등록 했습니다.";
  }

  @GetMapping("/books")
  public Map<Integer,Book> getBooks(){
    return books;
  }

}
