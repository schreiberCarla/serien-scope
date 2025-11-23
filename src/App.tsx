
import './App.css'
import {Route, Routes, BrowserRouter} from "react-router-dom";
import Home from "./pages/Home.tsx";
import WatchlistScreen from "./pages/WatchlistScreen.tsx";
import {LanguageProvider} from "./context/LanguageContext.tsx";
import Layout from "./components/Layout.tsx";

function App() {


  return (
    <>
        <LanguageProvider>
        <BrowserRouter>
        <Routes>
            <Route path={"/"} element={<Layout/>}>
                <Route index element={<Home/>}/>
                <Route path={"/watchlist"} element={<WatchlistScreen/>}/>
            </Route>
        </Routes>
        </BrowserRouter>
        </LanguageProvider>
    </>
  )
}

export default App
