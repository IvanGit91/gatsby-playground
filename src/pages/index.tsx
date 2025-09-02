import React, { useEffect } from 'react'
import { Router, Link } from "@reach/router"
import { FirstHook, HelloWorld, Layout, SEO, Home, ForwardRef, AnimatedSVG} from 'Components'
const Contact = React.lazy(() => import("Components/Contact"))
const About = React.lazy(() => import("Components/About"))
const Parent = React.lazy(() => import("Components/Parent"))

const LazyComponent = ({ Component, ...props }) => (
  <React.Suspense fallback={"<p>Loading...</p>"}>
    <Component {...props} />
  </React.Suspense>
)

const IndexPage = () => {
  useEffect(() => {

  }, [])

  return (
    <main>
        <Layout>
          <div className={"container center"}>
            <SEO title="Home"/>
            <p>Hello! Welcome to my tutorial application!</p>

            <section>
              <AnimatedSVG/>
            </section>

            <div className="row row-cols-3">
              <Link className={"link"} to="/">Home</Link>
              <br/>
              <Link className={"link"} to="/hello">Hello</Link>
              <br/>
              <Link className={"link"} to="/hook">Hook</Link>
              <br/>
              <Link className={"link"} to="/forward">Forward</Link>
              <br/>
              <Link className={"link"} to="/contact/">Contact</Link>
              <br/>
              <Link className={"link"} to="/about/">About</Link>
              <br/>
              <Link className={"link"} to="/parent/">Parent Child Sample</Link>
            </div>

              <section className={"router-container"}>
                <Router>
                  <Home path="/"/>
                  <LazyComponent Component={HelloWorld} path="hello"/>
                  <LazyComponent Component={FirstHook} path="hook"/>
                  <LazyComponent Component={ForwardRef} path="forward"/>
                  <LazyComponent Component={Contact} path="contact"/>
                  <LazyComponent Component={About} path="about"/>
                  <LazyComponent Component={Parent} path="parent"/>
                </Router>
              </section>
            </div>
        </Layout>
    </main>
  )
}

export default IndexPage
