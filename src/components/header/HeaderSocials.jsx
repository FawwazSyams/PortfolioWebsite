import React from 'react'
import {BsLinkedin} from 'react-icons/bs'
import{FaInstagram} from 'react-icons/fa'
import{RiMailAddLine} from 'react-icons/ri'
const HeaderSocials = () => {
  return (
    <div className='header__socials'>
        <a href="https://linkedin.com/" target="_blank"><BsLinkedin/></a>
        <a href="https://instagram.com/ulfahnur.f" target="_blank"><FaInstagram/></a>
        <a href="mailto:ulfahnurfazri1416@gmail.com" target="_blank"><RiMailAddLine/></a>
    </div>
  )
}

export default HeaderSocials