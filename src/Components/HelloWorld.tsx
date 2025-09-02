import React from 'react'

type Props = {

}

const HelloWorld = ({ }: Props) => {
  return (
      <div>
        <p>Hello World!</p>
        <div className="container my-5">
          <div className="row">
            <div className="col-md-6 mb-3 mb-md-0">
              <img src="https://placehold.co/600x400" className="img-fluid rounded shadow" alt="Big Image"/>
            </div>

            <div className="col-md-6">
              <h2 className="mb-3">Title of the Text Section</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet feugiat augue.
                Phasellus dictum nisl in metus bibendum, id suscipit magna malesuada. Vivamus volutpat,
                nisi id convallis lacinia, lacus magna cursus elit, nec varius odio risus ac urna.
              </p>
              <p>
                Donec id lorem sed nisl fermentum tincidunt. Sed tristique mi vitae ex varius, sed vehicula
                lacus elementum. Mauris vel massa nec ligula ultricies tincidunt. Nullam in mauris quis arcu
                cursus viverra.
              </p>
              <p>
                Fusce interdum lorem sit amet est dapibus, nec ullamcorper neque convallis. Suspendisse at
                ex euismod, volutpat nunc vel, venenatis augue. Cras suscipit sapien et lacus sollicitudin
                congue.
              </p>
            </div>
          </div>
        </div>
      </div>
  )
}

export default HelloWorld
