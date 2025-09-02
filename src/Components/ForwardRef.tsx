import React, { useEffect } from 'react'

type Props = {}

const ForwardRef = ({ }: Props) => {

  type ButtonProps = React.HTMLProps<HTMLButtonElement>
  const FancyButton = React.forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => (
    <button type="button" ref={ref} className="FancyButton">
      {props.children}
    </button>
  ))

  // You can now get a ref directly to the DOM button:
  const ref = React.createRef<HTMLButtonElement>()

  useEffect(() => {
    console.log("So fancy: ", ref);
  }, [])

  return (
    <div> 
        <FancyButton ref={ref}>Click me!</FancyButton>
    </div>
  )
}

export default ForwardRef
