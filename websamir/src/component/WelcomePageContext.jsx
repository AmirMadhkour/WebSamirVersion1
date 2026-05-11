import {  createContext } from "react";

const WelcomePageContext = createContext() ; 

export const WelcomePageProvider = ({children}) => {

    return (
        <WelcomePageContext.Provider value = {{

        }} >
            {children}
        </WelcomePageContext.Provider>
    );
};
export default WelcomePageContext;