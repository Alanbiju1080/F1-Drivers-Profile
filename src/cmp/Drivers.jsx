import { useContext, useState } from 'react';
import { Button, Card, Container, Nav, Navbar, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { BiLogOut } from 'react-icons/bi';
import { UserContext } from './UserProvider';

function Drivers() {
    const { person } = useContext(UserContext)
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [editedDrivers, setEditedDrivers] = useState([]);
    const [drivers, setDrivers] = useState([
        { id: 1, name: 'Max Verstappen', team: 'Red Bull', number: 1 },
        { id: 2, name: 'Yuki Tsunoda', team: 'Red Bull', number: 33 },
        { id: 3, name: 'Lando Norris', team: 'Mclaren', number: 4 },
        { id: 4, name: 'Oscar Piastri', team: 'Mclaren', number: 81 },
        { id: 5, name: 'George Russell', team: 'Mercedes', number: 63 },
        { id: 6, name: 'Kimi Antonelli', team: 'Mercedes', number: 31 },
        { id: 7, name: 'Lewis Hamilton', team: 'Ferrari', number: 44 },
        { id: 8, name: 'Charles Leclerc', team: 'Ferrari', number: 16 },
        { id: 9, name: 'Carlos Sainz', team: 'Williams', number: 55 },
        { id: 10, name: 'Alex Albon', team: 'Williams', number: 42 },
        { id: 11, name: 'Fernando Alonso', team: 'Aston Martin', number: 45 },
        { id: 12, name: 'Lance Stroll', team: 'Aston Martin', number: 33 },
        { id: 13, name: 'Pierre Gasly', team: 'Alpine', number: 10 },
        { id: 14, name: 'Jack Doohan', team: 'Alpine', number: 61 },
        { id: 15, name: 'Esteban Ocon', team: 'Haas', number: 7 },
        { id: 16, name: 'Ollie Bearman', team: 'Haas', number: 19 },
        { id: 17, name: 'Nico Hulkenburg', team: 'Kick Sauber', number: 45 },
        { id: 18, name: 'Gabrieal Bortoleto', team: 'Kick Sauber', number: 88 },
        { id: 19, name: 'Liam Lawson', team: 'VCARB', number: 23 },
        { id: 20, name: 'Isack Hadjar', team: 'VCARB', number: 49 },
    ]);

    const handleEdit = () => {
        setEditedDrivers([...drivers]);
        setIsEditing(true);
    };

    const handleSave = () => {
        setDrivers([...editedDrivers]);
        setIsEditing(false);
    };

    const handleChange = (index, event) => {
        const updated = [...editedDrivers];
        updated[index][event.target.name] = event.target.value;
        setEditedDrivers(updated);
    };

    return (
        <div style={{ background: "rgb(247, 244, 241)" }}>
            <Navbar style={{ background: "rgb(225 6 0)", height: '65px' }}>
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
                        <Nav.Link className="text-light fw-semibold ps-4" onClick={() => navigate('/home')}>Profile</Nav.Link>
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
            <div className='d-flex justify-content-center align-items-center mt-4 mb-4'>
                <Card style={{ width: '90%' , height: '95%' }}>
                    <Card.Header>
                        <div className="d-flex justify-content-between align-items-center">
                            <Card.Title className='fs-3 m-0'>Drivers</Card.Title>
                            {person.admin==="admin" && (
                                    !isEditing ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="red" viewBox="0 0 16 16" onClick={handleEdit} style={{ cursor: 'pointer' }}>
                                            <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zM13.752 4.396l-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                                            <path fillRule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z" />
                                        </svg>
                                    ) : 
                                    (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="red" viewBox="0 0 16 16" onClick={handleSave} style={{ cursor: 'pointer' }}>
                                            <path d="M11 2H9v3h2z" />
                                            <path d="M1.5 0h11.586a1.5 1.5 0 0 1 1.06.44l1.415 1.414A1.5 1.5 0 0 1 16 2.914V14.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 14.5v-13A1.5 1.5 0 0 1 1.5 0ZM1 1.5v13a.5.5 0 0 0 .5.5H2v-4.5A1.5 1.5 0 0 1 3.5 9h9a1.5 1.5 0 0 1 1.5 1.5V15h.5a.5.5 0 0 0 .5-.5V2.914a.5.5 0 0 0-.146-.353l-1.415-1.415A.5.5 0 0 0 13.086 1H13v4.5A1.5 1.5 0 0 1 11.5 7h-7A1.5 1.5 0 0 1 3 5.5V1H1.5a.5.5 0 0 0-.5.5Zm3 4a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5V1H4Z" />
                                        </svg>
                                    )
                                )
                            }
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>SI No.</th>
                                    <th>Driver Name</th>
                                    <th>Team Name</th>
                                    <th>Driver Number</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(isEditing ? editedDrivers : drivers).map((d, index) => (
                                    <tr key={d.id}>
                                        <td>{d.id}</td>
                                        {!isEditing ? (
                                            <>
                                                <td>{d.name}</td>
                                                <td>{d.team}</td>
                                                <td>{d.number}</td>
                                            </>
                                        ) : (
                                            <>
                                                <td><input type="text" name="name" value={d.name} onChange={(e) => handleChange(index, e)} /></td>
                                                <td><input type="text" name="team" value={d.team} onChange={(e) => handleChange(index, e)} /></td>
                                                <td><input type="number" name="number" value={d.number} onChange={(e) => handleChange(index, e)} /></td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
}

export default Drivers;
