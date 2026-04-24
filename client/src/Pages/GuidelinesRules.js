import React from "react";
import "../Styles/Guidelines.css"; // Add styles if needed

const Guidelines = () => {
  return (
    <div className="guidelines-container">
      <h1>Guidelines / Rules</h1>
      <hr />
      
      <section className="guideline-section">
        <h2>Attendance Policy</h2>
        <p>
          Attendance is compulsory for all classes. Any absence must be approved
          by the concerned faculty member, and a leave letter must be submitted
          to the Director\u2019s office. Students are expected to be punctual for classes.
          A minimum of <strong>75% attendance</strong> in each subject is mandatory to
          appear for the End Semester Examinations.
        </p>
      </section>
      
      <section className="guideline-section">
        <h2>Pass Requirements</h2>
        <ul>
          <li>The <strong>End Semester Examination (ESE)</strong> is conducted for <strong>100 marks</strong>, and the <strong>Continuous Internal Assessment (CIA)</strong> is for <strong>50 marks</strong>.</li>
          <li>The total marks for both CIA and ESE is <strong>150 marks</strong>.</li>
          <li>Minimum requirements:
            <ul>
              <li><strong>40%</strong> in the Continuous Internal Assessment (CIA).</li>
              <li><strong>40%</strong> in the End Semester Examination (ESE).</li>
            </ul>
          </li>
          <li>An aggregate of <strong>50%</strong> is required to clear each semester.</li>
        </ul>
      </section>
      
      <section className="guideline-section">
        <h2>Continuous Internal Assessment (CIA)</h2>
        <p>
          A continuous evaluation system monitors student performance and provides
          feedback based on:
        </p>
        <ul>
          <li>Class participation</li>
          <li>Assignments</li>
          <li>Written examinations</li>
          <li>Seminars</li>
          <li>Presentations</li>
          <li>Projects</li>
        </ul>
      </section>
      
      <section className="guideline-section">
        <h2>Scope for Improvement</h2>
        <p>
          Students are given opportunities to redo and improve their internal
          assessments during the course of the semester.
        </p>
      </section>
      
      <section className="guideline-section">
        <h2>Medium of Instruction</h2>
        <p>
          The medium of instruction and examination for all courses shall be
          <strong> English</strong>.
        </p>
      </section>
      
      <section className="guideline-section">
        <h2>Code of Conduct</h2>
        <ul>
          <li>
            Students should dress modestly and adhere to the dress code: <strong>Salwar Kameez</strong> or <strong>Jeans with long tops with sleeves</strong>.
          </li>
          <li><strong>Mobile phones</strong> are strictly banned in classrooms and on campus.</li>
          <li>
            Students must respect and maintain the cleanliness of campus property.
            <strong> Defacing or damaging campus property</strong> will not be tolerated.
          </li>
        </ul>
      </section>
    </div>
  );
};

export default Guidelines;
