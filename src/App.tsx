import Credentials from './components/Credentials.tsx'
import Experience from './components/Experience.tsx'
import Footer from './components/Footer.tsx'
import Header from './components/Header.tsx'
import Nav from './components/Nav.tsx'
import Projects from './components/Projects.tsx'
import Stack from './components/Stack.tsx'

export default function App() {
  return (
    <>
      <Nav />
      <div className="shell">
        <Header />
        <main id="main">
          <Experience />
          <Projects />
          <Stack />
          <Credentials />
        </main>
        <Footer />
      </div>
    </>
  )
}
