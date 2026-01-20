import React from 'react'
import qrcode from '../assets/image-qr-code.png'

const Dabba = () => {
  return (
    <div className='dabba'>
      <img src={qrcode} alt="QR code" />
      <h1>Improve your front-end skills by building projects</h1>
      <p>Scan the QR code to visit Frontend Mentor and take your coding skills to the next level</p>
    </div>
  )
}

export default Dabba
