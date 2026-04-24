import React from 'react';

// Table for Total Credits Required for Each Course
const ProgramCreditsTable = () => (
  <div>
    <h2>Total Credits Required for Each Course</h2>
    <table border="1">
      <thead>
        <tr>
          <th>Programme</th>
          <th>Minimum Credits For Courses</th>
          <th>Credit for Project Work/ Dissertation/ Internship</th>
          <th>Minimum Total Credits Required</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>MA (English)</td>
          <td>90</td>
          <td>4</td>
          <td>94</td>
        </tr>
        <tr>
          <td>MBA</td>
          <td>106</td>
          <td>8</td>
          <td>114</td>
        </tr>
        <tr>
          <td>MCA</td>
          <td>86</td>
          <td>12</td>
          <td>98</td>
        </tr>
        <tr>
          <td>M.Com (FA)</td>
          <td>106</td>
          <td>8</td>
          <td>114</td>
        </tr>
        <tr>
          <td>M.Sc</td>
          <td>95</td>
          <td>4</td>
          <td>99</td>
        </tr>
      </tbody>
    </table>
  </div>
);

// Add-on Certificate Courses, Activities, and MOOC Credits
const AdditionalCredits = () => (
  <div>
    <h2>Additional Credits Allotted for Co-Curricular Activities</h2>
    <p>
      The Post Graduate Centre offers the students the possibility of earning additional credits through extension programs that are an integral part of our academic structure. Additional credits are offered for the following activities:
    </p>
    <ul>
      <li>Add-on Certificate Courses</li>
      <li>Communication Skills and Soft Skills Courses</li>
      <li>MOOC Courses</li>
      <li>Outreach Activities</li>
    </ul>
    <p>
      Students can earn 1 or 2 credits for each activity, in accordance with the guidelines set by the department.
    </p>
  </div>
);

// Main Choice-Based Credit System Component
const ChoiceBasedCreditSystem = () => (
  <div>
    <h1>Choice-Based Credit System</h1>
    <p>
      The prominent features of the Choice-Based Credit System (CBCS) are a process of continuous evaluation of students' performance and flexibility that allows a student to progress at an optimum pace suited to her ability or convenience, subject to fulfilling the minimum requirements for continuation. A student’s performance is measured by the number of credits earned. All PG programmes are defined by the total credit requirement and a pattern of credit distribution over courses of different categories.
    </p>

    <h3>Structure of the Programme</h3>
    <ul>
      <li>Core Courses (Theory & Lab)</li>
      <li>Soft Core Courses / Skill Enhancement Courses</li>
      <li>Elective Courses</li>
      <li>Open Elective Courses</li>
      <li>Dissertation / Project Work / Internship</li>
    </ul>
    <p>
      The programmes will also include seminars, assignments, practicals, and practical training as prescribed by the respective Boards of Studies in the curriculum and syllabi, and approved by the Council.
    </p>

    <ProgramCreditsTable />
    <AdditionalCredits />
  </div>
);

export default ChoiceBasedCreditSystem;
