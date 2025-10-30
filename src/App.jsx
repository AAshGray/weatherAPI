import { useState } from 'react'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Item from './components/Item'
import './App.css'

export default function App() {
  const [countryCode, setCode] = useState("");
  const [countryData, setData] = useState();
  const[codes, setCodes] = useState([]);
  const[selected, setSelected] = useState(false);
  const[buttonClicked, setButtonClicked] = useState(false);
  const [loading, setLoading] = useState(false);
  
  useEffect(function () {
    try {
      fetch('https://restcountries.com/v3.1/all?fields=cca2')
        .then(res => res.json())
        .then(data => setCodes(data.map(c => c.cca2)))
    } catch (error) {
     console.log(error);
     setLoading(false)
    }
  }, [])


  function fetchCurrency() {
    if (!countryCode) {
      setSelected(false);
      return;
    }

    setLoading(true);  

    fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false); 
      })
      .catch(error => {
        console.log(error);
        setLoading(false);
      });
  }

  return (
    <div className="app">
      <Header />

      <div className="output-area">
        {buttonClicked && loading && <p>loading...</p>}
        {!loading && countryData && <Item country={countryData[0]} />}
        {buttonClicked && !selected && !loading && <p>Nothing Selected</p>}
      </div>
     
      
    <label>
      Choose a code:
      <select
        id="codes"
        name="codes"
        value={countryCode}
        onChange={(event) => {setCode(event.target.value); setSelected(true);}}>
        
        <option value="">--Select a code--</option>
        {(codes || []).map((el) => (
        <option key={el} value={el}> {el}</option>))}
      
      </select>
    </label>

    <button type="button" onClick={() => {setButtonClicked(true); fetchCurrency();}}>
    Get Currency
    </button>
      
      <Footer />
    </div>
  )
}
