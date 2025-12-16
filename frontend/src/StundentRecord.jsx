import React from "react";

function StundentRecord() {

    
  return (
    <div style={{ border: "1px solid gray" }}>
      {/* <table>
        <thead>
          <tr>
            <th>
              <span>Name</span>
            </th>
            <th>
              <span>Email</span>
            </th>{" "}
            <th>
              <span>Phone No</span>
            </th>{" "}
            <th>
              <span>Image</span>
            </th>
          </tr>
        </thead>
      </table> */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          fontWeight: "bold",
          justifyContent: "space-between",
          textAlign: "center",
        }}
      >
        <span>Name</span>
        <span>Email</span>
        <span>Phone No</span>
        <span>Image</span>
      </div>
      <div>
        <form onSubmit="" style={{ display: "flex" }}>
          <input name="name" type="text" />
          <input name="email" type="email" />
          <input name="phone" type="text" />
          <input name="iamge" type="file" />
        </form>
        <form onSubmit="" style={{ display: "flex" }}>
          <input name="name" type="text" />
          <input name="email" type="email" />
          <input name="phone" type="text" />
          <input name="iamge" type="file" />
        </form>{" "}
        <form onSubmit="" style={{ display: "flex" }}>
          <input name="name" type="text" />
          <input name="email" type="email" />
          <input name="phone" type="text" />
          <input name="iamge" type="file" />
        </form>{" "}
        <form onSubmit="" style={{ display: "flex" }}>
          <input name="name" type="text" />
          <input name="email" type="email" />
          <input name="phone" type="text" />
          <input name="iamge" type="file" />
        </form>
      </div>
      <button>Add more</button>
      <button>Delete</button>
      <button type="submit">Save</button>
    </div>
  );
}

export default StundentRecord;
