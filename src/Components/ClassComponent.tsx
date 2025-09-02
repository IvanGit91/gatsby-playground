import React from 'react'

type Props = {}

class ClassComponent extends React.Component {

  constructor(props : Props) {
    super(props);
    // Don't call this.setState() here!
    //this.handleClick = this.handleClick.bind(this);
  }

  componentDidUpdate(prevProps : Props) {
    // Set state here
    this.state = { counter: 0 };
    // Typical usage (don't forget to compare props):
    // if (this.props.userID !== prevProps.userID) {
    //   this.fetchData(this.props.userID);
    // }
  }
  
  render() {
    
    return (
      <div>
        <p>Hello World! {this.state}</p>
      </div>
    )
  }
}


export default ClassComponent
