import { Routes, Route, Navigate } from "react-router-dom";
import DocsPage from "./pages/Docs/DocsPage";
import AboutPage from "./pages/About/AboutPage";
import ToolsPage from "./pages/Tools/ToolsPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { EtzDocsItems } from "./routes/etzDocsItems";
import { HeaderItems } from "./routes/headerItems";
import UseMediaQuery from "./utils/media";
import HomePage from "./pages/Home/HomePage";
import ScrollToTop from "./utils/ScrollToTop";

const App = () => {
  const isMobile = UseMediaQuery("(max-width: 768px)");
  return (
    <>
    <Header items={HeaderItems} isMobile={isMobile} />
      <div className="layout">
        <div className="content">
          <ScrollToTop />
          <Routes>
            <Route path="/">
              <Route path="" element={<Navigate to="/home" replace />} />
              <Route path="home" element={<HomePage />} />
              <Route
                path="docs"
                element={<DocsPage items={EtzDocsItems} isMobile={isMobile} />}
              >
                <Route
                  index
                  element={<Navigate to="/docs/welcome" replace />}
                />
                {EtzDocsItems.map((item, idx) =>
                  item.children ? (
                    <Route key={idx} path={item.path}>
                      <Route index element={item.element} />
                      {item.children.map((childIten, ChildIdx) => (
                        <Route
                          key={ChildIdx}
                          path={childIten.path}
                          element={childIten.element}
                        />
                      ))}
                    </Route>
                  ) : (
                    <Route key={idx} path={item.path} element={item.element} />
                  ),
                )}
              </Route>
              <Route path="about" element={<AboutPage />} />
              <Route path="tools" element={<ToolsPage />} />
            </Route>
          </Routes>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default App;
