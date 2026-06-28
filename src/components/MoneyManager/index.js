import {Component} from 'react';
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import {v4 as uuidv4} from 'uuid'
import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component{
    state={titleInput:'',amountInput:'',optionId:transactionTypeOptions[0].optionId,transactionList:[]}

    onChangeTitle=(e)=>{
        this.setState({
            titleInput:e.target.value
        })
    }
    onChangeAmount=(e)=>{
        this.setState({
            amountInput:e.target.value
        })
    }
    onChangeOption=(e)=>{
        this.setState({
            optionId:e.target.value
        })
    }
    addTransaction=e=>{
        e.preventDefault()
        const{titleInput,amountInput,optionId}=this.state
        if(titleInput===''||amountInput===''){
            return
        }
        const type=transactionTypeOptions.find(each=>each.optionId===optionId).displayText
            const newTransaction = {
                id: uuidv4(),
                title: titleInput,
                amount: parseInt(amountInput),
                type,
                optionId,
            }
            this.setState(prevState=>({
                transactionList:[...prevState.transactionList ,newTransaction],titleInput:'',amountInput:'' ,optionId:transactionTypeOptions[0].optionId
            }))
    }
    deleteTransaction=id=>{
        const {transactionList}=this.state
        const updateList=transactionList.filter(each=>each.id!==id)
        this.setState({
            transactionList:updateList
        })
    }

    getIncome=()=>{
        const {transactionList}=this.state
        return transactionList.filter(each=>each.type==='Income').reduce((acc,each)=>acc+each.amount,0)
    }
    getExpenses = () => {
        const {transactionList} = this.state
        return transactionList.filter(each => each.type === 'Expenses').reduce((acc, each) => acc + each.amount, 0)
  }

    render(){
        const {titleInput,amountInput,optionId,transactionList}=this.state
        const income=this.getIncome()
        const expenses=this.getExpenses()
        const balance=income-expenses
        return(
            <div className='app-container'>
                <div className='top-card'>
                    <h1>Hi, Nagraj</h1>
                    <p>Welcome back to your <span className='money'>Money Manager</span></p>
                </div>
                <MoneyDetails balance={balance} income={income} expenses={expenses}/> 
                <div className='bottom-section'>
                    <form className='transaction-form' onSubmit={this.addTransaction}>
                        <h1>Add Transaction</h1>
                        <label>TITLE</label>
                        <input type='text' value={titleInput} onChange={this.onChangeTitle} placeholder='TITLE'/>
                        <label>AMOUNT</label>
                          <input type="number" value={amountInput} onChange={this.onChangeAmount} placeholder="AMOUNT"/>
                          <label>TYPE</label>
                          <select value={optionId} onChange={this.onChangeOption}>
                              {transactionTypeOptions.map(each => (
                                <option
                                    key={each.optionId}
                                    value={each.optionId}
                                >
                                 {each.displayText}
                                </option>
                            ))}
                          </select>
                          <button type='submit'  className='add-button'>Add</button>
                    </form>
                    <div className='history-container'>
                        <h1>History</h1>
                        <ul className='history-list'>
                            <li className="history-header">
                                <p>Title</p>
                                <p>Amount</p>
                                <p>Type</p>
                            </li>
                            {transactionList.map(eachItem=>(
                                <TransactionItem key={eachItem.id} transactionDetails={eachItem} deleteTransaction={this.deleteTransaction}/>
                            ))}

                        </ul>
                    </div>
                </div>
            </div>
        )
    }
}
export default MoneyManager