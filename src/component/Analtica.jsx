import React, { useEffect, useState } from 'react'
function Analtica() {
  const[anal, setAnal] = useState([])
  function getAnal(){
    fetch('http://192.168.100.5:5000/api/sales')
      .then(response => response.json())
      .then(data => setAnal(data))
  }
  useEffect(() => {
    getAnal();
  }, []);
  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">nomi</th>
            <th scope="col">soni</th>
            <th scope="col">narxi</th>
            <th scope="col">vaqti</th>
          </tr>
        </thead>
        <tbody>
          {anal.map((item, index) => (
            <tr key={item.id}>
              <th scope="row">{index + 1}</th>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>{item.total_price}</td>
              <td>{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
      )
}
export default Analtica
