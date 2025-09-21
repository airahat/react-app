import React, { useEffect } from 'react';
import { useState } from 'react';
// import Header from './layout/Header';
// import Footer from './layout/Footer';
// import {baselink}  from './Config';

function UseState() {
  let [like, setLike] = useState(0);
  useEffect(() => {

    console.log("UseEffect Called");

  }, [like]);
  //  useEffect(()=>{},[]); structure //
  return (
    <>
    
      <h1>UseState</h1>
      {/* {baselink.link} */}
      <h2>Like:{like}</h2>
      <button onClick={() => setLike(like + 1)}>👍</button>
      {/* {like > 0?
    <button onClick={()=>setLike(like-1)}>Dislike</button>
    :null
    } */}
      {like > 0 &&
        <button onClick={() => setLike(like - 1)}>👎</button>
      }

    </>
  )
}

export default UseState;