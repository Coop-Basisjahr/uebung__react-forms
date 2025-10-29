import { use, useState } from "react";
import EmployeeCard from "./components/EmployeeCard";

type FormType = {
    firstName: string;
    lastName: string;
    age: string;
    department: string;
}


type Department = "HR" | "IT" | "Marketing"
export type Employee = {
    id: number;
    firstName: string;
    lastName: string;
    age: number;
    department: Department;
}

function App() {

    const [form, setForm] = useState<FormType>({
        firstName: "",
        lastName: "",
        age: "",
        department: ""
    });

    const [employees, setEmployees] = useState<Employee[]>([]);


    const updateForm = (e: React.ChangeEvent<HTMLInputElement>) => setForm({
        ...form,
        [e.target.name]: e.target.value
    })

    const resetForm = () => {
        setForm({
            firstName: "",
            lastName: "",
            age: "",
            department: ""
        })
    }

    const addEmployee = (e: Employee) => {
        setEmployees([
            ...employees,
            e
        ])
    }

    const removeEmployee = (id: number) => {
        setEmployees(employees.filter(e => e.id != id))
    }

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const employee: Employee = {
            id: Math.random(),
            firstName: form.firstName,
            lastName: form.lastName,
            age: Number(form.age),
            department: form.department as Department
        };

        addEmployee(employee)

        resetForm();
    }

    return <>
        <h1>Mitarbeiterverwaltung</h1>
        <form onSubmit={onSubmit}>
            <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={updateForm}
                placeholder="Vorname"
                required />

            <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={updateForm}
                placeholder="Nachname"
                required />

            <input
                type="number"
                name="age"
                value={form.age}
                onChange={updateForm}
                placeholder="Alter"
                required />

            <input
                type="text"
                name="department"
                value={form.department}
                onChange={updateForm}
                placeholder="Abteilung"
                required />
            <input type="submit" value="Neuen Mitarbeiter erstellen" />
        </form>

        <div className="employee-container">
            {employees.map(e => <EmployeeCard
                key={e.id}
                employee={e}
                remove={() => removeEmployee(e.id)}
            />)}
        </div>
    </>
}

export default App
