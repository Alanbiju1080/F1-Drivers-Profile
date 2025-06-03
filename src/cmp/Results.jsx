import { useContext, useState } from 'react';
import { Button, Card, Container, Nav, Navbar, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { BiLogOut } from 'react-icons/bi';
import { UserContext } from './UserProvider';

function Results() {
    const { person } = useContext(UserContext)
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [editedResults, setEditedResults] = useState([]);
    const [results, setResults] = useState([
        { round: 1, grandPrix: "Australian GP", winner: "Lando Norris" },
        { round: 2, grandPrix: "Chinese GP", winner: "Oscar Piastri" },
        { round: 3, grandPrix: "Japanse", winner: "Max Verstappen" },
        { round: 4, grandPrix: "Bahrain GP", winner: "Oscar Piastri" },
        { round: 5, grandPrix: "Saudi Arabian GP", winner: "Oscar Piastri" },
        { round: 6, grandPrix: "Miami GP", winner: "-" },
        { round: 7, grandPrix: "Emilia Romagna GP", winner: "-" },
        { round: 8, grandPrix: "Monaco GP", winner: "-" },
        { round: 9, grandPrix: "Spanish GP", winner: "-" },
        { round: 10, grandPrix: "Canadian GP", winner: "-" },
        { round: 11, grandPrix: "Austrian GP", winner: "" },
        { round: 12, grandPrix: "Sliverstone GP", winner: "-" },
        { round: 13, grandPrix: "Belgium GP", winner: "-" },
        { round: 14, grandPrix: "Hungarian GP", winner: "-" },
        { round: 15, grandPrix: "Zandvoort GP", winner: "-" },
        { round: 16, grandPrix: "Monza GP", winner: "-" },
        { round: 17, grandPrix: "Azerbaijan GP", winner: "-" },
        { round: 18, grandPrix: "Singapore GP", winner: "-" },
        { round: 19, grandPrix: "US GP", winner: "-" },
        { round: 20, grandPrix: "Mexico GP", winner: "-" },
        { round: 21, grandPrix: "Brazilan GP", winner: "-" },
        { round: 22, grandPrix: "Las Vegas GP", winner: "-" },
        { round: 23, grandPrix: "Qatar GP", winner: "-" },
        { round: 24, grandPrix: "Abu DHabi GP", winner: "-" }
    ]);

    const handleEdit = () => {
        setEditedResults([...results]);
        setIsEditing(true);
    };

    const handleSave = () => {
        setResults([...editedResults]);
        setIsEditing(false);
    };

    const handleChange = (index, event) => {
        const updated = [...editedResults];
        updated[index][event.target.name] = event.target.value;
        setEditedResults(updated);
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
                            <Card.Title className='fs-3 m-0'>Results</Card.Title>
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
                                    <th>Round No.</th>
                                    <th>Grand Prix</th>
                                    <th>Winner</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(isEditing ? editedResults : results).map((d, index) => (
                                    <tr key={d.round}>
                                        <td>{d.round}</td>
                                        {!isEditing ? (
                                            <>
                                                <td>{d.grandPrix}</td>
                                                <td>{d.winner}</td>
                                            </>
                                        ) : (
                                            <>
                                                <td><input type="text" name="grandPrix" value={d.grandPrix} onChange={(e) => handleChange(index, e)} /></td>
                                                <td><input type="text" style={{width:'400px'}} name="winner" value={d.winner} onChange={(e) => handleChange(index, e)} /></td>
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

export default Results;
