import './App.css';
import React, { Component } from 'react';
import Person from './Person/Person';
import UserInput from './UserInput/UserInput';
import UserOutput from './UserOutput/UserOutput';
import Validation from './Validation/Validation';
import Char from './Char/Char';

class App extends Component {

  state = {
    persons: [{id: 1, name: 'Max', age: 28},
              {id: 2, name: 'Manu', age: 29},
              {id: 3, name: 'Stephanie', age: 26}
            ],
    otherState: 'some other value',
    showPersons: false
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

     this.setState({
      persons : persons
    })
    
  }

  togglePersonHandler = () => {
    const doesShow = this.state.showPersons;
    this.setState({ showPersons: !doesShow });
  }

  render(){ 
  const style = {
    backgroundColor: 'green',
    font: 'inherit',
    color: 'white',
    border: '1px solid blue',
    padding: '8px',
    cursor: 'pointer'
  };

  let persons = null;

  if(this.state.showPersons){
    persons = (
        <div>
          {this.state.persons.map((person,index) => {
              return <Person 
              key={person.id} 
              name={person.name} 
              age={person.age}
              click = {() => this.deletePersonHandler(index)}
              changed = {(event) => this.nameChangeHandler(event, person.id)}/>
          })}
        </div>
    );
    style.backgroundColor = 'red';

  }

  const classes = [];

  if(this.state.persons.length <= 2){
    classes.push('red')
  }

  if(this.state.persons.length <=1){
    classes.push('bold')
  }


  return (
    <div className="App">
      <h1> Hi, I am a React App!!!</h1>
      <p className={classes.join(' ')}>This is really working</p>

      <button
      style={style} 
      onClick={this.togglePersonHandler}>Show Persons</button>
   
      {persons}
    </div>
  );
  // the above code is compiled into below code by babel compiler
  // return React.createElement('div',{className: 'App'}, React.createElement('h1', null, 'Hi, I am a React App!!!'));
  }
}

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


export default App;
