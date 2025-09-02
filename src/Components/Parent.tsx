import React, { MutableRefObject } from 'react'
import { useState } from 'react';
import Child from './Child';

type Props = {}

export const UserContext = React.createContext('hello');

export const SampleContext = React.createContext({
  language: "en",
  setLanguage: (newLang:string) => {}
});


const Parent = ({ }: Props) => {
  let childElem;

  // 1) Pass child to Parent with callback
  const onInitChild = (elem: MutableRefObject<HTMLElement>) => {
    childElem = elem;
    console.log("I'm the child: ", childElem.current.textContent)
  }

  // c) Pass element to child with Context Provider
  const ThemeContext = React.createContext('dark')
  
  // Change context by child sample
  const [language, setLanguage] = useState("en");
  const value = { language, setLanguage };

  // b) Pass theme element to child with ThemeProvider
  return (
    <SampleContext.Provider value={value}>
        <UserContext.Provider value="Hello Father">
          <p>I'm the parent! current language: {language}</p>
          <Child callParent={onInitChild}/>
        </UserContext.Provider>
    </SampleContext.Provider>
  )
}

export default Parent
