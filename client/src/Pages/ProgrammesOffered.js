import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection
import "../Styles/ProgrammesOffered.css"; // Import the CSS file

const ProgrammesOffered = () => {
  const navigate = useNavigate(); // Initialize the navigate function

  // Function to handle redirection to the login page
  const handleApplyClick = () => {
    navigate('/student-login'); // This will redirect to the student login page
  };

  return (
    <div className="programme-container">
      <h1>Post Graduate Programmes</h1>
      <p>Here is a list of all the programmes offered by our institution:</p>
      <ul className="programme-list">
        <li className="programme-item">
         MA (English)
          <p>
            The Masters in Arts (English) Programme was started in 1991. For 16
            years, it has successfully been sending out MA English graduates who
            have spread themselves all over the globe. The MA English is a
            four-semester course designed with the objective of introducing
            students to a wide range of emerging areas of literary study, to
            inculcate in them a spirit of critical enquiry and develop their
            analytical, critical and creative faculty. Papers on language,
            structure and teaching of English have been included to orient
            students to the demands of market forces.
          </p>
          <button className="apply-button" onClick={handleApplyClick}>Apply</button>
        </li>
        <li className="programme-item">
          MCA
          <p>
            The Master of Computer Applications (MCA) is a post Graduate
            Programme affiliated to Bangalore University, started in the year
            2003 and approved by All India Council of Technical Education
            (AICTE). The course was designed with the objectives of providing a
            modern, industry-oriented education in applied computer science so
            that the students can compete in the present-day global situation.
            In the span of four semesters, students are well equipped with
            programming skills, analytical ability and strong knowledge in the
            field.
          </p>
          <button className="apply-button" onClick={handleApplyClick}>Apply</button>
        </li>
        <li className="programme-item">
          MBA
          <p>
            The Master of Business Administration (MBA) is a post Graduate
            Programme affiliated to Bangalore University, started in the year
            2007 and approved by All India Council of Technical Education
            (AICTE). The course curriculum is designed with the objective of
            providing learners up-to-date knowledge and intuitive insights into
            business and management theories and practices in the ever-changing
            business complexities.
          </p>
          <button className="apply-button" onClick={handleApplyClick}>Apply</button>
        </li>
        <li className="programme-item">
          M.Com (Financial Analysis)
          <p>
            The M.Com Financial Analysis course has been designed to develop or
            enhance the accounting and financial management skills necessary to
            function effectively within private businesses, non-profit
            organizations, and public agencies. This program also has been
            designed for people who seek to develop and apply their skills in
            the areas of auditing, taxation, information systems, and financial
            analysis, among other subjects.
          </p>
          <button className="apply-button" onClick={handleApplyClick}>Apply</button>
        </li>
        <li className="programme-item">
          M.Sc (Organic Chemistry)
          <p>
            The Masters in Organic Chemistry is a two-year full-time course
            spanned over four semesters. Organic chemistry plays an essential
            role in a large number of chemical industries. The objectives of
            this programme are to provide students with advanced knowledge of
            areas of organic chemistry. The course is designed to gain strong
            knowledge in Chemistry with practical applications of theory leading
            to research in Organic Chemistry and interdisciplinary projects related
            to Chemistry.
          </p>
          <button className="apply-button" onClick={handleApplyClick}>Apply</button>
        </li>
        <li className="programme-item">
          M.Voc. Banking and Finance
          <p>
            Department of Commerce and Management aims to impart quality
            education in the field of commerce to young women who wish to foray
            into commercial ventures. The current scenario has opened up many
            opportunities. There is a growing demand for qualified human
            resources for the banking and finance sector in the coming years, on
            account of financial inclusion, expansion of the volume of business
            and large scale retirement of personnel. The banking and finance
            industry will require professionally equipped manpower with banking
            and finance knowledge and skills together with technology familiarity,
            customer orientation and hands-on application skills.
          </p>
          <button className="apply-button" onClick={handleApplyClick}>Apply</button>
        </li>
        <li className="programme-item">
          M.Sc. Computer Science
          <p>
            The M.Sc. programme in Computer Science is designed to provide an
            insight into computing through advanced concepts, principles, strategies
            and skills supplemented with practical knowledge to effectively develop
            and work with a range of technologies to build systems and applications
            that help apply in real-time computing environments. The program combines
            strong fundamentals, projects, and team-oriented activities, leading to
            a holistic education.
          </p>
          <button className="apply-button" onClick={handleApplyClick}>Apply</button>
        </li>

        <li className="programme-item">
          M.Sc. Biological Sciences
          <p>
            The department of Biological Sciences offers M.Sc in Biological
            sciences that aims at Research skills for taking up challenges in solving
            complex biological problems. Develop into self-sustaining entrepreneurs
            with innovative approaches and initiatives. Obtain a multidisciplinary
            approach to life sciences and will be able to provide sustainable solutions
            to environmental and societal issues and provide Commitment to professional ethics.
          </p>
          <button className="apply-button" onClick={handleApplyClick}>Apply</button>
        </li>
        <li className="programme-item">
          M.Sc. Mathematics
          <p>
            Mathematics, the queen of all sciences, plays a crucial role in understanding
            ideas and problems in real life, and leads the learner to become an expert
            at answering. Accordingly, we inculcate critical thinking and logical reasoning
            to facilitate life-long learning as spelt out in the vision and mission of
            our department. We take pride in saying that we have transformed our curriculum
            from being purely classroom-based instruction to experiential learning in the
            laboratories providing a launchpad to every student to enter the IT industry.
          </p>
          <button className="apply-button" onClick={handleApplyClick}>Apply</button>
        </li>
        <li className="programme-item">
          M.Sc. Psychology
          <p>
            The Department of Psychology offers a two-year full-time M.Sc. program in
            Psychology which prepares students for applications of psychological knowledge
            in Clinic/Organizations/Industries/Research setups. This course is offered
            to those students who wish to achieve expertise in the field by providing
            scientific knowledge, research competencies and practical skills and thereby
            enable students to attain professional expertise.
          </p>
          <button className="apply-button" onClick={handleApplyClick}>Apply</button>
        </li>
      </ul>
    </div>
  );
};

export default ProgrammesOffered;
