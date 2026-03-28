import { useState } from 'react';
import General from './components/general.jsx';
import Education from './components/education.jsx';
import Work from './components/work.jsx';
import './styles/app.css';

export default function App(){
    const [info, setInfo] = useState({
        fullname: '',
        email: '',
        phone: '',
        school: '',
        title: '',
        school_period: '',
        company: '',
        position: '',
        responsibility: '',
        working_period: ''
    })

    return (
    <>
        <General oldState={info} setInfo={setInfo} />
        <Education oldState={info} setInfo={setInfo} />
        <Work oldState={info} setInfo={setInfo} />

        <main className="resume">
        <h1 className="resume-title">Resume</h1>

        <section className="resume-section">
            <h2>General Information</h2>
            <p><strong>Fullname:</strong> {info.fullname}</p>
            <p><strong>Email:</strong> {info.email}</p>
            <p><strong>Phone:</strong> {info.phone}</p>
        </section>

        <section className="resume-section">
            <h2>Education</h2>
            <p><strong>School:</strong> {info.school}</p>
            <p><strong>Title:</strong> {info.title}</p>
            <p><strong>Period:</strong> {info.school_period}</p>
        </section>

        <section className="resume-section">
            <h2>Work Experience</h2>
            <p><strong>Company:</strong> {info.company}</p>
            <p><strong>Position:</strong> {info.position}</p>
            <p><strong>Responsibility:</strong> {info.responsibility}</p>
            <p><strong>Period:</strong> {info.working_period}</p>
        </section>
        </main>
    </>
    );
}