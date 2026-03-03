import React from 'react'
import { MdDelete } from "react-icons/md";

const Table = ({ userData ,deleteUser}) => {
  return (
    <table border={1} cellSpacing={0} width="100%" style={{ textAlign: "center" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Img</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {userData.map((ele) => (
          <tr key={ele.id}>
            <td>{ele.id}</td>
            <td>{ele.login}</td>
            <td>
              <img src={ele.avatar_url} alt={ele.login} width={100} />
            </td>
            <td>
              <MdDelete
                size={30}
                fill="red"
                style={{ cursor: "pointer" }}
                onClick={()=>deleteUser(ele.id)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;