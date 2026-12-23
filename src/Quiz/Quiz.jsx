import { useState } from "react"

function Quiz() {
  // Questions & Answer Array
  const data = [
    {
    question:"Which is the smallest country in the world by land area?",
    option1: "Australia",
    option2: "Belgium",
    option3: "Vatican city",
    option4: "china", 
    ans: 3
  },
  {
    question:"Which planet is known as the 'Red Planet'?",
    option1: "Saturn",
    option2: "Venus",
    option3: "Mercury",
    option4: "Mars",
    ans:4
  },
  {
    question:"Which is the tallest mountain in the world?",
    option1: "Mount Everest",
    option2: "Mount Fuji",
    option3: "Mount Rainier",
    option4: "mount Elbrus",
    ans: 1 
  },
  {
    question:"Who was the first man to step on the moon?",
    option1: "Buzz Aldrin",
    option2: "Neil Armstrong",
    option3: "Harrison Schmitt",
    option4: "Pete Conrad", 
    ans:2
  },
  {
    question:"Which continent has the highest number of countries",
    option1: "Europe",
    option2: "North America",
    option3: "Asia",
    option4: "Africa",
    ans: 4 
  }]


let [index, setIndex] = useState(0); 
let [question, setQuestion] = useState(data[index]); 
let [lock, setLock] = useState(false);  
let [result, setResult] = useState(false); 

const checkAnswer = (e,ans) => {
  if(lock === false){
    if(question.ans === ans){
    e.target.classList.add("Correct")
    setLock(true)      
  }
  else{
    e.target.classList.add("Incorrect")
    setLock(false)  
  }
  }
}

const next = () =>{
  if(lock === true){
    if(index === data.length-1){
      setResult(true);
      return;
    }
    document.querySelectorAll(".Correct, .Incorrect").forEach(option =>{
      option.classList.remove("Correct", "Incorrect")
    })
   
    setIndex(prev => prev + 1)
    setQuestion(data[index + 1])
    setLock(false)    
  }
}
  return (
    <>
      <div className="container">
        <h1>Quiz App</h1>
        <hr/>
        {result?<></>:<>
          <h2>{index+1}. {question.question} </h2>
          <ul>
            <li onClick={(e)=>{checkAnswer(e,1)}}>{question.option1}</li>
            <li onClick={(e)=>{checkAnswer(e,2)}}>{question.option2}</li>
            <li onClick={(e)=>{checkAnswer(e,3)}}>{question.option3}</li>
            <li onClick={(e)=>{checkAnswer(e,4)}}>{question.option4}</li>
          </ul>
          <button onClick= {next}>Next</button>
          <div className="index">{index+1} of {data.length} questions</div>   
        </>} 

         {result?<>
         <h1>End of Quiz</h1>
         </>:<></>} 
          
      </div>        
    </>
  )
}
  
export default Quiz