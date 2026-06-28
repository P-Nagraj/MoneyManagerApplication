import './index.css'
const MoneyDetails=props=>{
    const{balance,income,expenses}=props
    return(
         <ul className="money-details-list">
            <li className="money-card balance-card">
                <img
                    src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
                    alt="balance"
                    className="money-image"
                />
                 <div>
                    <p>Your Balance</p>
                    <p data-testid="balanceAmount">Rs {balance}</p>
                </div>
            </li>

            <li className="money-card income-card">
                <img
                    src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
                    alt="income"
                    className="money-image"
                />
                <div>
                    <p>Your Income</p>
                    <p data-testid="incomeAmount">Rs {income}</p>
                </div>
            </li>

            <li className="money-card expenses-card">
                <img
                    src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
                    alt="expenses"
                    className="money-image"
                />
                <div>
                    <p>Your Expenses</p>
                    <p data-testid="expensesAmount">Rs {expenses}</p>
                </div>
            </li>
        </ul>
    )
}
export default MoneyDetails