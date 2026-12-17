'use client';

import {useState} from "react";

export default function Update() {
  const [id,setId] = useState("1");
  const [title,setTitle] = useState("제목수정");
  const [author,setAuthor] = useState("저자수정");
  const [desc,setDesc] = useState("설명수정");

  // 수정 함수...
  const updateBook = async () => {
    const book = {title,author,desc};
    try{
      console.log(book);
      console.log("책 수정완료")
    }catch (error) {
      console.log("책 수정실패")
      console.log(error);
    }

  }

  return (
    <div>
      <div>
        <h1 className={"text-3xl"}>책수정</h1>
        <div className={"m-1"}>
          책 번호 : <input className={"outline-1 rounded p-1"} value={id}
                        onChange={(e)=>{ setId(e.target.value); }}/>
        </div>
        <div className={"m-1"}>
          책 제목 : <input className={"outline-1 rounded p-1"} value={title}
                        onChange={(e)=>{ setTitle(e.target.value); }}/>
        </div>
        <div className={"m-1"}>
          책 저자 : <input className={"outline-1 rounded p-1"} value={author}
                        onChange={(e)=>{ setAuthor(e.target.value); }}/>
        </div>
        <div className={"m-1"}>
          책 설명 : <input className={"outline-1 rounded p-1"} value={desc}
                        onChange={(e)=>{ setDesc(e.target.value); }}/>
        </div>
      </div>
      <button
        className={"m-1 p-1 bg-blue-400 rounded"}
        onClick={updateBook}>수정하기
      </button>
    </div>
  )
}