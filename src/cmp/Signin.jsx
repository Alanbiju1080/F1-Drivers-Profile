import { Container, Button, Card } from 'react-bootstrap';
import { Form, Row } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useLocation } from 'react-router-dom';

function Signin() {
    const navigate = useNavigate();
    const location = useLocation();
    const [person, setPerson] = useState({
        name: "",
        password: "",
    });

    const [plogout, setPlogout] = useState({})
    useEffect(() => {
            if (location.state && location.state.persons) {
                console.log("Welcome", location.state.persons.name);
                setPlogout(location.state.persons);
            }
        }, [location]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        if (value) {
            setPerson({ ...person, [name]: value })
        }
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        if (person.name === plogout.name && person.password === plogout.password) {
            navigate('/home',{state:{
                plogout:plogout
            }})
        }
        setPerson({name:"",password:""});
    }

    return (

        <Container fluid className="d-flex justify-content-center align-items-center vh-100">
            <Card className='w-25 border-2 rounded'>
                <Card.Header className='fw-bold fs-2 text-center text text-danger'>
                    Register Here
                </Card.Header>

                <Form onSubmit={handleSubmit}>
                    <Card.Body>
                        <Form.Group as={Row} className="mb-3 fs-5">
                            <Form.Label column>
                                Enter Username
                            </Form.Label><br />
                            <Form.Control type="text" name="name" placeholder="Enter your Username" onChange={handleChange} />
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3 fs-5">
                            <Form.Label column>
                                Enter Password
                            </Form.Label><br />
                            <Form.Control type="password" name="password" placeholder="Enter your Password" onChange={handleChange} />
                        </Form.Group>

                        <Form.Group className='text-center'>
                            <Button type="submit" className='w-50 mx-auto d-block fw-bold fs-5 bg-danger'>Submit</Button>
                            <p className='mt-2 fw-semibold' 
                                style={{
                                    cursor: "pointer",
                                    textDecoration: "underline",
                                    textDecorationColor: "red"
                                }}
                                onClick={() => navigate('/signUp')}>
                                    Create an Account
                            </p>
                        </Form.Group>
                    </Card.Body>
                </Form>
            </Card>
        </Container>

    );
}

export default Signin;