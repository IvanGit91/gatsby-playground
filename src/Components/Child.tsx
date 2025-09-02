import React, { useEffect, useRef, useContext } from 'react'
import { SampleContext, UserContext } from './Parent'

type Props = {
  callParent: Function
}

const Child = ({ callParent }: Props) => { // a) props
  const elem = useRef(null);

  const value = React.useContext(UserContext);   // c) with context, accessible to all children

  const { language, setLanguage } = useContext(SampleContext);

  useEffect(() => {
    callParent(elem); // 1) Update parent element
  }, [])


  return (
    <div>
      <p ref={elem}> I'm the child! </p>
      <p> Context {value} </p>

      <button onClick={() => setLanguage("jp")}>
        Switch Language (Current: {language})
      </button>
    </div>
  )
}

export default Child
