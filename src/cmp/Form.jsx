import { useState } from 'react';
import {Form,Row,Col,Button} from 'react-bootstrap'


function FormComponent() {
    const [person, setPerson] = useState({
        name:"",
        age:"",
        email:"",
        contact:""
    });
    const [persons,setPersons]=useState([]);
    const handleChange = (event) => {
      const {name,value}=event.target;
      setPerson(
        {...person,[name]:value}
      )
    }
    
    const handleSubmit = (event) => {
        event.preventDefault();
        setPersons([...persons,person]);
        console.log(persons);
      }
    return (
        <>
            <Form onSubmit={handleSubmit}>
                <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm="2" >
                        Name
                    </Form.Label>
                    <Col sm="10">
                        <Form.Control type='text' name='name' placeholder='Enter your name' value={person.name} onChange={handleChange}/>
                    </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm="2">
                        Age
                    </Form.Label>
                    <Col sm="10">
                        <Form.Control type="number" placeholder="Enter age" name='age' value={person.age} onChange={handleChange}/>
                    </Col>
                </Form.Group>
                <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm="2">
                        Email
                    </Form.Label>
                    <Col sm="10">
                        <Form.Control type="text" placeholder="Enter your mail" name='email' value={person.email} onChange={handleChange}/>
                    </Col>
                </Form.Group>
                <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm="2">
                        Contact
                    </Form.Label>
                    <Col sm="10">
                        <Form.Control type="number"  name='contact' placeholder="Enter your contact info" value={person.contact} onChange={handleChange}/>
                    </Col>
                </Form.Group>
                <Form.Group as={Row} className="mb-3">
                    <Col sm="10">
                        <Button variant="primary" type="submit">Submit</Button>
                    </Col>
                </Form.Group>
            </Form>
        </>
    )
}

export default FormComponent;