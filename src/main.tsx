import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from 'styled-components'
import theme from './theme';
import isPropValid from "@emotion/is-prop-valid";
import { StyleSheetManager } from "styled-components";
import { Provider } from "react-redux";
import store from "./reducer/store.tsx"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StyleSheetManager
      shouldForwardProp={(prop, target) =>
        typeof target === "string" ? isPropValid(prop) : true
      }>
      <Provider store={store}>
      <ThemeProvider theme={theme}>
        <App />
      </ThemeProvider>
      </Provider>
    </StyleSheetManager>
  </StrictMode>,
)
