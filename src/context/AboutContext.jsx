import { createContext } from "react"

export const AboutContextData = createContext()

const AboutContext = ({ children }) => {

    const bio = "I'm Tanishq Shrivastava, a full-stack developer passionate about building modern, performant web applications and crafting clean digital experiences."

    return (
        <AboutContextData.Provider value={{about: bio}}>
            {children}
        </AboutContextData.Provider>
    )
}

export default AboutContext