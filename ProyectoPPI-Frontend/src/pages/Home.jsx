import Header from "../components/Header"
import Hero from "../components/Hero"
import Stats from "../components/Stats"
import Footer from "../components/Footer"

export default function Home({ onLoginClick }) {
  return (
    <>
      <Header onLoginClick={onLoginClick} />
      <Hero />
      <Stats />
      <Footer />
    </>
  )
}