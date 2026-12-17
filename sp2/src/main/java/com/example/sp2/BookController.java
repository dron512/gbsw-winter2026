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

  // 수정...
  // @RequestParam -> url ?aa=10&bb=30
  // @RequestBody -> json {"aa":10, "bb":30}
  // @PathVariable -> url /updateBook/10
  @PutMapping("/updateBook/{id}")
  public String updateBook(@PathVariable int id, @RequestBody Book book){
    System.out.println("수정할 책 번호 : " + id);
    books.put(id, book);
    // 키값이 중복되게 되면 수정이고...
    // 키값 중복 안되면 새로 생성...
    return "책을 수정 했습니다.";
  }

  // 삭제...
  @DeleteMapping("/deleteBook/{id}")
  public String deleteBook(@PathVariable int id){
    books.remove(id);
    return "책을 삭제 했습니다.";
  }

}
