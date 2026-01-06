import React from 'react'

const Result = (props) => {
  return (
    <div>
      <h2>Kết quả</h2>
      <p className='result'> bạn đã trả lời đúng {props.score}/{props.total} câu</p>
      <div className='resultButtonsContainer'>
        <button className='result-button' onClick={props.rewatchQuiz}>xem lại</button>
        <button className='result-button'onClick={props.restartQuiz}>làm lại</button>
      </div>
    </div>
  )
}

export default Result
