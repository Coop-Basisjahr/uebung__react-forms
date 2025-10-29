import type { Employee } from "../App"

type EmployeeProps = {
    employee: Employee,
    remove: () => void;
}

export default function EmployeeCard({ remove, employee: {
    firstName,
    lastName,
    age,
    department
} }: EmployeeProps) {
    return <div className="employee-card" title="löschen" onClick={remove}>
        <span className="text-bold">{`${firstName} ${lastName}`}</span>, {age}<br />
        {department}
    </div>
}