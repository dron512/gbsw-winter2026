import java.util.HashMap;

public class Ex01 {
  public static void main(String[] args) {
    HashMap<Integer,String> map = new HashMap<>();
    map.put(1,"홍길동");
    map.put(2,"김철수");

    System.out.println(map);
    System.out.println(map.get(1));
    System.out.println(map.size());

    map.put(1,"박영희");
    System.out.println(map);

    map.put(3,"이철희");
    System.out.println(map);
    System.out.println(map.size());
  }
}
