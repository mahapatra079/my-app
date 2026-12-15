import { useState } from "react"

export default function Show_hide() {
  
 const [isOpen, setOpen] = useState(true)

  return (
    <div>
        <h1>Open</h1>
     {isOpen && <p>Hello There ...!</p>}
      <button type='button' onClick={() => setOpen(!isOpen)}>
        {isOpen ? 'Close' : 'Open'}
      </button>
    </div>
  )
}
