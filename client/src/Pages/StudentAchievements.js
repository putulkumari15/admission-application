import React from "react";

const RankHolders = () => (
  <div>
    <h2>Rank Holders (2022)</h2>
    <ul>
      <li>I Rank MA - Samriddha Goswami (2020-2022)</li>
      <li>I Rank MBA – Rakshika Palani (2020-2022)</li>
      <li>I Rank MCA – Chaithra R (2019-2022)</li>
      <li>I Rank MCA – M Komal Singh (2020-2022)</li>
      <li>I Rank M.Com (FA) – Shabi Zehra (2020-2022)</li>
      <li>I Rank MSc Chemistry (Organic) – Sonika Prasad (2020-2022)</li>
    </ul>
  </div>
);

const GeneralProficiency = ({ program, semesterData }) => (
  <div>
    <h3>{program}</h3>
    <table border="1">
      <thead>
        <tr>
          <th>Semester</th>
          <th>Name</th>
          <th>Year</th>
        </tr>
      </thead>
      <tbody>
        {semesterData.map((data, index) => (
          <tr key={index}>
            <td>{data.semester}</td>
            <td>{data.name}</td>
            <td>{data.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const StudentAchievements = () => {
  const maProficiency = [
    { semester: "I Sem MA", name: "Kriti M Kaushik", year: "2022-2023" },
    { semester: "II Sem MA", name: "Aparna B S", year: "2021-2022" },
    { semester: "III Sem MA", name: "Aparna B S", year: "2022-2023" },
    { semester: "IV Sem MA", name: "Samriddha Goswami", year: "2021-2022" },
  ];

  const mbaProficiency = [
    { semester: "II Sem MBA", name: "Sheetal Yadav", year: "2021-2022" },
    { semester: "III Sem MBA", name: "Chandrika P V", year: "2022-2023" },
    { semester: "IV Sem MBA", name: "Niharika Yogaraj", year: "2021-2022" },
  ];

  const mcaProficiency = [
    { semester: "II Sem MCA", name: "Prerana D Saligram", year: "2021-2022" },
    { semester: "III Sem MCA", name: "Prerana D Saligram", year: "2022-2023" },
    { semester: "IV Sem MCA", name: "M Komal Singh", year: "2021-2022" },
    {
      semester: "VI Sem MCA",
      name: "Syeda Saniya Kayeenath",
      year: "2021-2022",
    },
  ];

  const mcomProficiency = [
    {
      semester: "I Sem M.Com (FA)",
      name: "Miriam Princy S",
      year: "2022-2023",
    },
    { semester: "II Sem M.Com (FA)", name: "Jyoti Joshi", year: "2021-2022" },
    { semester: "III Sem M.Com (FA)", name: "Jyoti Joshi", year: "2022-2023" },
    { semester: "IV Sem M.Com (FA)", name: "Shabi Zehra", year: "2021-2022" },
  ];

  const mscChemistryProficiency = [
    { semester: "I Sem", name: "Shreyoshi Das", year: "2022-2023" },
    { semester: "II Sem", name: "Patnool Shama", year: "2021-2022" },
    { semester: "III Sem", name: "Sowmya N", year: "2022-2023" },
    { semester: "IV Sem", name: "Abhirami Krishna", year: "2021-2022" },
  ];

  const mvocBankingProficiency = [
    { semester: "II Sem", name: "Asha R", year: "2021-2022" },
    { semester: "III Sem", name: "Asha R", year: "2022-2023" },
  ];

  const bscMscProficiency = [
    { semester: "VII Sem", name: "Sanchia Petrina Rao", year: "2022-2023" },
  ];

  return (
    <div>
      <RankHolders />
      <GeneralProficiency program="MA" semesterData={maProficiency} />
      <GeneralProficiency program="MBA" semesterData={mbaProficiency} />
      <GeneralProficiency program="MCA" semesterData={mcaProficiency} />
      <GeneralProficiency program="M.Com (FA)" semesterData={mcomProficiency} />
      <GeneralProficiency
        program="MSc Chemistry (Organic)"
        semesterData={mscChemistryProficiency}
      />
      <GeneralProficiency
        program="M.Voc (Banking and Finance)"
        semesterData={mvocBankingProficiency}
      />
      <GeneralProficiency
        program="BSc MSc Integrated (Clinical Psychology)"
        semesterData={bscMscProficiency}
      />
    </div>
  );
};

export default StudentAchievements;
