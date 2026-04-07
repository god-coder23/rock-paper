import { Newspaper, Scissors, Stone, User } from 'lucide-react'
import React, { useState } from 'react'

const App = () => {
  const [scoreYou, setScoreYou] = useState(0)
  const [scorecom, setScorecom] = React.useState(0);
  const [computer, setcomputer] = React.useState("Stone");
  const [userRes, setUserRes] = React.useState("Stone");
  const [history, setHistory] = React.useState([]);
  const reset = () =>{
    setScoreYou(0)
    setScorecom(0)
  }
  const computerRes = () => {
    const value = Math.random() * 10
    if (value < 4){
      setcomputer("Stone")
    }
    else if (value < 7){
      setcomputer("Paper")
    }
    else{
      setcomputer("Scissor")
    }
  }
  
  const userInput = (choice) => {
    setUserRes(choice)
    computerRes()
    calculateScore(choice)
  }
  
  const calculateScore = (userChoice) => {
    let computerChoice = computer
    const value = Math.floor(Math.random() * 3)
    if (value < 4){
      computerChoice = "Stone"
    }
    else if (value < 7){
      computerChoice = "Paper"
    }
    else{
      computerChoice = "Scissor"
    }
    
    if (computerChoice === userChoice) {
      return
    }
    setHistory([computer,userRes])
    if (computerChoice === "Stone" && userChoice === "Paper"){
      setScoreYou(scoreYou + 1)
    }
    else if (computerChoice === "Stone" && userChoice === "Scissor"){
      setScorecom(scorecom + 1)
    }
    else if (computerChoice === "Paper" && userChoice === "Scissor"){
      setScoreYou(scoreYou + 1)
    }
    else if (computerChoice === "Paper" && userChoice === "Stone"){
      setScorecom(scorecom + 1)
    }
    else if (computerChoice === "Scissor" && userChoice === "Stone"){
      setScoreYou(scoreYou + 1)
    }
    else if (computerChoice === "Scissor" && userChoice === "Paper"){
      setScorecom(scorecom + 1)
    }
  }
  return (
    <div className='min-h-screen bg-white'>
      {/* Header */}
      <div className='text-center py-8 border-b'>
        <h1 className='text-4xl font-bold text-gray-800'>Rock Paper Scissors</h1>
      </div>

      {/* Score Display */}
      <div className='flex justify-center my-8'>
        <div className='bg-gray-100 rounded-lg px-8 py-4 border border-gray-300'>
          <div className='flex items-center gap-6'>
            <div className='text-center'>
              <p className='text-gray-600 text-sm mb-2'>Computer</p>
              <p className='text-3xl font-bold text-gray-800'>{scorecom}</p>
            </div>
            <div className='text-2xl text-gray-400'>:</div>
            <div className='text-center'>
              <p className='text-gray-600 text-sm mb-2'>You</p>
              <p className='text-3xl font-bold text-gray-800'>{scoreYou}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Game Display */}
      <div className='flex justify-center gap-8 my-10 px-4'>
        {/* Computer's Choice */}
        <div className='text-center'>
          <p className='text-gray-600 text-sm mb-3'>Computer</p>
          <div className='bg-gray-200 rounded-lg p-8 border border-gray-300'>
            <div className='text-gray-700 text-6xl'>
              {computer == "Stone" && <Stone size={80} />}
              {computer == "Paper" && <Newspaper size={80} />}
              {computer == "Scissor" && <Scissors size={80} />}
            </div>
          </div>
          <p className='mt-3 text-lg text-gray-700 font-semibold'>{computer}</p>
        </div>

        {/* Your Choice */}
        <div className='text-center'>
          <p className='text-gray-600 text-sm mb-3'>You</p>
          <div className='bg-gray-200 rounded-lg p-8 border border-gray-300'>
            <div className='text-gray-700 text-6xl'>
              {userRes == "Stone" && <Stone size={80} />}
              {userRes == "Paper" && <Newspaper size={80} />}
              {userRes == "Scissor" && <Scissors size={80} />}
            </div>
          </div>
          <p className='mt-3 text-lg text-gray-700 font-semibold'>{userRes}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className='flex justify-center gap-4 my-10 px-4 flex-wrap'>
        <button 
          onClick={() => userInput("Stone")} 
          className='px-6 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition'
        >
          <div className='flex items-center gap-2'>
            <Stone size={20} />
            <span>Rock</span>
          </div>
        </button>

        <button 
          onClick={() => userInput("Paper")} 
          className='px-6 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition'
        >
          <div className='flex items-center gap-2'>
            <Newspaper size={20} />
            <span>Paper</span>
          </div>
        </button>

        <button 
          onClick={() => userInput("Scissor")} 
          className='px-6 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition'
        >
          <div className='flex items-center gap-2'>
            <Scissors size={20} />
            <span>Scissors</span>
          </div>
        </button>
      </div>

      {/* Reset Button */}
      <div className='flex justify-center my-8'>
        <button 
          onClick={reset} 
          className='px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition'
        >
          Reset
        </button>
      </div>

      {/* Game History */}
      {history.length > 0 && (
        <div className='flex justify-center px-4 pb-8'>
          <div className='bg-gray-50 rounded-lg p-4 w-full max-w-sm border border-gray-300'>
            <h3 className='text-sm font-semibold text-gray-700 mb-3 text-center'>Last Match</h3>
            <div className='flex justify-between items-center'>
              <div className='text-center'>
                <p className='text-xs text-gray-600 mb-1'>Computer</p>
                <p className='text-base font-semibold text-gray-800'>{history[0]}</p>
              </div>
              <p className='text-gray-400'>vs</p>
              <div className='text-center'>
                <p className='text-xs text-gray-600 mb-1'>You</p>
                <p className='text-base font-semibold text-gray-800'>{history[1]}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
