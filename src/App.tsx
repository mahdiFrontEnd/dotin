import React from 'react';
  import Header from "./layout/Header.tsx";
import {DeviceSettings} from "./components/DeviceSetting/DeviceSettings.tsx";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ErrorBoundary from "./components/ErrorBoundary.tsx";


const App: React.FC = () => {
    return (
        <div className="app">
            <ErrorBoundary>
                <div className="app-layout">
                    <Header/>
                    <DeviceSettings/>
                </div>
            </ErrorBoundary>
            <ToastContainer />
        </div>
    );
};


export default App;