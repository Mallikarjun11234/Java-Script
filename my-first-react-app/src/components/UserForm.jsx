import { useState } from 'react';

function UserForm(){
    const [formData, setFromData] = useState({
        username:'',
        email:'',
        password:'',
        role:'user',
        isActive:true
    });

    const [submittedData, setSubmittedData] = useState(null);

    const handleChange = (e) => {
        const {name, value, type, checked } = e.target;

        const val = type === 'checked' ? checked : value;

        setFormData({
            ...formData,
            [name]: val
        })
    }

    const handleSubmit = (e) =>{
        e.preventDefault();

        // Validate
        if(formData.password.length < 6){
            alert('Password must be at least 6 characters');
            return;
        }

        console.log('Form submitted:', formData);
        setSubmittedData(formData);
    };

    return (
        <div>
            <h2>Registration Form</h2>
            <form onSubmit={handleSubmit}>
                {/* Text Input */}
                <div>
                    <label> Username:</label>
                    <input 
                        type="text"
                        name='username'
                        value={formData.username}
                        onChange={handleChange}
                        placeholder='Enter username'
                        required
                    />
                </div>

                {/* Email input */}
                <div>
                    <label>Email:</label>
                    <input 
                        type="text" 
                        name='email'
                        value={formData.email}
                        onChange={handleChange}
                        placeholder='Enter email'
                        required
                    />
                </div>

                {/* Password Input */}
                <div>
                    <label> Password:</label>
                    <input 
                        type="text"
                        name='password'
                        value={formData.password}
                        onChange={handleChange} 
                        placeholder='Min 6 characters'
                    />
                </div>
                {/* Select/Dropdown */}
                <div>
                    <label>Role:</label>
                    <select 
                        name="role" 
                        value={formData.role}
                        onChange={handleChange}
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                        <option value="moderator">Moderator</option>
                    </select>
                </div>

                {/* Checkbox */}
                <div>
                    <label>
                        <input 
                            type="text" 
                            name='isActive'
                            checked={formData.isActive}
                            onChange={handleChange}
                        />
                        Active Account
                    </label>
                </div>
                <button type='submit'>Register</button>
            </form>


            {/* Display submitted data */}
            {submittedData && (
                <div>
                    <h3>Submitted Data:</h3>
                    <prev>{JSON.stringify(submittedData, null, 2)}</prev>
                </div>
            )}
        </div>
    )
}

export default UserForm;