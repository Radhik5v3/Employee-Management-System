import java.util.ArrayList;

public class Company {

    private String companyName;
    private ArrayList<Employee> employees = new ArrayList<>();
    private ArrayList<Department> departments = new ArrayList<>();
    private ArrayList<HRService> services = new ArrayList<>();

    public Company(String companyName) {
        this.companyName = companyName;
    }

    public void addEmployee(Employee emp) {
        employees.add(emp);
    }

    public void addDepartment(Department dept) {
        departments.add(dept);
    }

    public void addEmployeeToDepartment(int index, Employee emp) {
        if (index >= 0 && index < departments.size()) {
            departments.get(index).addEmployee(emp);
        } else {
            System.out.println("Invalid Department Index!");
        }
    }

    public void addService(HRService service) {
        services.add(service);
    }

    public void displayEmployees() {
        System.out.println("---- Employees List ----");
        for (Employee e : employees) {
            e.display();
        }
    }

    public void displayDepartments() {
        System.out.println("---- Departments List ----");
        for (Department d : departments) {
            d.displayDepartment();
        }
    }

    public void displayServices() {
        System.out.println("---- Services List ----");
        for (HRService s : services) {
            s.provideService();
        }
    }
}