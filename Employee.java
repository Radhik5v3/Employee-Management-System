public class Employee extends Person {

    private String address;
    private int age;
    private String position;
    private double salary;

    public Employee(int id, String name, String contact,
                    String address, int age,
                    String position, double salary) {

        super(id, name, contact);
        this.address = address;
        this.age = age;
        this.position = position;
        this.salary = salary;
    }

    @Override
    public void display() {
        super.display();
        System.out.println("Address: " + address);
        System.out.println("Age: " + age);
        System.out.println("Position: " + position);
        System.out.println("Salary: " + salary);
        System.out.println();
    }
}