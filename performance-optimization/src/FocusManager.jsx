import { useEffect, useRef, useState } from "react";
import './App.css'

function FocusManager(){
    const [formData, setFormData]=useState({
        firstName:'', lastName:'', email:'', phone:'', password:'', confromPassword:''
    });
    const [errors, setErrors]=useState({});
    const [submitted, setSubmitted]= useState(false);

    const firstNameRef = useRef(null);
    const lastNameRef = useRef(null);
    const emailRef = useRef(null);
    const phoneRef = useRef(null);
    const passwordRef = useRef(null);
    const conformPasswordRef = useRef(null);

    const fieldRefs = {
        firstName :firstNameRef,
        lastName : lastNameRef,
        email : emailRef,
        phone : phoneRef,
        password: passwordRef,
        conformPassword : conformPasswordRef
    }

    const nextFieldMap = {
        firstName: 'lastName',
        lastName: 'email',
        email:'phone',
        phone: 'password',
        password: 'conformPassword',
        conformPassword: null
    }

    const prevFieldMap = {
        firstName:null,
        lastName: 'firstName',
        email:'lastName',
        phone:'email',
        password:'phone',
        confromPassword:'password'
    };

    useEffect(()=>{
        firstNameRef.current?.focus();
    }, []);

    const handleChange = (e) =>{
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]:value
        }));

        if(errors[name]){
            setErrors(prev =>({
                ...prev,
                [name]:''
            }))
        }
    };

    const handleKeyPress = (e, fieldName) =>{
        if(e.key === 'Enter'){
            e.preventDefault();

            if(e.shiftKey){
                const prevField = prevFieldMap[fieldName];
                if(prevField && fieldRefs[prevField]?.current){
                    fieldRefs[prevField].current.focus();
                }
            }else{
                const nextField = nextFieldMap[fieldName];
                if(nextField && fieldRefs[nextField]?.current){
                    fieldRefs[nextField].current.focus();
                }else{
                    handleSubmit(e);
                }
            }
        }
    }

    const validateForm = () =>{
        const newErrors = {};
        if(!formData.firstName.trim()){
            newErrors.firstName='first name is required';
        }else if(formData.firstName.length <2){
            newErrors.firstName='First name must be at least 2 characters';
        }

        if(!formData.lastName.trim()){
            newErrors.firstName='last name is required';
        }else if(formData.lastName.length <2){
            newErrors.firstName='Last name must be at least 2 characters';
        }

        if(!formData.email.trim()){
            newErrors.firstName='email is required';
        }else if(!/\S+@\S+\.\S+/.test(formData.email)){
            newErrors.firstName='Please enter valid email address';
        }

        if(!formData.phone.trim()){
            newErrors.firstName='phone number is required';
        }else if(!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))){
            newErrors.firstName='Please enter valid phone number with 10 digits';
        }

        if(!formData.password.trim()){
            newErrors.firstName='password is required';
        }else if(formData.password.length < 6){
            newErrors.firstName='Password must atlest 6 characters';
        }

        if(!formData.confromPassword){
            newErrors.firstName='please conform your password';
        }else if(formData.password !== formData.confromPassword){
            newErrors.firstName='password does not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const focusFirstError = () =>{
        const errorFields = Object.keys(errors);
        if(errorFields.length > 0){
            const firstErrorField = errorFields[0];
            fieldRefs[firstErrorField]?.current?.focus();
            fieldRefs[firstErrorField]?.current?.select();
        }
    }

    const handleSubmit = (e) =>{
        e?.preventDefault();
        const isValid=validateForm;

        if(isValid){
            setSubmitted(true);
            console.log('Form submitted', formData);

            setTimeout(()=>{
                setFormData({
                    firstName:'', 
                    lastName:'', 
                    email:'', 
                    phone:'', 
                    password:'', 
                    conformPasswordRef:''
                });
                setSubmitted(false);
                setErrors({})
            }, 300);
            firstNameRef.current?.focus();
        }else{
            focusFirstError();
        }
    }

    const getInputClass = (filedName)=>{
        return errors[filedName]? 'input-error' :'';
    }

    const getError = (fieldName)=>{
        return errors[fieldName] || '';
    }

    return (
        <div className="focus-manager">
            <h1>Registration Form</h1>
            <p className="subtitle">
                Press <kbd>Enter</kbd> to go to the next field
                Pres <kbd>shift + Enter</kbd> to go to the previous field
            </p>

            {submitted && (
                <div className="success-message">
                    Regestration successfully redirected...
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="firstName">
                        First name <span className="required">*</span>
                    </label>
                    <input 
                        ref={firstNameRef}
                        id="firstName"
                        name="firstName"
                        type="text" 
                        value={formData.firstName}
                        onChange={handleChange}
                        onKeyDown={(e)=>handleKeyPress(e, "firstName")}
                        placeholder="enter first name"
                        className={getInputClass('firstName')}
                        autoComplete='given-name'
                    />
                    {getError('firstName') && (
                        <span className="error-message">⚠️ {getError('firstName')}</span>
                    )}
                    <span className="field-hint">
                        Please press enter to go to next field
                    </span>
                </div>

                <div className="form-group">
                    <label htmlFor="lastName">
                        Second Name <span className="required">*</span>
                    </label>
                    <input
                        ref={firstNameRef}
                        id="lastName"
                        name="lastName"
                        type="text" 
                        value={formData.lastName}
                        placeholder="Enter last name"
                        onChange={handleChange}
                        onKeyDown={(e)=>{handleKeyPress(e, 'lastName')}}
                        className={getInputClass('lastName')}
                        autoComplete="family-name"
                    />
                    {getError('lastName') && (
                        <span className="error-message">⚠️ {getError('lastName')}</span>
                    )}
                    <span className="field-hint">
                        Please press enter to move to the next field
                    </span>
                </div>

                <div className="form-group">
                    <label htmlFor="email">
                        Email <span className="required">*</span>
                    </label>
                    <input 
                        ref={emailRef}
                        id="email"
                        name="email"
                        type="email" 
                        value={formData.email}
                        placeholder="Enter email Id"
                        onChange={handleChange}
                        onKeyDown={(e)=>handleKeyPress(e, 'email')}
                        className={getInputClass('email')}
                        autoComplete="email"
                    />
                    {getError('email') && (
                        <span className="error-message">⚠️ {getError('email')}</span>
                    )}
                    <span className="field-hint">
                        Please press enter to move to the next field
                    </span>
                </div>
                <div className="form-group">
                    <label htmlFor="phone">
                        Phone <span className="required">*</span>
                    </label>
                    <input 
                        ref={phoneRef}
                        id="phone"
                        name="phone"
                        type="phone" 
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        onKeyDown={(e)=>handleKeyPress(e, 'phone')}
                        className={getInputClass('phone')}
                        autoComplete="tel"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">
                        Password <span className="required">*</span>
                    </label>
                    <input 
                        ref={passwordRef}
                        id="password"
                        name="password"
                        type="password" 
                        value={formData.password}
                        placeholder="Enter your password"
                        onChange={handleChange}
                        onKeyDown={(e)=>handleKeyPress(e, 'password')}
                        className={getInputClass('password')}
                        autoComplete="new-password"
                    />
                    {getError('password') && (
                        <span className="error-message">⚠️ {getError('firstName')}</span>
                    )}
                    <span className="field-hint">
                        Please enter enter to move to the next field
                    </span>
                </div>
                <div className="form-group">
                    <label htmlFor="conformPassword">
                        Conform password <span className="required">*</span>
                    </label>
                    <input 
                        ref={conformPasswordRef}
                        id="conformPassword"
                        name="conformPassword"
                        type="password"
                        value={formData.confromPassword}
                        placeholder="Enter password to conform"
                        onChange={handleChange}
                        onKeyDown={(e)=>handleKeyPress(e, 'conformPassword')}
                        className={getInputClass('conformPassword')}
                        autoComplete="new-password"
                    />
                    {getError('conformPassword') && (
                        <span className="error-message">⚠️ {getError('firstName')}</span>
                    )}
                    <span className="field-hint">
                        Press Enter to submit the form
                    </span>
                </div>
                <div className="form-actions">
                    <button type="submit" className="submit-btn">
                        📤 Register
                    </button>
                    <button
                        type="submit"
                        className="reset-btn"
                        onClick={()=>{
                            setFormData({
                                firstName:'', lastName:'', phone:'', email:'', password:'', confromPassword:''
                            })
                            setErrors({})
                            firstNameRef.current?.focus()
                        }}
                    >
                        🔄 Reset
                    </button>
                </div>

                {/* Keyboard shortcuts info */}
                <div className="keyboard-shortcuts">
                    <h4>⌨️ Keyboard Shortcuts</h4>
                    <ul>
                        <li>
                            <kbd>Enter</kbd> → Move to next field
                        </li>
                        <li>
                            <kbd>Shift</kbd> + <kbd>Enter</kbd> → Move to previous field
                        </li>
                        <li>
                            <kbd>Enter</kbd> on last field → Submit form
                        </li>
                        <li>
                            <kbd>Tab</kbd> → Normal tab navigation
                        </li>
                    </ul>
                </div>
            </form>

            {/* Current Focus Indicator */}
            <div className="focus-indicator">
                <h4>🎯 Current Field Status</h4>
                <div className="field-status">
                    {Object.entries(fieldRefs).map(([name, ref]) => (
                        <div key={name} className="status-item">
                            <span className="status-label">{name}:</span>
                            <span className={`status-value ${ref.current === document.activeElement ? 'active' : ''}`}>
                                {ref.current === document.activeElement ? '📍 Focused' : '⚪ Not focused'}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default FocusManager;