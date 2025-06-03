import { Card, Container, Row, Form, Button } from "react-bootstrap"
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { UserContext } from './UserProvider';

function SignUp() {

    const { setPerson } = useContext(UserContext);
    const navigate = useNavigate();
    const [NewPerson,setNewPerson]=useState({
        name:"",
        email:"",
        dob:"",
        password:"",
        age:"-",
        address:"-",
        city:"-",
        country:"-",
        admin:"-"
    });
    
    const handleSubmit=(event)=>{
        event.preventDefault();
        if (NewPerson.name.trim()!=="" && NewPerson.email.trim()!=="" && NewPerson.dob.trim()!=="" && NewPerson.password.trim()!=="admin@123") {
            console.log("welcomeee")
            setPerson(NewPerson)
            navigate('/home')
        }

        else if (NewPerson.name==="admin" && NewPerson.email.trim()!=="" && NewPerson.dob.trim()!=="" && NewPerson.password==="admin@123") {
            const updatedPerson = { ...NewPerson, admin: "admin" };
            setNewPerson(updatedPerson);
            console.log("Kiiii")
            console.log(updatedPerson)
            console.log(updatedPerson.admin)
            setPerson(updatedPerson)
            navigate('/home')
        }
        setNewPerson({name:"", email:"", dob:"",password:""});
    }

    const handleChange=(event)=>{
        const {name,value}=event.target;
        if(value){
            setNewPerson({...NewPerson,[name]:value})
        }
    }

    const toSignin=()=>{
        navigate('/');
    }


    return(
        <>
        
        <Container fluid className="d-flex justify-content-center align-items-center vh-100">
        <Card className='w-50'>
            <Card.Header className='fw-bold fs-2 text-center text text-danger'>
                Create an Account
            </Card.Header>
            <Form onSubmit={handleSubmit}>
            <Card.Body>
                <Form.Group as={Row} className="mb-2 fs-5">
                    <Form.Label column>
                        Enter Name
                    </Form.Label>
                    <Form.Control type="text" name="name" placeholder="Enter your Name" onChange={handleChange}/>
                </Form.Group>

                <Form.Group as={Row} className="mb-2 fs-5">
                    <Form.Label column>
                        Enter Your Email
                    </Form.Label>
                    <Form.Control type="email" name="email" placeholder="Enter Your Email" onChange={handleChange}/>
                </Form.Group>

                <Form.Group as={Row} className="mb-2 fs-5">
                    <Form.Label column>
                        Enter Your D.O.B
                    </Form.Label>
                    <Form.Control type="date" name="dob" placeholder="Enter your DOB" onChange={handleChange}/>
                </Form.Group>

                <Form.Group as={Row} className="mb-2 fs-5">
                    <Form.Label column>
                        Create Password
                    </Form.Label>
                    <Form.Control type="text" name="password" placeholder="Enter password" onChange={handleChange}/>
                </Form.Group>

                <Form.Group className="mt-4 text-center">
                    <Button type="submit" className='w-50 fw-bold fs-5 bg-danger'>
                        Submit
                    </Button>
                </Form.Group>

                <Form.Group className="text-center mt-2">
                    <p className='text-primary' style={{ cursor: "pointer" }} onClick={toSignin}>
                        Already have an Account
                    </p>
                </Form.Group>
            </Card.Body>
            </Form>
        </Card>
        </Container>

  );
        </>
    )
}

export default SignUp;