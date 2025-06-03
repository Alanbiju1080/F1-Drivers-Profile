import React, { useContext, useEffect } from 'react';
import { UserContext } from './UserProvider';
import { useState } from 'react';
import { Button, Card, Container, Nav, Navbar, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { BiLogOut } from 'react-icons/bi';

const Home = () => {

    const { person, setPerson } = useContext(UserContext);
    const [isEditing, setIsEditing] = useState(false);

    // const location = useLocation();
    

    
    const [editablePerson, setEditablePerson] = useState({});

    useEffect(() => {
        if (person) {
          setEditablePerson(person);
        }
      }, [person]);


    
    const handleChange = (e) => {
        setEditablePerson({ ...editablePerson, [e.target.name]: e.target.value });
      };
    
    const navigate = useNavigate();

    // useEffect(() => {
    //     if (location.state && location.state.person) {
    //         setPersons(location.state.person);
    //     }
    // }, [location, setPersons]);
    console.log(person.admin)

    const handleEdit=()=>{
        setIsEditing(true);
    }

    const handleSave = () => {
        setPerson(editablePerson);
        setIsEditing(false);
      };


    return (
        <>
            <div style={{ background: "rgb(247, 244, 241)" }}>
                <Navbar style={{ background: "rgb(225 6 0)", height:'65px' }}>
                    <Container>
                        <Navbar.Brand>
                            <img
                                src="https://media.formula1.com/image/upload/f_auto,c_limit,w_285,q_auto/f_auto/q_auto/fom-website/etc/designs/fom-website/images/F1_75_Logo"
                                width="190"
                                height="30"
                                className="d-inline-block align-top"
                                alt="React Bootstrap logo"
                            />
                        </Navbar.Brand>
                        <Nav className="me-auto ps-5">
                            <Nav.Link className="text-light fw-semibold ps-4" onClick={() => navigate('/home')} >Profile</Nav.Link>
                            <Nav.Link className="text-light fw-semibold ps-4" onClick={() => navigate('/schedules')}>Schedules</Nav.Link>
                            <Nav.Link className="text-light fw-semibold ps-4" onClick={() => navigate('/results')}>Results</Nav.Link>
                            <Nav.Link className="text-light fw-semibold ps-4" onClick={() => navigate('/drivers')}>Drivers</Nav.Link>
                            <Nav.Link className="text-light fw-semibold ps-4" onClick={() => navigate('/teams')}>Teams</Nav.Link>
                        </Nav>
                        <div className="d-flex align-items-center me-4">
                            <Button variant="outline-light" className="fw-semibold" onClick={() => navigate('/')}>
                                <BiLogOut className="me-2" style={{ fontSize: '1.2rem' }} />
                                Logout
                            </Button>
                        </div>
                    </Container>
                </Navbar>
                <br />


                <div className='d-flex justify-content-center vh-100'>
                    <Card className='' style={{ width: '90%', height: '95%' }}>
                        <Card.Header>
                            <div className="d-flex justify-content-between align-items-center">
                                <Card.Title className='fs-3 m-0'>Profile</Card.Title>
                                {!isEditing ?
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="red" class="bi bi-pencil-square" viewBox="0 0 16 16" onClick={handleEdit}>
                                        <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
                                        <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
                                    </svg>
                                :
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="Red" onClick={handleSave} class="bi bi-floppy" viewBox="0 0 16 16">
                                        <path d="M11 2H9v3h2z"/>
                                        <path d="M1.5 0h11.586a1.5 1.5 0 0 1 1.06.44l1.415 1.414A1.5 1.5 0 0 1 16 2.914V14.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 14.5v-13A1.5 1.5 0 0 1 1.5 0M1 1.5v13a.5.5 0 0 0 .5.5H2v-4.5A1.5 1.5 0 0 1 3.5 9h9a1.5 1.5 0 0 1 1.5 1.5V15h.5a.5.5 0 0 0 .5-.5V2.914a.5.5 0 0 0-.146-.353l-1.415-1.415A.5.5 0 0 0 13.086 1H13v4.5A1.5 1.5 0 0 1 11.5 7h-7A1.5 1.5 0 0 1 3 5.5V1H1.5a.5.5 0 0 0-.5.5m3 4a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5V1H4zM3 15h10v-4.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5z"/>
                                     </svg>
                                }
                            </div>
                        </Card.Header>
                        <Card.Body>
                            {!isEditing ?
                                (<Table >
                                <tbody>
                                    <tr>
                                        <td className='w-50 p-4'>
                                            <p className="m-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Name</p>
                                            <p className="m-0 fw-normal" style={{ fontSize: '1.2rem' }}>{person.name}</p>
                                        </td>
                                        <td className='w-50 p-4'>
                                            <p className="m-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Email Id</p>
                                            <p className="m-0 fw-normal" style={{ fontSize: '1.2rem' }}>{person.email}</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className='w-50 p-4'>
                                            <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Date of Birth</p>
                                            <p className="m-0 fw-normal" style={{ fontSize: '1.2rem' }}>{person.dob}</p>
                                        </td>
                                        <td className='w-50 p-4'>
                                            <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Password</p>
                                            <p className="m-0 fw-normal" style={{ fontSize: '1.2rem' }}>{person.password}</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className='w-50 p-4'>
                                            <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Age</p>
                                            <p className="m-0 fw-normal" style={{ fontSize: '1.2rem' }}>{person.age}</p>
                                        </td>
                                        <td className='w-50 p-4'>
                                            <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Address</p>
                                            <p className="m-0 fw-normal" style={{ fontSize: '1.2rem' }}>{person.address}</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className='w-50 p-4'>
                                            <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>City</p>
                                            <p className="m-0 fw-normal" style={{ fontSize: '1.2rem' }}>{person.city}</p>
                                        </td>
                                        <td className='w-50 p-4'>
                                            <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Country</p>
                                            <p className="m-0 fw-normal" style={{ fontSize: '1.2rem' }}>{person.address}</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className='w-50 p-4'>
                                            <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Admin</p>
                                            <p className="m-0 fw-normal" style={{ fontSize: '1.2rem' }}>{person.admin}</p>
                                        </td>
                                        <td className='w-50 p-4'>
                                        </td>
                                    </tr>
                                </tbody>
                            </Table>)
                        :
                           ( <Table >
                            <tbody>
                                <tr>
                                    <td className='w-50 p-4'>
                                        <p className="m-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Name</p>
                                        <input type="text" name="name" value={editablePerson.name} onChange={handleChange} className="form-control"/>
                                    </td>
                                    <td className='w-50 p-4'>
                                        <p className="m-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Email Id</p>
                                        <input type="text" name="email" value={editablePerson.email} onChange={handleChange} className="form-control"/>
                                    </td>
                                </tr>
                                <tr>
                                    <td className='w-50 p-4'>
                                        <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Date of Birth</p>
                                        <input type="text" name="dob" value={editablePerson.dob} onChange={handleChange} className="form-control"/>
                                    </td>
                                    <td className='w-50 p-4'>
                                        <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Password</p>
                                        <input type="text" name="password" value={editablePerson.password} onChange={handleChange} className="form-control"/>
                                    </td>
                                </tr>
                                <tr>
                                    <td className='w-50 p-4'>
                                        <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Age</p>
                                        <input type="text" name="age" value={editablePerson.age} onChange={handleChange} className="form-control"/>
                                    </td>
                                    <td className='w-50 p-4'>
                                        <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Address</p>
                                        <input type="text" name="address" value={editablePerson.address} onChange={handleChange} className="form-control"/>
                                    </td>
                                </tr>
                                <tr>
                                    <td className='w-50 p-4'>
                                        <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>City</p>
                                        <input type="text" name="city" value={editablePerson.city} onChange={handleChange} className="form-control"/>
                                    </td>
                                    <td className='w-50 p-4'>
                                        <p className="m-0 p-0" style={{ fontSize: '.875rem', color:'rgb(85, 104, 125)' }}>Country</p>
                                        <input type="text" name="country" value={editablePerson.country} onChange={handleChange} className="form-control"/>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                        
                        )}
                            
                        </Card.Body>
                    </Card>

                </div>
            </div>
        </>
    );
}
export default Home