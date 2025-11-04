import React from 'react'
import ProfileForm from './ProfileForm'
import GuestInfo from './GuestInfo'


const Individual = () => {
  return (
    <div className='flex justify-center items-center gap-4 h-full w-full p-4'>
        <ProfileForm></ProfileForm>
        <GuestInfo></GuestInfo>
    </div>
  )
}

export default Individual