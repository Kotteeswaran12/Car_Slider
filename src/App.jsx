
import { useRef, useState } from 'react'
import './App.css'
import bmw from './assets/image/bmw.jpg'
import bugatti from './assets/image/bugatti.jpg'
import ferrari from './assets/image/ferrari-.jpg'
import pho from './assets/image/porhes.jpg'

function App() {

  const [next, setNext] = useState("")
  // const containerref =useRef(null)
  const itemref = useRef(null)
  const thumbileref = useRef(null)
  const handleslide = (type) => {
    const items = itemref.current?.children;
    const thumbnile = thumbileref.current?.children;
    if (items.length === 0) return;
    if (type === "next") {
      setNext("next")
      itemref.current.appendChild(items[0])
      thumbileref.current.appendChild(thumbnile[0])

    } else {
      setNext("prev");
      itemref.current.insertBefore(
        items[items.length - 1], items[0]
      )
      thumbileref.current.insertBefore(
        thumbnile[thumbnile.length - 1], thumbnile[0]
      )


    }
  }

  return (
    <>
      <div className="header">
        <nav>
          <a href=""> Home</a>
          <a href=""> Contact</a>
          <a href=""> Info</a>
        </nav>
      </div>

      <div className={`container ${next}`}  >
        <div className="list" ref={itemref}>
          <div className="item">
            <img src={bmw} alt="bmw" />
            <div className="content">
              <div className="name">Bmw</div>
              <div className="author ">BMW Lxi </div>
              <div className="topic">Spots Car</div>
              <div className="dec"> ipsum, dolor sit amet consectetur adipisicing elit. Ducimus mollitia corrupti modi itaque neque impedit sunt repellendus deleniti a accusantium.</div>
              <div className="button">
                <button>View</button>
                <button>Add to cart</button>
              </div>

            </div>
          </div>
          <div className="item">
            <img src={bugatti} alt="bmw" />
            <div className="content">
              <div className="name">BUgatti</div>
              <div className="author">Bugatti zxi </div>
              <div className="topic">Spots Car</div>
              <div className="dec">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus mollitia corrupti modi itaque neque impedit sunt repellendus deleniti a accusantium.</div>
              <div className="button">
                <button>View</button>
                <button>Add to cart</button>
              </div>

            </div>
          </div>
          <div className="item">
            <img src={ferrari} alt="bmw" />
            <div className="content">
              <div className="name">ferrari</div>
              <div className="author">Ferrari vxi </div>
              <div className="topic">Spots Car</div>
              <div className="dec">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus mollitia corrupti modi itaque neque impedit sunt repellendus deleniti a accusantium.</div>
              <div className="button">
                <button>View</button>
                <button>Add to cart</button>
              </div>

            </div>
          </div>
          <div className="item">
            <img src={pho} alt="bmw" />
            <div className="content">
              <div className="name">prosche</div>
              <div className="author">Prosche GT </div>
              <div className="topic">Spots Car</div>
              <div className="dec">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus mollitia corrupti modi itaque neque impedit sunt repellendus deleniti a accusantium.</div>
              <div className="button">
                <button>View</button>
                <button>Add to cart</button>
              </div>

            </div>
          </div>
        </div>

        <div className="thumbline" ref={thumbileref}>


          <div className="item">
            <img src={bugatti} alt="bmw" />
            <div className="content">
              <div className="tittle">Name</div>
              <div className="des">topic</div>
            </div>
          </div>
          <div className="item">
            <img src={ferrari} alt="bmw" />
            <div className="content">
              <div className="tittle">Name</div>
              <div className="des">topic</div>
            </div>
          </div>
          <div className="item">
            <img src={pho} alt="bmw" />
            <div className="content">
              <div className="tittle">Name</div>
              <div className="des">topic</div>
            </div>
          </div>
          <div className="item">
            <img src={bmw} alt="bmw" />
            <div className="content">
              <div className="tittle">Name</div>
              <div className="des">topic</div>
            </div>
          </div>

        </div>
        <div className="arrow">
          <button onClick={() => (
            handleslide("prev")
          )} id='prev'>&lt;</button>
          <button id='next' onClick={() => (
            handleslide("next")
          )

          }>&gt;</button>
        </div>

        <div className="time"></div>
      </div>
    </>
  )
}

export default App
