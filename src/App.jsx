import "./App.css";
function App() {
    const name="Jayanth S".split("");
    return ( <div className="container"> <h1> {
        name.map((letter, index)=> ( <span key= {
            index
        }
        style= {
            {
                animationDelay: `$ {
                    index * 0.1
                }
                s`
            }
        }
        > {
            letter===" " ? "\u00A0": letter
        }
        </span>))
    }
    </h1> </div>);
}

export default App;