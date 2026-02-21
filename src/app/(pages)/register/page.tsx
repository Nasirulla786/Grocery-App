'use client'
import RegisterForm from '@/components/registerform/page'
import WelcomePage from '@/components/WelcomePage/page'
import React, { useState } from 'react'

const Register = () => {

  const [step, setStep] = useState(1)


  return (
    <div>

      {
        step==1?<WelcomePage nextStep={setStep} />:<RegisterForm  prevStep ={setStep}/>
      }
    </div>
  )
}

export default Register
