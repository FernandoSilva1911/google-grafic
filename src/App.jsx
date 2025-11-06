import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importando componentes de páginas
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Usuario from './pages/Usuario';
import Produtos from './pages/Produtos';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

// Importando componentes de categorias (rotas aninhadas)
import Eletronicos from './pages/categorias/Eletronicos';
import Roupas from './pages/categorias/Roupas';
import Livros from './pages/categorias/Livros';

// Importando componentes auxiliares
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import GraficoPage from './pages/GraficoPage';

/**
 * Componente principal da aplicação
 * Configura todas as rotas usando React Router DOM
 * 
 * Conceitos demonstrados:
 * - BrowserRouter: Provedor de contexto de roteamento
 * - Routes: Container para todas as rotas
 * - Route: Define uma rota específica
 * - Rotas aninhadas: Rotas filhas dentro de rotas pai
 * - Rotas protegidas: Rotas que requerem autenticação
 * - Rota 404: Captura rotas não encontradas
 */
function App() {
  return (
    <GraficoPage/>
  );
}

export default App;