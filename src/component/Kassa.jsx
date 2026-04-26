import React, { useEffect, useState } from 'react'
function Kassa() {
const [data, setData] = useState([])
const [savat, setSavat] = useState([])
console.log(savat);
useEffect(()=>{
  fetch('http://192.168.100.5:5000/api/products')
  .then((res)=>{return res.json()})
  .then((getData => setData(getData)))
}, [])
function addSavat(i){
const choosePro = savat.find((item)=>{
  return i.id === item.id
})
if(choosePro){
setSavat(savat.map(x=> x.id === i.id? {...choosePro, qty: choosePro.qty +1} : x))
}else{
  setSavat([...savat, {...i, qty: 1}])
}
}
  return (
    <div className='kassa'>
      <div className='card'>
        <h1>Kassa</h1>
        <table className="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">nomi</th>
      <th scope="col">soni</th>
      <th scope="col">narxi</th>
      <th scope="col">category</th>
    </tr>
  </thead>
  <tbody>
    {data.map((item, index)=>{
      return(
    <tr key={item.id} onClick={()=>{addSavat(item)}}>
      <th scope="row">{ index + 1} </th>
      <td>{item.name}</td>
       <td>{item.stock}</td>
       <td>{item.price }</td>
       <td>{item.category}</td> 
    </tr>
    )
    })}
 </tbody>
</table>
      </div>
<div className='savat'>
  <h1>savat</h1>
  <ul>
    {savat.map((item)=>{
      return(
        <li key={item.id}>
         <span>{item.name} - </span>
         <span>{item.qty} x </span>
         <span>{item.price * item.qty} </span>
        </li>
      )
    })}
  </ul>
<h1>{savat.reduce((a, b)=>a + b.price * b.qty, 0)} </h1>
<button className='btn btn-primary'>to'lash</button>
</div>
    </div>
  )
}

export default Kassa