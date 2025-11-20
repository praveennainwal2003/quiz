import React from 'react'

export default function Question({question,solution,handleClick,currentAction}) {
  return (
    <div>
        <h2>{question}</h2>
        <ul>
            {solution.map((solutions,index) =>(
                <li key = {index} onClick={()=>handleClick(solutions)} className={currentAction===solutions ?'selected':''}>{solutions}</li>
            ))}
        </ul>
    </div>
  )
}
  