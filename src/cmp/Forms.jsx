import { useState } from "react";

function Forms() {
    const [entries, setEntries] = useState([]);
    const [formData, setFormData] = useState({
        id: "",
        name: "",
        email: "",
        age: "",
        address: ""
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        setEntries(prev => [...prev, formData]);
        setFormData({
            id: "",
            name: "",
            email: "",
            age: "",
            address: ""
        });
    };

    return (
        <>
            <input type="number" name="id" placeholder="Enter ID" value={formData.id} onChange={handleChange} /><br></br>
            <input type="text" name="name" placeholder="Enter Your Name" value={formData.name} onChange={handleChange} /><br></br>
            <input type="email" name="email" placeholder="Enter Your Email" value={formData.email} onChange={handleChange} /><br></br>
            <input type="number" name="age" placeholder="Enter Your Age" value={formData.age} onChange={handleChange} /><br></br>
            <textarea name="address" placeholder="Enter Your Address" value={formData.address} onChange={handleChange} /><br></br>

            <button onClick={handleSave}>Save</button>

            <table border="1">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Address</th>
                    </tr>
                </thead>
                <tbody>
                    {entries.map((entry, index) => (
                        <tr key={index}>
                            <td>{entry.name}</td>
                            <td>{entry.email}</td>
                            <td>{entry.age}</td>
                            <td>{entry.address}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default Forms;
