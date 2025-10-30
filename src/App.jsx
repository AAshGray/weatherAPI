import { useState } from 'react'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Item from './components/Item'
import './App.css'

export default function App() {
  const [countryCode, setCode] = useState(null);
  const [countryData, setData] = useState();
  const[codes, setCodes] = useState([]);
  const[selected, setSelected] = useState([]);
  
    useEffect(function () {
    try {
      fetch('https://restcountries.com/v3.1/all?fields=cca2')
        .then(res => res.json())
        .then(data => setCodes(data.map(c=> c.cc2)))
    } catch (error) {
     console.log(error);
    }
  }, [])


  // function fetchCurrency () {
  //   try {
  //     fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`)
  //       .then(res => res.json())
  //       .then(data => setData(data))
  //   } catch (error) {
  //     console.log(error);
  //   }



  return (
    <div>
      <Header />
      {!countryData ? <p>loading</p> : <Item country={countryData[0]} />}
    

     <form>
     <label htmlFor="codes">
      Choose a code:
      <select
        id="codes"
        name="codes"
        value={selected}               
        onChange={(event) => setSelected(event.target.value)}
      >
        {(codes || []).map((el) => (
          <option key={el} value={el}>
            {el}
          </option>
        ))}
      </select>
    </label>
      <button type="submit"></button>
     </form>
      
      <Footer />
    </div>
  )
}
