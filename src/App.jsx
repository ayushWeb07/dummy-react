import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card.jsx'

function App() {
  const [count, setCount] = useState(0)

  const cards = [
    {
      title: "AI Chatbot",
      image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg",
      desc: "Build intelligent chatbots powered by advanced LLMs.",
      cta: "Learn More"
    },
    {
      title: "Full Stack App",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
      desc: "Deploy scalable applications with Next.js & MongoDB.",
      cta: "Get Started"
    },
    {
      title: "Deep Learning",
      image: "https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg",
      desc: "Master CNNs, RNNs, Transformers and more.",
      cta: "Explore"
    },
    {
      title: "Agentic AI",
      image: "https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg",
      desc: "Build autonomous AI systems that take real action.",
      cta: "Dive In"
    }
  ];


  return (
    <div className="grid grid-cols-4 m-7 gap-7">

      {
        cards.map((c, idx) => {
          return <Card key={idx} title={c?.title} image={c?.image} desc={c?.desc} cta={c?.cta} />
        })
      }


    </div>
  )
}

export default App
