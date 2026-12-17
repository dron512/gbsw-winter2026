
public class Person {
  private int idx;
  private String name;
  private String gender;

//  public Person(){}
  public Person(int idx, String name, String gender) {
    this.idx = idx;
    this.name = name;
    this.gender = gender;
  }

  @Override
  public String toString() {
    return "Person{" +
        "idx=" + idx +
        ", name='" + name + '\'' +
        ", gender='" + gender + '\'' +
        '}';
  }
}
