import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        Company company = new Company("ABC Company");

        while (true) {

            System.out.println("\n===== EMPLOYEE MANAGEMENT SYSTEM =====");
            System.out.println("1. Add Employee");
            System.out.println("2. View Employees");
            System.out.println("3. Add Department");
            System.out.println("4. View Departments");
            System.out.println("5. Assign Employee to Department");
            System.out.println("6. Add HR Service");
            System.out.println("7. View Services");
            System.out.println("8. Exit");

            System.out.print("Choose option: ");
            int choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {

                case 1:
                    System.out.print("Enter ID: ");
                    int id = sc.nextInt();
                    sc.nextLine();

                    System.out.print("Enter Name: ");
                    String name = sc.nextLine();

                    System.out.print("Enter Contact: ");
                    String contact = sc.nextLine();

                    System.out.print("Enter Address: ");
                    String address = sc.nextLine();

                    System.out.print("Enter Age: ");
                    int age = sc.nextInt();
                    sc.nextLine();

                    System.out.print("Enter Position: ");
                    String position = sc.nextLine();

                    System.out.print("Enter Salary: ");
                    double salary = sc.nextDouble();

                    Employee emp = new Employee(id, name, contact, address, age, position, salary);
                    company.addEmployee(emp);

                    System.out.println("Employee Added Successfully!");
                    break;

                case 2:
                    company.displayEmployees();
                    break;

                case 3:
                    System.out.print("Enter Department ID: ");
                    int deptId = sc.nextInt();
                    sc.nextLine();

                    System.out.print("Enter Department Name: ");
                    String deptName = sc.nextLine();

                    Department dept = new Department(deptId, deptName);
                    company.addDepartment(dept);

                    System.out.println("Department Added Successfully!");
                    break;

                case 4:
                    company.displayDepartments();
                    break;

                case 5:
                    System.out.print("Enter Department Index: ");
                    int index = sc.nextInt();
                    sc.nextLine();

                    System.out.print("Enter Employee ID: ");
                    int empId = sc.nextInt();
                    sc.nextLine();

                    System.out.print("Enter Name: ");
                    String empName = sc.nextLine();

                    System.out.print("Enter Contact: ");
                    String empContact = sc.nextLine();

                    System.out.print("Enter Address: ");
                    String empAddress = sc.nextLine();

                    System.out.print("Enter Age: ");
                    int empAge = sc.nextInt();
                    sc.nextLine();

                    System.out.print("Enter Position: ");
                    String empPosition = sc.nextLine();

                    System.out.print("Enter Salary: ");
                    double empSalary = sc.nextDouble();

                    Employee emp2 = new Employee(
                            empId,
                            empName,
                            empContact,
                            empAddress,
                            empAge,
                            empPosition,
                            empSalary
                    );

                    company.addEmployeeToDepartment(index, emp2);

                    System.out.println("Employee Assigned Successfully!");
                    break;

                case 6:
                    System.out.print("Enter Service ID: ");
                    int serviceId = sc.nextInt();
                    sc.nextLine();

                    System.out.print("Enter Service Name: ");
                    String serviceName = sc.nextLine();

                    System.out.print("Enter Description: ");
                    String desc = sc.nextLine();

                    HRService service = new HRService(serviceId, serviceName, desc);
                    company.addService(service);

                    System.out.println("Service Added Successfully!");
                    break;

                case 7:
                    company.displayServices();
                    break;

                case 8:
                    System.out.println("Exiting System...");
                    sc.close();
                    System.exit(0);

                default:
                    System.out.println("Invalid Choice!");
            }
        }
    }
}
