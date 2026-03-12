import React from 'react';
import './Person.css';

// a component
const person = (props) => {


    return (<div className='Person'>
        <p onClick={props.click}>I am {props.name} and I am {props.age} years old. {props.children}</p>
        <input type="text" onChange={props.changed} value={props.name}/>
        </div>)
};

export default person;