'use client';

import {useState} from "react";

// function doA(){
//   return [100, ()=>{ console.log("1111"); }];
// }

export default function Page(){
  const [b, setB] = useState(20);

  const [reqAA,setReqAA] = useState("초기값AAA");
  const [reqBB,setReqBB] = useState("초기값BBB");
  // const [aa,setAA] = doA();
  const a = 10;
  const doAA = ()=>{
    console.log("aaaa");
    setB(b+1);
  }
  // async 여기 함수내에 뭔가 오래 걸리는 부분이 있다..
  const requestAA = async ()=>{
    const hihi = await fetch('http://localhost:8080/aa');
    // console.log(hihi);
    const result = await hihi.text();
    console.log(result);
    setReqAA(result);
  }

  const requestBB = async ()=>{
    const hihi = await fetch('http://localhost:8080/bb');
    // console.log(hihi);
    const result = await hihi.text();
    console.log(result);
    setReqBB(result);
  }

  return (
    <div>
      <div className="bg-amber-200">
        <button className="bg-amber-700" onClick={doAA}>버튼</button>
      </div>
      <div className={"bg-blue-200"}>
        <button className={"bg-blue-700"} onClick={requestAA}>/aa요청하기</button>
        <h3 className={"border border-black m-2 p-2"}>{reqAA}</h3>
      </div>
      <div className={"bg-yellow-200"}>
        <button className={"bg-yellow-700"} onClick={requestBB}>/bb요청하기</button>
        <h3 className={"border border-black m-2 p-2"}>{reqBB}</h3>
      </div>
      <h1>안녕하세요 {a}</h1>
      <h1>안녕하세요 {b}</h1>
    </div>
  )
}

// "use client";
//
// import { useState } from "react";
//
// export default function Home() {
//   const [name, setName] = useState("홍길동");
//
//   const clickButton = () => {
//     console.log("안녕하세요");
//     setName("김철수");
//   };
//
//   return (
//     <div className="flex flex-1 flex-col">
//       <h1>안녕하세요 {name}님</h1>
//       <h1>안녕하세요 {name}님</h1>
//       <h1>안녕하세요 {name}님</h1>
//       <button onClick={clickButton}>버튼</button>
//     </div>
//   );
// }
