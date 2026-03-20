import { useState, useEffect } from "react"
import "./login.css"

import SideAnimation from "../components/SideAnimation"

function Login() {

  const [language, setLanguage] = useState("en")
  const [loadingText, setLoadingText] = useState("Detecting Road Conditions")

  const [userId, setUserId] = useState("")
  const [location, setLocation] = useState("")
  const [password, setPassword] = useState("")

  // Language content
  const text = {
    en: {
      title: "IRIS",
      subtitle: "Intelligent Road Inspection System",
      userId: "User ID",
      location: "Area / Location",
      password: "Password",
      login: "Secure Login",
      detecting: "Detecting Road Conditions",
      status1: "AI Vision Module Active",
      status2: "System Online"
    },
    hi: {
      title: "IRIS",
      subtitle: "स्मार्ट सड़क निरीक्षण प्रणाली",
      userId: "यूज़र आईडी",
      location: "क्षेत्र / स्थान",
      password: "पासवर्ड",
      login: "लॉगिन करें",
      detecting: "सड़क की स्थिति जांची जा रही है",
      status1: "AI मॉड्यूल सक्रिय",
      status2: "सिस्टम चालू है"
    }
  }

  // Animated "Detecting..." text
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingText(prev => {
        if (prev.endsWith("...")) return text[language].detecting
        return prev + "."
      })
    }, 500)

    return () => clearInterval(interval)
  }, [language])

  function toggleLanguage(){
    const newLang = language === "en" ? "hi" : "en"
    setLanguage(newLang)
    setLoadingText(text[newLang].detecting)
  }

  function handleLogin(e){
    e.preventDefault()

    console.log({
      userId,
      location,
      password
    })

    alert("Login Successful")
  }

  return (

    <div className="login-container">

      {/* SIDE ANIMATION */}
      <SideAnimation />

      {/* LANGUAGE BUTTON (RIGHT SIDE) */}
      <div className="lang-container">
        <button className="lang-btn" onClick={toggleLanguage}>
          {language === "en" ? "हिंदी" : "English"}
        </button>
      </div>

      {/* SCAN EFFECT */}
      <div className="scan-overlay"></div>

      {/* LOGIN CARD */}
      <div className="login-card">

        <h1 className="logo-text">{text[language].title}</h1>

        <p className="subtitle">
          {text[language].subtitle}
        </p>

        <p className="scan-text">
          {loadingText}
        </p>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder={text[language].userId}
            value={userId}
            onChange={(e)=>setUserId(e.target.value)}
          />

          <input
            type="text"
            placeholder={text[language].location}
            value={location}
            onChange={(e)=>setLocation(e.target.value)}
          />

          <input
            type="password"
            placeholder={text[language].password}
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button type="submit">
            🔓 {text[language].login}
          </button>

        </form>

        <div className="status">
          <p>● {text[language].status1}</p>
          <p>● {text[language].status2}</p>
        </div>

        

      </div>

    </div>

  )

}

export default Login