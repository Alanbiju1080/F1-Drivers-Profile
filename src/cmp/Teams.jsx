import { useContext, useState } from 'react';
import { Button, Card, Container, Nav, Navbar, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { BiLogOut } from 'react-icons/bi';
import { UserContext } from './UserProvider';

function Teams() {
    const { person } = useContext(UserContext)
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [editedTeams, setEditedTeams] = useState([]);
    const [teams, setTeams] = useState([
        { id: 1, name: 'Mclaren', drivers: 'Oscar Piastri & Lando Norris', color:'Orange' },
        { id: 2, name: 'Red Bull', drivers: 'Max Verstappen & Yuki Tsunoda', color:'Dark-Blue' },
        { id: 3, name: 'Mercedes', drivers: 'George Russell & Kimi Antonelli', color:'Cyan-Green' },
        { id: 4, name: 'Ferrari', drivers: 'Charles Leclerc & Lewis Hamilton', color:'Red' },
        { id: 5, name: 'Williams', drivers: 'Carlos Sainz & Alex Albon', color:'Blue' },
        { id: 6, name: 'Aston Martin', drivers: 'Fernando Alonso & Lance Stroll', color:'Dark-Green' },
        { id: 7, name: 'Haas', drivers: 'Esteban Ocon & Ollie Bearman', color:'Gray' },
        { id: 8, name: 'Alpine', drivers: 'Pierre Gasly & Jack Doohan', color:'Pink' },
        { id: 9, name: 'VCARB', drivers: 'Liam Lawson & Isack Hadjar', color:'Bright-Blue' },
        { id: 10, name: 'Kick Sauber', drivers: 'Nico Hulkenburg & Gabrial Bortoleto', color:'Bright-Green' },
    ]);

    const handleEdit = () => {
        setEditedTeams([...teams]);
        setIsEditing(true);
    };

    const handleSave = () => {
        setTeams([...editedTeams]);
        setIsEditing(false);
    };

    const handleChange = (index, event) => {
        const updated = [...editedTeams];
        updated[index][event.target.name] = event.target.value;
        setEditedTeams(updated);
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
            <div className='d-flex justify-content-center mt-4 mb-4'>
                <Card style={{ width: '90%' , height: '95%' }}>
                    <Card.Header>
                        <div className="d-flex justify-content-between align-items-center">
                            <Card.Title className='fs-3 m-0'>Teams</Card.Title>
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
                                    <th>Team Name</th>
                                    <th>Drivers</th>
                                    <th>Team Colors</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(isEditing ? editedTeams : teams).map((d, index) => (
                                    <tr key={d.id}>
                                        <td>{d.id}</td>
                                        {!isEditing ? (
                                            <>
                                                <td>{d.name}</td>
                                                <td>{d.drivers}</td>
                                                <td>{d.color}</td>
                                            </>
                                        ) : (
                                            <>
                                                <td><input type="text" name="name" value={d.name} onChange={(e) => handleChange(index, e)} /></td>
                                                <td><input type="text" style={{width:'400px'}} name="drivers" value={d.drivers} onChange={(e) => handleChange(index, e)} /></td>
                                                <td><input type="text" name="color" value={d.color} onChange={(e) => handleChange(index, e)} /></td>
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

export default Teams;
