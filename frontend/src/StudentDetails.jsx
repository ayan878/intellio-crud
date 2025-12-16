import React from "react";

function StudentDetails() {
  return (
    <div>
      <h1>StudentDetails</h1>
      <div>
        <span>Search</span> <input />
      </div>
      <table style={{borderCollapse:"collapse"}}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile No</th>
            <th>Age</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ayan</td>
            <td>Ayanfnaskj@gmail.com</td>
            <td>25</td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default StudentDetails;
