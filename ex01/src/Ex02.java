import java.util.HashMap;
import java.util.Map;

public class Ex02 {
  public static void main(String[] args) {
    // 기본 생성자 호출
    Person p1 = new Person(1, "홍길동", "남자");
    System.out.println(p1.toString());

    Person p2 = new Person(2, "김철희", "남자");
    System.out.println(p2.toString());

    Map<String,Person> map = new HashMap<>();
    map.put("사람1",p1);
    // 중복이 아니기 때문에 추가 됩니다.
    map.put("사람1",p2);

    System.out.println(map);

  }
}
