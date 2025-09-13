import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './style.css';
import FormInput from './Forminput';

const SignupForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    bio: '',
    gender: '',
    dob: '',
    country: '',
    hobbies: [],
    terms: false,
    resume: null
  });

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);


  const handleValueChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.fullName) tempErrors.fullName = 'Full Name is required';
    if (!formData.email) tempErrors.email = 'Valid Email is required';
    if (!formData.password) tempErrors.password = 'Password is required';
    if (!formData.bio) tempErrors.bio = 'Bio is required';
    if (!formData.gender) tempErrors.gender = 'Gender is required';
    if (!formData.dob) tempErrors.dob = 'Date of Birth is required';
    if (!formData.country) tempErrors.country = 'Country is required';
    if (formData.hobbies.length === 0) tempErrors.hobbies = 'Select at least one hobby';
    if (!formData.terms) tempErrors.terms = 'You must accept terms';
    if (!formData.resume) tempErrors.resume = 'Resume upload is required';

    return tempErrors;
  };

const handleSubmit = (e) => {
  e.preventDefault();
  const tempErrors = validate();
  setErrors(tempErrors);

  if (Object.keys(tempErrors).length === 0) {
    toast.success('Form submitted successfully!');
    console.log('Submitted Data:', formData);

    setSubmittedData(formData);

    // Reset form data after success
    setFormData({
      fullName: '',
      email: '',
      password: '',
      bio: '',
      gender: '',
      dob: '',
      country: '',
      hobbies: [],
      terms: false,
      resume: null
    });
  } else {
    const firstError = Object.values(tempErrors)[0];
    toast.error(firstError);
  }
};

  return (
    <div className="container">
      <h2>Signup Form</h2>

      <form onSubmit={handleSubmit}>
        <FormInput
          type="text"
          name="fullName"
          label="Full Name"
          placeholder="Enter full name"
          onValueChange={handleValueChange}
          error={errors.fullName}
        />

        <FormInput
          type="email"
          name="email"
          label="Email"
          placeholder="Enter email"
          onValueChange={handleValueChange}
          error={errors.email}
        />

        <FormInput
          type="password"
          name="password"
          label="Password"
          placeholder="Enter password"
          onValueChange={handleValueChange}
          error={errors.password}
        />

        <FormInput
          type="textarea"
          name="bio"
          label="Bio"
          placeholder="Tell us about yourself"
          onValueChange={handleValueChange}
          error={errors.bio}
        />

        <FormInput
          type="radio"
          name="gender"
          label="Gender"
          options={[
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' },
            { value: 'other', label: 'Other' }
          ]}
          onValueChange={handleValueChange}
          error={errors.gender}
        />

        <FormInput
          type="date"
          name="dob"
          label="Date of Birth"
          onValueChange={handleValueChange}
          error={errors.dob}
        />

        <FormInput
          type="select"
          name="country"
          label="Country"
          options={[
            { value: 'usa', label: 'USA' },
            { value: 'india', label: 'India' },
            { value: 'uk', label: 'UK' }
          ]}
          onValueChange={handleValueChange}
          error={errors.country}
        />

        <FormInput
          type="checkbox-group"
          name="hobbies"
          label="Hobbies"
          options={[
            { value: 'reading', label: 'Reading' },
            { value: 'sports', label: 'Sports' },
            { value: 'music', label: 'Music' }
          ]}
          onValueChange={handleValueChange}
          error={errors.hobbies}
        />

        <FormInput
          type="file"
          name="resume"
          label="Upload Resume"
          onValueChange={handleValueChange}
          error={errors.resume}
        />
         <FormInput
          type="checkbox"
          name="terms"
          label="I accept terms"
          onValueChange={handleValueChange}
          error={errors.terms}
        />
        <button type="submit">Submit</button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
       {submittedData && (
      <div style={{ marginTop: '20px', background: '#f9f9f9', padding: '10px', borderRadius: '5px' }}>
        <h3>Submitted Data:</h3>
        <pre>{JSON.stringify(submittedData, null, 2)}</pre>
      </div>
    )}
    </div>
  );
};

export default SignupForm;
