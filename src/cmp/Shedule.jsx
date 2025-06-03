import { useContext, useState } from 'react';
import { Button, Card, Container, Nav, Navbar, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { BiLogOut } from 'react-icons/bi';
import { UserContext } from './UserProvider';

function Schedule() {
    const { person } = useContext(UserContext);
    console.log("hioooo")
    console.log(person)
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [editedSchedule, setEditedSchedule] = useState([]);
    const [schedule, setSchedule] = useState([
        { id: 1, country: 'Australia', circuitName: 'Albert Park Grand Prix Circuit', date: 'March 16-18' },
        { id: 2, country: 'China', circuitName: 'Shanghai International Circuit', date: 'March 21-23' },
        { id: 3, country: 'Japan', circuitName: 'Suzuka Circuit', date: 'April 04-06' },
        { id: 4, country: 'Bahrain', circuitName: 'Bahrain International Circuit', date: 'April 11-13' },
        { id: 5, country: 'Saudi Arabia', circuitName: 'Jeddah Corniche Circuit', date: 'April 18-20' },
        { id: 6, country: 'United States of America', circuitName: 'Miami International Autodrome', date: 'May 02-04' },
        { id: 7, country: 'Italy', circuitName: 'Autodromo Internazionale Enzo e Dino Ferrari', date: 'May 16-18' },
        { id: 8, country: 'Monaco', circuitName: 'Circuit de Monaco', date: 'May 23-25' },
        { id: 9, country: 'Spain', circuitName: 'Circuit de Barcelona-Catalunya', date: 'May 30-June 01' },
        { id: 10, country: 'Canada', circuitName: 'Circuit Gilles-Villeneuve', date: 'June 13-15' },
        { id: 11, country: 'Austria', circuitName: 'Red Bull Ring', date: 'June 27-29' },
        { id: 12, country: 'Great Britain', circuitName: 'Silverstone Circuit', date: 'July 04-06' },
        { id: 13, country: 'Belgium', circuitName: 'Circuit de Spa-Francorchamps', date: 'July 25-27' },
        { id: 14, country: 'Hungary', circuitName: 'Hungaroring', date: 'August 01-03' },
        { id: 15, country: 'Netherlands', circuitName: 'Circuit Zandvoort', date: 'August 29-31' },
        { id: 16, country: 'Italy', circuitName: 'Autodromo Nazionale Monza', date: 'September 05-07' },
        { id: 17, country: 'Azerbaijan', circuitName: 'Baku City Circuit', date: 'September 19-21' },
        { id: 18, country: 'Singapore', circuitName: 'Marina Bay Street Circuit', date: 'October 03-05' },
        { id: 19, country: 'United States of America', circuitName: 'Circuit of The Americas', date: 'October 17-19' },
        { id: 20, country: 'Mexico', circuitName: 'Autódromo Hermanos Rodríguez', date: 'May 30-June 01' },
        { id: 21, country: 'Brazil', circuitName: 'Autódromo José Carlos Pace', date: 'November 07-09' },
        { id: 22, country: 'United States of America', circuitName: 'Las Vegas Strip Circuit', date: 'November 20-22' },
        { id: 23, country: 'Qatar', circuitName: 'Lusail International Circuit', date: 'November 28-30' },
        { id: 24, country: 'Abu Dhabi', circuitName: 'Yas Marina Circuit', date: 'December 05-07' }
    ]);

    const handleEdit = () => {
        setEditedSchedule([...schedule]);
        setIsEditing(true);
    };

    const handleSave = () => {
        setSchedule([...editedSchedule]);
        setIsEditing(false);
    };

    const handleChange = (index, event) => {
        const updated = [...editedSchedule];
        updated[index][event.target.name] = event.target.value;
        setEditedSchedule(updated);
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
                            <Card.Title className='fs-3 m-0'>Schedules</Card.Title>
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
                                    <th>Country</th>
                                    <th>Circuit Name</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(isEditing ? editedSchedule : schedule).map((d, index) => (
                                    <tr key={d.id}>
                                        <td>{d.id}</td>
                                        {!isEditing ? (
                                            <>
                                                <td>{d.country}</td>
                                                <td>{d.circuitName}</td>
                                                <td>{d.date}</td>
                                            </>
                                        ) : (
                                            <>
                                                <td><input type="text" name="country" value={d.country} onChange={(e) => handleChange(index, e)} /></td>
                                                <td><input type="text" style={{width:'400px'}} name="circuitName" value={d.circuitName} onChange={(e) => handleChange(index, e)} /></td>
                                                <td><input type="text" name="date" value={d.date} onChange={(e) => handleChange(index, e)} /></td>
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

export default Schedule;
