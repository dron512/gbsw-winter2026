package com.example.sp1;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

/*
    BookController.java
    HashMap<String,String> data = new HashMap();
    /add 책을 추가 1 이순신
                 2 김철수
    /get 책을 조회
 */

@RestController
@CrossOrigin
public class MainController {
  Map<String,String> data = new HashMap();

  @GetMapping("/aa")
  public String aa() {
    return "Hello World!";
  }

  @GetMapping("/bb")
  public String bb(){
    return "bb world";
  }

  @GetMapping("/defaultmap")
  public Map<String,String> defaultmap(){
    return data;
  }

  @PostMapping("/addData")
  public String addData(){
    data.put("3","박영희");
    return "데이터 추가 완료";
  }

  @GetMapping("/map")
  public Map<String,String> map(){
    data.put("1", "홍길동");
    data.put("2", "김철수");
    return data;
  }

}
