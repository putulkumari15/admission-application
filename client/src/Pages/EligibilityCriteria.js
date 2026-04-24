import React from 'react';
import "../Styles/EligibilityCriteria.css";

const EligibilityCriteria = () => {
  return (
    <div className="eligibility-container">
      <h1>Eligibility Criteria</h1>

      <div className="eligibility-box">
        <h2>M.A (English)</h2>
        <ul>
          <li>A Bachelor's Degree in any subject from a recognized Indian University.</li>
          <li>
            Students who have majored in English literature must have a minimum of 50% in optional English 
            all three years put together or a minimum of 55% in General English for two years.
          </li>
          <li>
            Students of other subjects must have a minimum of 50% aggregate for all subjects and a minimum of 
            55% in General English for two years.
          </li>
        </ul>
      </div>

      <div className="eligibility-box">
        <h2>MBA</h2>
        <p>
          Candidates who have passed any undergraduate examination or equivalent examination and obtained an 
          aggregate minimum of 50% marks taken together in all the subjects in all the years are eligible to apply.
        </p>
      </div>

      <div className="eligibility-box">
        <h2>MCA</h2>
        <p>
          Candidates who have passed any undergraduate examination or equivalent examination with Mathematics / 
          Statistics / Computer Science / Computer Applications / Business Mathematics / Business Statistics as one 
          of the optional subjects and obtained an aggregate minimum of 50% marks taken together in all the subjects 
          in all the years are eligible to apply.
        </p>
      </div>

      <div className="eligibility-box">
        <h2>M.Com (Financial Analysis)</h2>
        <p>
          Bachelor’s or Master’s Degree in Commerce / Accounting / Management and MA (Economics) of Bangalore 
          University or any recognized University with a minimum of 50% aggregate in core subjects in the qualifying 
          examinations are eligible.
        </p>
      </div>

      <div className="eligibility-box">
        <h2>M.Sc (Organic Chemistry)</h2>
        <p>
          A Bachelor’s Degree in Science with Chemistry as a paper from a recognized Indian University with a minimum 
          of 50% aggregate. Students must have a minimum of 50% average in Chemistry for three years and studied 
          Mathematics at 12th / Pre-University level.
        </p>
      </div>

      <div className="eligibility-box">
        <h2>M.Sc (Computer Science)</h2>
        <ul>
          <li>
            B.Sc. (Computer Science) or BCA with Mathematics as one of the subjects and at least 50% aggregate marks 
            of all optional subjects (throughout 3 years B.Sc. / BCA course), B.Sc. PCM with PG Diploma / Certificate 
            in Computer Science of duration one year.
          </li>
          <li>
            The minimum requirements for SC / ST candidates are relaxed in accordance with University regulations.
          </li>
        </ul>
      </div>

      <div className="eligibility-box">
        <h2>M.Sc (Biological Sciences)</h2>
        <p>
          B.Sc. graduates with at least 40% marks in the aggregate of all subjects and 50% marks in the aggregate of 
          all optional subjects, with any three of the following subjects: Chemistry, Bio-Chemistry, Botany, Applied 
          Botany, Zoology, Applied Zoology, Environmental Science, Microbiology, Biotechnology, Genetics, Applied 
          Genetics, and Sericulture, are eligible.
        </p>
      </div>

      <div className="eligibility-box">
        <h2>M.Sc (Mathematics)</h2>
        <p>
          Graduates who have secured 40% marks in the aggregate of all subjects and at least 50% marks in Mathematics 
          (cognate subject) at the degree level are eligible.
        </p>
      </div>

      <div className="eligibility-box">
        <h2>M.Sc (Psychology)</h2>
        <p>
          Graduates who have secured 40% marks in the aggregate of all subjects and at least 50% marks in Psychology 
          (cognate subject) at the degree level are eligible.
        </p>
      </div>

      <div className="eligibility-box">
        <h2>M.Sc (Wellness Counselling)</h2>
        <p>
          Candidates who have passed the Undergraduate degree examination with 50% aggregate marks from any recognized 
          University in India or abroad recognized by UGC / AIU are eligible to apply. Students appearing for their final 
          degree examinations in March-June 2023 are also eligible to apply (Applicants who are in the last year of their 
          studies should have secured 50% or above aggregate in all the Semesters / Years of Undergraduate Examinations 
          conducted so far).
        </p>
      </div>

      <div className="eligibility-box">
        <h2>M.Com (General)</h2>
        <p>
          Candidates who have passed the three-year B.Com./ B.B.A. degree examination of any University considered as 
          equivalent thereto, provided they have obtained not less than 50% (45% for SC/ST/Category-I candidates) marks 
          in the aggregate in Commerce subjects.
        </p>
      </div>

      <div className="eligibility-box">
        <h2>M.Voc (Banking and Finance)</h2>
        <p>
          Graduates who have completed B. Voc. (Banking and Finance) or any equivalent/relevant degree program from a 
          recognized university are eligible to seek admission to the M. Voc. – Banking & Finance master degree program. 
          Students appearing for their final examinations in the current year can also apply.
        </p>
      </div>
    </div>
  );
};

export default EligibilityCriteria;
