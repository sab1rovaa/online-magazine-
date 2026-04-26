import React, { useEffect, useState } from 'react'
function Ombor() {
  const [data, setData] = useState([])
  const [editForm, setEditForm] = useState(null)
  const [formsValue, setFormsValue] = useState({name:'', stock:'', price:''})
  const [filter, setFilter] = useState('hammasi')
    function getData(){
    fetch('http://192.168.100.5:5000/api/products')
    .then((res)=>{return res.json()})
    .then(getData => setData(getData))
  }
    useEffect(()=>{
    getData()
  }, [])
const filteredData = data.filter((item)=>{
  if(filter === 'hammasi')return true ;
    return item.category === filter
});
  // setData(fillData)
  function delPro(id){
    if(confirm, ('Haqiqatan ham o`chirmoqchimisiz?')){
      fetch(`http://192.168.100.5:5000/api/products/${id}`, {
        method:'DELETE'
      })
      .then(getData)
  }
}
function editProduct(e){
  if(formsValue.name === '' || formsValue.stock === '' || formsValue.price === '' || formsValue.category === '' ){
    alert('Barcha maydonlarni to\'ldiring')
  }else{
  e.preventDefault()
  fetch(`http://192.168.100.5:5000/api/products/${editForm.id}`, {
    method:'PUT',
    headers:{
      'Content-Type':'application/json'
    },
    body:JSON.stringify(formsValue)
  })
  .then(()=>{getData(), alert('Muvaffaqiyatli o`zgartirildi'), setEditForm(null)})
}
}
  return (
    <div className='card'>
      <select value={filter} onChange={(e)=>setFilter(e.target.value)} name= "" id= "">
      <option value="hammasi">hammasi</option>
      <option value="meva">Meva</option>
      <option value="sabzavot">Sabzavot</option>
      <option value="ichimlk">Ichimlik</option>
      <option value="polizekini">Poliz ekini</option>
      <option value="yegulik">Yegulik</option>
      <option value="shirinlik">Shirinlik</option>
      <option value="kiyim-kechak">Kiyim-kechak</option>
      <option value="oyoq-kiyim">Oyoq kiyim</option>
      <option value="muzqaymoq">Muzqaymoq</option>
      <option value="boshqa">Boshqa</option>
    </select>
      <table className='table'>
          <thead>
            <tr>
              <th scope='col'>#</th>
              <th scope='col'>Nomi</th>
              <th scope='col'>Soni</th>
              <th scope='col'>Narxi</th>
              <th scope='col'>Category</th>
              <th scope='col'>Edit</th>
              <th scope='col'>Delete</th>
            </tr>
          </thead>
        <tbody>
          {filteredData.map((item, index)=>{
            return(
              <tr key={item.id}>
                <th scope='row'>{index + 1}</th>
                <td>{item.name}</td>
                <td>{item.stock}</td>
                <td>{item.price}</td>
                <td>{item.category}</td> 
              
                <td><button className='btn btn-success' onClick={()=> setEditForm(item)}>✏️Edit</button></td>
                <td><button className='btn btn-danger' onClick={()=>delPro(item.id)}>🗑️Delete</button></td>
              </tr>
            )
          })}
        </tbody>
         </table> 
        {editForm && <form action="" className='editForm' onSubmit={(e)=>editProduct(e)}>
            <input type="text" placeholder={editForm.name}  onChange={(e)=> setFormsValue({...formsValue, name: e.target.value})}/>
            <input type="number" placeholder={editForm.stock} onChange={(e)=> setFormsValue({...formsValue, stock: e.target.value})}/>
            <input type="number" placeholder={editForm.price} onChange={(e)=> setFormsValue({...formsValue, price: e.target.value})}/>
          <p>category</p>
    <select onChange={(e)=>{setFormsValue({...formsValue, category: e.target.value})}}>
      <option value="">birini tanlang</option>
      <option value="meva">Meva</option>
      <option value="sabzavot">Sabzavot</option>
      <option value="ichimlk">Ichimlik</option>
      <option value="polizekini">Poliz ekini</option>
      <option value="yegulik">Yegulik</option>
      <option value="shirinlik">Shirinlik</option>
      <option value="kiyim-kechak">Kiyim-kechak</option>
      <option value="oyoq-kiyim">Oyoq kiyim</option>
      <option value="muzqaymoq">Muzqaymoq</option>
      <option value="boshqa">Boshqa</option>
    </select>
            <button>Bekor qilish</button>
            <button>Saqlash</button>
        </form>}
    
    </div>
  )
}
export default Ombor