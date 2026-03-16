import classes from './App.module.css';
import React, { Component } from 'react';
import Persons from '../components/Persons/Persons';
import UserInput from '../components/UserInput/UserInput';
import UserOutput from '../components/UserOutput/UserOutput';
import Validation from '../components/Validation/Validation';
import Char from '../components/Char/Char';
import ErrorBoundary from '../components/ErrorBoundary/ErrorBoundary';
import Cockpit from '../components/Cockpit/Cockpit';
import withClass from '../HOC/withClass';
import Aux from '../HOC/Aux';
import AuthContext from '../context/auth-context';

class App extends Component {

  constructor(props){
    super(props);
    console.log('[App.js] constructor');
  }

  state = {
    persons: [{id: 1, name: 'Max', age: 28},
              {id: 2, name: 'Manu', age: 29},
              {id: 3, name: 'Stephanie', age: 26}
            ],
    otherState: 'some other value',
    showPersons: false,
    showCockpit: true,
    changeCounter : 0,
    authenticated: false
  }

   static getDerivedStateFromProps(props, state){
    console.log('[App.js] getDerivedStateFromProps', props);
    return state;
  }

   componentDidMount(){
    console.log('[App.js] componentDidMount');
  }

  shouldComponentUpdate(nextProps, nextState){
    console.log('[App.js] shouldComponentUpdate');
    return true;
  }

  componentDidUpdate(){
    console.log('[App.js] componentDidUpdate');
  }


  
  switchNameHandler = (newName) => {
    //console.log('Was clicked!'); 
    //Do not do this, this.state.persons[0].name = 'Maximilian'; 
    this.setState({
      persons : [{name: newName, age: 28},
                 {name: 'Manu', age: 29},
                 {name: 'Stephanie', age: 27}
                ]
    })
  } 

  deletePersonHandler = (PersonIndex) => {
    const persons = [...this.state.persons];
    persons.splice(PersonIndex,1);
    this.setState({persons: persons});

  }

  nameChangeHandler= (event, id) =>{
     const personIndex = this.state.persons.findIndex(p => {
        return p.id === id
     });

     const person = {...this.state.persons[personIndex]};

     person.name = event.target.value;

     const persons = [...this.state.persons];
     persons[personIndex] = person;

     this.setState((prevState, props) => {
       return {
         persons: persons,
         changeCounter: prevState.changeCounter + 1
       };
     });

  }

  togglePersonHandler = () => {
    const doesShow = this.state.showPersons;
    this.setState({ showPersons: !doesShow });
  }

  loginHandler = () => {
    this.setState({ authenticated: true });
  }

  render(){ 
  console.log('[App.js] render');
  let persons = null;
  if(this.state.showPersons){

    persons = <Persons
         persons={this.state.persons}
         clicked={this.deletePersonHandler}
         changed={this.nameChangeHandler}
         isAuthenticated={this.state.authenticated}/>
  }


  return (
    <Aux>
      <button onClick={()=>{this.setState({showCockpit:false})}}>Remove Cockpit</button>
      <AuthContext.Provider 
      value={{
      authenticated: this.state.authenticated, 
      login: this.loginHandler}}>

      {this.state.showCockpit ?
       <Cockpit
      appTitle={this.props.appTitle}
      showPersons={this.state.showPersons}
      personsLength={this.state.persons.length}
      clicked={this.togglePersonHandler}
      login={this.loginHandler}/> : null
      }
      {persons}
      </AuthContext.Provider>
    </Aux>
  );
  // the above code is compiled into below code by babel compiler
  // return React.createElement('div',{className: 'App'}, React.createElement('h1', null, 'Hi, I am a React App!!!'));
  }
}

//Assignment 1
/*class App extends Component {
  state = {
    userName: 'Max'
  }

  inputChangeHandler = (event)=>{
    this.setState({
      userName: event.target.value
    })
  }

  render(){
    return (
      <div className="App">
        <UserInput changed={this.inputChangeHandler} userName={this.state.userName}/>
        <UserOutput userName={this.state.userName}/>
      </div>
    );
  }
}

*/


//Assignment 2
/*class App extends Component{

  state = {userInput: ''}

  inputChangeHandler = (event) => {
    this.setState({userInput: event.target.value})
  }

  deleteCharHandler = (index) => {
    const text = this.state.userInput.split('');
    text.splice(index, 1);
    const updatedText = text.join('');
    this.setState({userInput: updatedText});
  }
  

  render(){
    const charList = this.state.userInput.split('').map((char, index) => {
      return <Char 
            character = {char} 
            key={index}
            clicked={() => this.deleteCharHandler(index)} />
    });

    return(
    <div>
      <input 
      type="text" 
      onChange={this.inputChangeHandler}
      value={this.state.userInput}/>
      <p>{this.state.userInput}</p>
      <Validation inputLength = {this.state.userInput.length} />
      {charList}
    </div>
    )
  }

}*/


export default withClass(App, classes.App);
