import Expenseform from "../components/Expenseform";
import { useTheme } from "../context/ThemeContext";

export default function AddExpensepage() {
    const { theme } = useTheme();

    return (
        <main className={`add-expense-page ${theme}`}>
            <Expenseform />
        </main>
    );
}