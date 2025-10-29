import { useState } from "react";
import EmployeeCard from "./components/EmployeeCard";

type Department = "HR" | "IT" | "Marketing"
export type Employee = {
    id: number;
    firstName: string;
    lastName: string;
    age: number;
    department: Department;
}

// TODO: Type für das Formularobjekt erstellen

function App() {

    // TODO: Initiales Formularobjekt erstellen

    const [employees, setEmployees] = useState<Employee[]>([]);


    const updateForm = (e: React.ChangeEvent<HTMLInputElement>) => {
        // TODO: Formularobjekt aktualisieren
    }

    const resetForm = () => {
        // TODO: Formularobjekt zurücksetzen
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

        // TODO: 1. Neuen Employee mit dem richtigen Typ erstellen.
        // TODO: 2. Employee hinzufügen mit `addEmployee()`
        // TODO: 3. Formular zurücksetzen mit `resetForm()`
    }

    return <>
        <h1>Mitarbeiterverwaltung</h1>
        {/* TODO: Formular erstellen mit allen Feldern vollsändig erstellen und korrekt mit dem Formularobjekt verknüpfen. */}
        {/* TODO: `onSubmit()` aufrufen, wenn das Formular abgesendet wird.  */}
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
