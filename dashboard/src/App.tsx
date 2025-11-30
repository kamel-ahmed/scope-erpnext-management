import './App.css'
import { FrappeProvider } from 'frappe-react-sdk'
import { ThemeProvider } from './components/theme_provider/ThemeProvider'
import Layout from './pages/Layout'




function App() {


	return (
		<div className="App">
			<FrappeProvider>
				<ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
					
					<Layout />
						
				</ThemeProvider>
			</FrappeProvider>
		</div>
	)
}

export default App
