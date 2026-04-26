import React, { useState } from 'react'
function YangiTovar() {
  const[product, setProduct] = useState({name: '', stock: '', price: '', category: ''})
  function addProduct(e){
    if(product.category === '') {
      alert('Kategoriyani tanlang')
    }else{
      e.preventDefault()
      fetch("http://192.168.100.5:5000/api/add-product", {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(product)
      })
      .then((data)=>{console.log(`${data} qo'shildi`)
    })
    }
  }
  return (
    <div className='yangitovar'>
    <h1>YangiTovar</h1>
  <form action="" onSubmit={(e)=>{addProduct(e)}}>
    <input type="text" placeholder='nomi' onChange={(e)=>{setProduct({...product, name: e.target.value})}} />
    <input type="number" placeholder='soni' onChange={(e)=>{setProduct({...product, stock: e.target.value})}} />
    <input type="number" placeholder='narxi' onChange={(e)=>{setProduct({...product, price: e.target.value})}} />
    <p>category</p>
    <select onChange={(e)=>{setProduct({...product, category: e.target.value})}}>
      <option value=" ">birini tanlang</option>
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
    <button>Qo'shish</button>
  </form>
    </div>
  )
}
export default YangiTovar