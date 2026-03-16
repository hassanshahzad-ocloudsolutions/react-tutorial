import React, {Component} from 'react';
import Aux from '../../../HOC/Aux';
import withClass from '../../../HOC/withClass';
import classes from './Person.module.css';
import AuthContext from '../../../context/auth-context';
import PropTypes from 'prop-types';


class Person extends Component {

    constructor(props){
        super(props);
        this.inputElementRef = React.createRef();
    }
    //The below line telling React that this component wants to consume the value from AuthContext.”
    static contextType = AuthContext;

    componentDidMount(){
        this.inputElementRef.current.focus();
        console.log(this.context.authenticated);

    }
    render() {
        console.log('[Person.js] rendering...');
        return (
            <Aux>
                {/* <AuthContext.Consumer>
                    {context=>context.authenticated ? <p>Authenticated!</p> : <p>Please log in</p>}
                </AuthContext.Consumer> */}

                {this.context.authenticated ? <p>Authenticated!</p> : <p>Please log in</p>}

         
                <p key={"k1"} onClick={this.props.click}>I am {this.props.name} and I am {this.props.age} years old. {this.props.children}</p>
                <input 
                key={"k2"} 
                //ref={(inputEl)=> {this.inputElement = inputEl}}
                ref={this.inputElementRef}
                type="text"
                onChange={this.props.changed} 
                value={this.props.name}/>
            </Aux>
        );
    }
}

Person.propTypes = {
    click: PropTypes.func,
    name: PropTypes.string,
    age: PropTypes.number,
    changed: PropTypes.func
};

export default withClass(Person, classes.Person);