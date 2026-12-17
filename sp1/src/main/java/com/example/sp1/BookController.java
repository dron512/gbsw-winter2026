package com.example.sp1;

import io.swagger.v3.oas.annotations.Operation;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class BookController {

  // 전체 hashmap 저장된 책들 보여주기
  @GetMapping("/books")
  @Operation(summary = "책 목록 조회", description = "저장된 책 목록을 조회하는 기능")
  public String getBooks() {
    return "책 목록을 보여주는 기능";
  }
  // 책을 등록하는 기능
  @PostMapping("/addBook")
  public String addBook() {
    return "책을 등록하는 기능";
  }


}
