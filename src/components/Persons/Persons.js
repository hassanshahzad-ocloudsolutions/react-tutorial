import React, {PureComponent} from 'react';
import Person from './Person/Person';

// a component
/*const persons = (props) => {

    const rand = Math.random();

    if (rand > 0.7) {
        throw new Error('Something went wrong');
    }

    return (<div className={classes.Person}>
        <p onClick={props.click}>I am {props.name} and I am {props.age} years old. {props.children}</p>
        <input type="text" onChange={props.changed} value={props.name}/>
        </div>)
};*/

class Persons extends PureComponent {
    // static getDerivedStateFromProps(props, state) {
    //     console.log('[Persons.js] getDerivedStateFromProps');
    //     return state;
    // }

    // shouldComponentUpdate(nextProps, nextState) {
    //     console.log('[Persons.js] shouldComponentUpdate');
    //     if(nextProps.persons !== this.props.persons || 
    //        nextProps.changed !== this.props.changed || 
    //        nextProps.clicked !== this.props.clicked){
    //         return true;
    //     }
    //     return false;
    // }



    getSnapshotBeforeUpdate(prevProps, prevState) {
        console.log('[Persons.js] getSnapshotBeforeUpdate');
        return {message: 'Snapshot!'};
    }

    componentDidUpdate(prevProps, prevState, snapshot) {
        console.log('[Persons.js] componentDidUpdate');
        console.log(snapshot);
    }

    componentWillUnmount() {
        console.log('[Persons.js] componentWillUnmount');
    }

    render() {
        console.log('[Persons.js] rendering...');
        return this.props.persons.map((person,index) =>
            <Person
                key={person.id}
                name={person.name}
                age={person.age}
                click={() => this.props.clicked(index)}
                changed={(event) => this.props.changed(event, person.id)}/>
        );
    }
}

export default Persons;