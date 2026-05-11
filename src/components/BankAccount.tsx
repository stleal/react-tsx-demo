import { useState } from "react";

interface Transaction {
  id: number;
  type: 'Deposit' | 'Withdrawal';
  amount: number;
  date: string;
}

function BankAccount() {
  const [transactionAmountInput, setTransactionAmountInput] = useState('');
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const processTransaction = () => {
    const amount = Number(transactionAmountInput);

    if (Number.isNaN(amount)) {
      return;
    }

    setBalance(() => balance + amount);
    setTransactions((prevTransactions) => [
      ...prevTransactions,
      {
        id: Date.now(),
        type: amount < 0 ? 'Withdrawal' : 'Deposit',
        amount: amount,
        date: new Date().toLocaleString(),
      },
    ]);
    setTransactionAmountInput('');
  }
  return (
    <div>
      <div>
        <h2>Bank Account Simulator</h2>
        <p>Here you can deposit, withdraw, and view transaction history.</p>
        <label>Transaction Amount </label><input type="number" id="transactionAmount" value={transactionAmountInput} onChange={(e) =>
          setTransactionAmountInput(e.target.value)}/><br/>
        <button onClick={processTransaction}>Process Transaction</button>
        <p>Current Balance: { balance }</p>
        <h3>Transaction History</h3>
        {
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {transactions.map((transaction) => (
              <li key={transaction.id} style={{ marginBottom: '10px' }}>
                {transaction.date} - {transaction.type} : ${transaction.amount.toFixed(2)}
              </li>
            ))}
          </ul>
        }
      </div>
    </div>
  );
}

export default BankAccount;