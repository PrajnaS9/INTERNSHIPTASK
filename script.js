function getGrade(score) {
    if (score >= 90 && score <= 100) {
        return "A";
    } else if (score >= 70) {
        return "B";
    } else if (score >= 60) {
        return "C";
    } else if (score >= 50) {
        return "D";
    } else {
        return "F";
    }
}

console.log(getGrade(85)); // Example



// const users = [
//  { id:1, name:"A", salary:20000 },
//  { id:2, name:"B", salary:50000 }
// ];

// // Increase salary by 10%
// const updated = users.map(user => ({
//     user,
//     salary: user.salary * 1.10
// }));

// // Highest salary
// const highest = Math.max(users.map(u => u.salary));

// // Filter > 30000
// const filtered = users.filter(u => u.salary > 30000);

// console.log(updated);
// console.log(highest);
// console.log(filtered);



// let expenses = [
//     { id: 1, title: "Food", amount: 500, category: "Food" },
//     { id: 2, title: "Travel", amount: 1000, category: "Travel" }
// ];

// //  Add Expense
// function addExpense(title, amount, category) {
//     const newExpense = {
//         id: expenses.length + 1,
//         title,
//         amount,
//         category
//     };
//     expenses.push(newExpense);
// }

// //  List All Expenses
// function listExpenses() {
//     console.log("All Expenses:");
//     expenses.forEach(exp => {
//         console.log(`${exp.id} | ${exp.title} | ${exp.amount} | ${exp.category}`);
//     });
// }

// //  Total Expense
// function getTotalExpense() {
//     const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
//     console.log("Total Expense:", total);
// }

// //  Filter by Category
// function filterByCategory(category) {
//     const filtered = expenses.filter(exp => exp.category === category);
//     console.log("Filtered Expenses:");
//     console.log(filtered);
// }

// //  Delete Expense by ID
// function deleteExpense(id) {
//     expenses = expenses.filter(exp => exp.id !== id);
// }

// //  Usage
// addExpense("Shopping", 2000, "Shopping");
// listExpenses();
// getTotalExpense();
// filterByCategory("Food");
// deleteExpense(1);
// listExpenses();


// const students = [
//     { name: "Rahul", marks: 78 },
//     { name: "Aman", marks: 35 },
//     { name: "Neha", marks: 90 },
//     { name: "Priya", marks: 60 },
//     { name: "Kiran", marks: 40 }
// ];

// //  Total Marks
// const totalMarks = students.reduce((sum, s) => sum + s.marks, 0);

// //  Average
// const average = totalMarks / students.length;

// //  Highest Scorer
// const highest = students.reduce((max, s) => 
//     s.marks > max.marks ? s : max
// );

// //  Pass / Fail (>= 40)
// const result = students.map(s => ({
//     ...s,
//     status: s.marks >= 40 ? "Pass" : "Fail"
// }));

// //  Output
// console.log("Students:", students);
// console.log("Total Marks:", totalMarks);
// console.log("Average:", average);
// console.log("Highest Scorer:", highest);
// console.log("Result:", result);