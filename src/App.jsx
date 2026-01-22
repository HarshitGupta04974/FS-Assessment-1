import { useState } from "react"
export default function App() {
  const[title,setTitle]=useState("");
  const[expense,setExpense]=useState([]);
  const [amount, setAmount] = useState("")
  const[category,setCategory]=useState("");
  const [filter, setFilter] = useState("All")
  const addExpense=(e)=>{
    e.preventDefault();
    if(!title || !amount || !category) return;

    const newExpense={
      id:Date.now(),
      title,
      amount:parseFloat(amount),
      category
    };
    setExpense([...expense,newExpense])
    setTitle("");
    setAmount("");
    setCategory("");
  };
  const deleteExpense=(id)=>{
    setExpense(expense.filter((exp)=>exp.id!==id));
  };
  const filterExpense = filter === "All" || filter === "" 
  ? expense 
  : expense.filter((exp) => 
      exp.category.toLowerCase().includes(filter.toLowerCase())
    );

  const total=filterExpense.reduce((sum,exp)=>sum+exp.amount,0);
  return(
    <>
    <div>
      <form onSubmit={addExpense}>
        <input type="text" 
        placeholder="What thing you purchased?"
        value={title}
        onChange={(e) =>setTitle(e.target.value)} />
        <input
        type="number" 
        placeholder="What is the amount?"
        value={amount}
        onChange={(e)=>setAmount(e.target.value)} />
        <input type="text"
        placeholder="What is the category?"
        value={category}
        onChange={(e)=>setCategory(e.target.value)} />
        <button type="submit">Add Expense</button>
      </form>
    </div>
    <div>
      <p>Filter by Category</p>
      <input type="text" placeholder="Type of Category" 
      onChange={(e)=>setFilter(e.target.value)}/>
    </div>
    <ul>
      {filterExpense.map((exp)=>(
        <li key={exp.id}>
          {exp.title}-${exp.amount} ({exp.category})
          <button onClick={()=>deleteExpense(exp.id)}>Delete</button>
        </li>
      ))}
    </ul>
    <h2>Total Spent:${total}</h2>
    </>
  );
}

