import { useEffect, useState } from "react"

function StepBox({ id, question, answer }) {

    // useState
    const [text, setText] = useState(() => {
        const savedQuestion = localStorage.getItem(`text-${id}`)
        return savedQuestion !== null ? JSON.parse(savedQuestion) : question
    })
    const [isColor, setColor] = useState(() => {
        const savedColor = localStorage.getItem(`color-${id}`)
        return savedColor !== null ? JSON.parse(savedColor) : false
    })

    // useEffect
    useEffect(() => {
        localStorage.setItem(`text-${id}`, JSON.stringify(text))
    }, [text])
    useEffect(() => {
        localStorage.setItem(`color-${id}`, JSON.stringify(isColor))
    }, [isColor])
    // function
    function divHandler() {
        setText(answer)
        setColor(true)
    }
    function revers() {
        setText(question)
        setColor(false)
    }

    // html
    return (
        <div style={{
            marginBottom: '20px',
            borderRadius: '10px'
        }}>
            <div style={{
                width: "350px",
                height: "100px",
                backgroundColor: isColor ? "#007bff" : "#dc3545",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                borderRadius: "8px",
                transition: "0.3s",
                textAlign: "center",
                padding: "10px",
                fontWeight: "bold"
            }} onClick={divHandler}>
                {text}
            </div>
            <button onClick={revers}>revers</button>
        </div>
    )
}

export default StepBox