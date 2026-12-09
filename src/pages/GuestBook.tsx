import { useState } from "react";

function GuestBook() {
    const [ waves, setWaves ] = useState(0);
    const [name, setName] = useState("");

    let greeting = "Hello, visitor!";
    if (name != ""){
        greeting = "Hello, " + name + "! Thank you for visiting my portfolio ^_^";
    } 

    return (
        <main>
            <h1>Guest Book</h1>
            <p>Hello, thanks for dropping by!</p>

            <div className="two-col">
                <div>
                    <div className="card wave-card">
                        <p className="wave-count">{waves}</p>
                        <p>Total Guest Wave</p>
                        <button className="btn" onClick={() => setWaves(waves + 1)}>
                            👋 Wave on Me Please!
                        </button>
                    </div>
                </div>

                <div>
                    <div className="card">
                        <label><b>Your name</b></label>
                        <input
                            type="text"
                            value={name}
                            onChange={(j) => setName(j.target.value)}
                        />
                        <p className="greeting">{greeting}</p>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default GuestBook;