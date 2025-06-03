
import {useEffect, useState} from "react";

function Details() {

  // let [Detail, setDetails] = useState([
  //   {id:1,name:"Abhi",age:25,emailI:"abhi@gmail.com"},
  //   {id:2,name:"Abhi1",age:24,emailId:"abhi1@gmail.com"}
  // ]);
  const [count, setCount] = useState(0)
  const [calculation, setcalc] = useState(0)

  useEffect(() =>{
    setcalc(count*2)
  }, [count])

  // function Setvalue() {
    // setDetails(Detail.age = 27);
  // }

  return (
    <>
      {/* <ul>
        {Detail.map((p) => <li key={p.id}>{p.name}<br></br>{p.age}<br></br>{p.emailId}<button >Change Value</button></li>)}
      </ul> */}
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <p>Calculation: {calculation}</p>
    </>
  );
}
export default Details;
